// Makes the generated iOS project build with Xcode 27 and launch on iOS 27.
//
// iOS 27 stops apps built with its SDK at launch unless they use the UIKit
// scene life cycle. Expo supports that from SDK 57; this plugin does it for
// SDK 54. Delete the plugin when upgrading to SDK 57 or newer.
const {
  withAppDelegate,
  withInfoPlist,
  withPodfile,
} = require('expo/config-plugins');

// The window setup in the SDK 54 AppDelegate template. The window moves to the
// scene delegate, which UIKit calls after didFinishLaunching.
const WINDOW_SETUP = /#if os\(iOS\) \|\| os\(tvOS\)\s+window = UIWindow\(frame: UIScreen\.main\.bounds\)\s+factory\.startReactNative\(\s+withModuleName: "main",\s+in: window,\s+launchOptions: launchOptions\)\s+#endif/;

// Lives in AppDelegate.swift so the Xcode project needs no new file reference.
// Under the scene life cycle UIKit no longer calls the app delegate for URLs,
// universal links or foreground/background changes, so each one is passed on to
// it here. Expo modules (linking, Google Sign-In, ...) listen there.
const SCENE_DELEGATE = `
class SceneDelegate: UIResponder, UIWindowSceneDelegate {
  var window: UIWindow?

  private var appDelegate: AppDelegate? {
    UIApplication.shared.delegate as? AppDelegate
  }

  func scene(
    _ scene: UIScene,
    willConnectTo session: UISceneSession,
    options connectionOptions: UIScene.ConnectionOptions
  ) {
    guard let windowScene = scene as? UIWindowScene,
      let appDelegate = appDelegate,
      let factory = appDelegate.reactNativeFactory
    else { return }

    let window = UIWindow(windowScene: windowScene)
    self.window = window
    // Code that reads UIApplication.shared.delegate.window keeps working.
    appDelegate.window = window

    factory.startReactNative(
      withModuleName: "main",
      in: window,
      launchOptions: launchOptions(from: connectionOptions))

    self.scene(scene, openURLContexts: connectionOptions.urlContexts)
    connectionOptions.userActivities.forEach { self.scene(scene, continue: $0) }
  }

  // A link that starts the app arrives in connectionOptions, but React Native's
  // Linking.getInitialURL() reads it from the launch options.
  private func launchOptions(
    from connectionOptions: UIScene.ConnectionOptions
  ) -> [UIApplication.LaunchOptionsKey: Any] {
    var options = appDelegate?.launchOptions ?? [:]

    if let url = connectionOptions.urlContexts.first?.url {
      options[UIApplication.LaunchOptionsKey(rawValue: "UIApplicationLaunchOptionsURLKey")] = url
    }

    if let activity = connectionOptions.userActivities.first(where: {
      $0.activityType == NSUserActivityTypeBrowsingWeb
    }) {
      options[UIApplication.LaunchOptionsKey(rawValue: "UIApplicationLaunchOptionsUserActivityDictionaryKey")] = [
        "UIApplicationLaunchOptionsUserActivityTypeKey": activity.activityType,
        "UIApplicationLaunchOptionsUserActivityKey": activity,
      ] as [String: Any]
    }

    return options
  }

  func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
    for context in URLContexts {
      var options: [UIApplication.OpenURLOptionsKey: Any] = [.openInPlace: context.options.openInPlace]
      options[.sourceApplication] = context.options.sourceApplication
      options[.annotation] = context.options.annotation
      _ = appDelegate?.application(UIApplication.shared, open: context.url, options: options)
    }
  }

  func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
    _ = appDelegate?.application(
      UIApplication.shared, continue: userActivity, restorationHandler: { _ in })
  }

  func sceneDidBecomeActive(_ scene: UIScene) {
    appDelegate?.applicationDidBecomeActive(UIApplication.shared)
  }

  func sceneWillResignActive(_ scene: UIScene) {
    appDelegate?.applicationWillResignActive(UIApplication.shared)
  }

  func sceneWillEnterForeground(_ scene: UIScene) {
    appDelegate?.applicationWillEnterForeground(UIApplication.shared)
  }

  func sceneDidEnterBackground(_ scene: UIScene) {
    appDelegate?.applicationDidEnterBackground(UIApplication.shared)
  }
}
`;

// Fails the prebuild instead of producing an app that crashes or shows a blank
// screen if a future Expo template no longer matches.
function replaceOrThrow(contents, pattern, replacement) {
  if (!pattern.test(contents)) {
    throw new Error(
      `with-ios-scene-lifecycle: the generated file no longer matches ${pattern}. ` +
        'If Expo was upgraded to SDK 57 or newer, remove this plugin.'
    );
  }
  return contents.replace(pattern, () => replacement);
}

const withSceneAppDelegate = (config) =>
  withAppDelegate(config, (cfg) => {
    let { contents } = cfg.modResults;
    if (contents.includes('class SceneDelegate')) return cfg;

    contents = replaceOrThrow(
      contents,
      WINDOW_SETUP,
      '    self.launchOptions = launchOptions'
    );
    contents = replaceOrThrow(
      contents,
      /var window: UIWindow\?\n/,
      'var window: UIWindow?\n  var launchOptions: [UIApplication.LaunchOptionsKey: Any]?\n'
    );
    cfg.modResults.contents = contents + SCENE_DELEGATE;
    return cfg;
  });

const withSceneManifest = (config) =>
  withInfoPlist(config, (cfg) => {
    cfg.modResults.UIApplicationSceneManifest = {
      UIApplicationSupportsMultipleScenes: false,
      UISceneConfigurations: {
        UIWindowSceneSessionRoleApplication: [
          {
            UISceneConfigurationName: 'Default Configuration',
            UISceneDelegateClassName: '$(PRODUCT_MODULE_NAME).SceneDelegate',
          },
        ],
      },
    };
    return cfg;
  });

// Xcode 27 refuses to build targets below iOS 15.0, and a few pods (and their
// resource bundles) still declare 9.0 to 13.4. Raise those to the app's minimum.
const withPodDeploymentTargets = (config) =>
  withPodfile(config, (cfg) => {
    if (cfg.modResults.contents.includes('min_ios_target')) return cfg;

    cfg.modResults.contents = replaceOrThrow(
      cfg.modResults.contents,
      /post_install do \|installer\|\n/,
      `post_install do |installer|
    min_ios_target = podfile_properties['ios.deploymentTarget'] || '15.1'
    installer.pods_project.targets.each do |target|
      target.build_configurations.each do |build_config|
        current = build_config.build_settings['IPHONEOS_DEPLOYMENT_TARGET']
        if current && Gem::Version.new(current) < Gem::Version.new(min_ios_target)
          build_config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = min_ios_target
        end
      end
    end

`
    );
    return cfg;
  });

module.exports = (config) =>
  withPodDeploymentTargets(withSceneManifest(withSceneAppDelegate(config)));
