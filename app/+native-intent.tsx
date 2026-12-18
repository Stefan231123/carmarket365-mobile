// Website listing URLs are /cars/<id>, but the app's listing screen lives at
// /car/<id>. Universal Links (iOS) and App Links (Android) hand the app the
// website path, so rewrite it before Expo Router matches a route.
export function redirectSystemPath({ path }: { path: string; initial: boolean }): string {
  try {
    const url = new URL(path, 'https://www.carmarket365.com');
    const match = url.pathname.match(/^\/cars\/([^/]+)\/?$/);
    if (match) return `/car/${match[1]}`;
    return path;
  } catch {
    return path;
  }
}
