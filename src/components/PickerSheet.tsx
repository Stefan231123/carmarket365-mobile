import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE, BORDER_RADIUS } from '../constants/theme';
import { useLanguage } from '../context/LanguageContext';
import { ModalInset } from './ModalInset';

export interface PickerOption {
  label: string;
  value: string;
  /** Other spellings the search box should find this option by. */
  keywords?: string[];
}

interface PickerSheetProps {
  visible: boolean;
  title: string;
  options: PickerOption[];
  selected?: string;
  onSelect: (value: string) => void;
  onClose: () => void;
  /** Leave out when a choice is required. */
  onClear?: () => void;
  /** Draws a line after this many options, e.g. below the popular makes. */
  separatorAfter?: number;
}

/** Lists longer than this get a search box. */
const SEARCH_FROM = 15;

/** "Škoda" is found by "skoda". */
const fold = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/-/g, ' ');

/** Matches from the start of any word: "ben" finds "Mercedes-Benz". */
const matches = (name: string, search: string) => ` ${fold(name)}`.includes(` ${search}`);

export function PickerSheet({
  visible, title, options, selected = '', onSelect, onClose, onClear, separatorAfter,
}: PickerSheetProps) {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (visible) setQuery('');
  }, [visible]);

  const search = fold(query.trim());
  const shown = useMemo(
    () => (search
      ? options.filter((o) => [o.label, ...(o.keywords ?? [])].some((name) => matches(name, search)))
      : options),
    [options, search],
  );

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <View style={styles.container}>
        <ModalInset edge="top" />
        <View style={styles.header}>
          <Pressable onPress={onClose} style={styles.headerButton} accessibilityRole="button">
            <Text style={styles.cancel}>{t.common.cancel}</Text>
          </Pressable>
          <Text style={styles.title} numberOfLines={1} accessibilityRole="header">{title}</Text>
          {onClear && selected ? (
            <Pressable onPress={() => { onClear(); onClose(); }} style={styles.headerButton} accessibilityRole="button">
              <Text style={styles.clear}>{t.common.clear}</Text>
            </Pressable>
          ) : (
            <View style={styles.headerButton} />
          )}
        </View>

        {options.length > SEARCH_FROM && (
          <View style={styles.searchBar}>
            <Ionicons name="search" size={16} color={COLORS.textMuted} />
            {/* Not given a value: redrawing the list while someone types fast would drop letters. */}
            <TextInput
              style={styles.searchInput}
              onChangeText={setQuery}
              placeholder={t.common.search}
              placeholderTextColor={COLORS.textMuted}
              accessibilityLabel={t.common.search}
              autoCorrect={false}
              autoCapitalize="none"
              clearButtonMode="while-editing"
            />
          </View>
        )}

        <FlatList
          data={shown}
          keyExtractor={(item) => item.value}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          ListEmptyComponent={<Text style={styles.empty}>{t.common.noMatches}</Text>}
          ListFooterComponent={<ModalInset edge="bottom" />}
          renderItem={({ item, index }) => {
            const isSelected = item.value === selected;
            return (
              <>
                {!search && separatorAfter !== undefined && index === separatorAfter && <View style={styles.separator} />}
                <Pressable
                  style={styles.option}
                  onPress={() => { onSelect(item.value); onClose(); }}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                >
                  <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>{item.label}</Text>
                  {isSelected && <Ionicons name="checkmark" size={20} color={COLORS.primary} />}
                </Pressable>
              </>
            );
          }}
        />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: SPACING.md, paddingVertical: SPACING.md,
    borderBottomWidth: 1, borderBottomColor: COLORS.borderZinc,
  },
  headerButton: { minWidth: 72 },
  title: { flex: 1, textAlign: 'center', fontSize: FONT_SIZE.md, fontWeight: '600', color: COLORS.text },
  cancel: { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary },
  clear: { fontSize: FONT_SIZE.sm, color: COLORS.error, textAlign: 'right' },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, height: 44,
    margin: SPACING.md, marginBottom: SPACING.xs, paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.inputBg, borderRadius: BORDER_RADIUS.full,
  },
  searchInput: { flex: 1, height: '100%', fontSize: FONT_SIZE.md, color: COLORS.text },
  separator: { height: 1, backgroundColor: COLORS.zinc300, marginVertical: SPACING.sm },
  option: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 48,
    paddingHorizontal: SPACING.md, paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: COLORS.borderZinc,
  },
  optionText: { flex: 1, fontSize: FONT_SIZE.md, color: COLORS.text },
  optionTextSelected: { color: COLORS.primary, fontWeight: '600' },
  empty: { padding: SPACING.xl, textAlign: 'center', color: COLORS.textMuted, fontSize: FONT_SIZE.sm },
});
