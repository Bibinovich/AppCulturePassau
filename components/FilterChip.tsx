import { memo } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@/constants/colors';
import * as Haptics from 'expo-haptics';

export interface FilterItem {
  id: string;
  label: string;
  icon?: string;
  color?: string;
  count?: number;
}

interface FilterChipProps {
  item: FilterItem;
  isActive: boolean;
  onPress?: () => void;
  onSelect?: (id: string) => void;
  size?: 'small' | 'medium';
}

// ⚡ Bolt: Memoized FilterChip to prevent unnecessary re-renders when parent lists update.
// Impact: Reduces re-renders by skipping reconciliation when isActive and item props haven't changed.
export const FilterChip = memo(({ item, isActive, onPress, onSelect, size = 'medium' }: FilterChipProps) => {
  const accentColor = item.color || Colors.primary;
  const isSmall = size === 'small';

  return (
    <Pressable
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        // Fallback for older usages, but prefer the direct onSelect with ID for stable references
        if (onSelect) {
          onSelect(item.id);
        } else if (onPress) {
          onPress();
        }
      }}
      style={({ pressed }) => [
        styles.chip,
        isSmall && styles.chipSmall,
        isActive
          ? { backgroundColor: accentColor, borderColor: accentColor }
          : { backgroundColor: Colors.surface, borderColor: Colors.borderLight },
        pressed && !isActive && styles.chipPressed,
        isActive && styles.chipActiveShadow,
        Platform.OS === 'web' && { cursor: 'pointer' as any },
      ]}
    >
      {item.icon ? (
        <Ionicons
          name={item.icon as any}
          size={isSmall ? 14 : 15}
          color={isActive ? '#FFF' : accentColor}
        />
      ) : null}
      <Text
        style={[
          styles.label,
          isSmall && styles.labelSmall,
          isActive ? styles.labelActive : { color: Colors.text },
        ]}
        numberOfLines={1}
      >
        {item.label}
      </Text>
      {item.count != null && item.count > 0 ? (
        <View
          style={[
            styles.badge,
            isActive && styles.badgeActive,
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              isActive && styles.badgeTextActive,
            ]}
          >
            {item.count}
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
});

FilterChip.displayName = 'FilterChip';

interface FilterChipRowProps {
  items: FilterItem[];
  selectedId: string;
  onSelect: (id: string) => void;
  size?: 'small' | 'medium';
}

// ⚡ Bolt: Memoized FilterChipRow to prevent re-rendering the entire scroll view when sibling components update.
// Impact: Parent components (like DirectoryScreen) can re-render without causing this list to re-render, saving JS thread time.
export const FilterChipRow = memo(({ items, selectedId, onSelect, size = 'medium' }: FilterChipRowProps) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
      style={{ flexGrow: 0 }}
    >
      {items.map(item => (
        <FilterChip
          key={item.id}
          item={item}
          isActive={selectedId === item.id}
          onSelect={onSelect}
          size={size}
        />
      ))}
    </ScrollView>
  );
});

FilterChipRow.displayName = 'FilterChipRow';

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: 20,
    gap: 8,
    paddingBottom: 14,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 50,
    borderWidth: 1,
  },
  chipSmall: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 5,
  },
  chipPressed: {
    backgroundColor: Colors.backgroundSecondary,
    transform: [{ scale: 0.97 }],
  },
  chipActiveShadow: {
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  label: {
    fontSize: 13,
    fontFamily: 'Poppins_600SemiBold',
  },
  labelSmall: {
    fontSize: 12,
  },
  labelActive: {
    color: '#FFF',
  },
  badge: {
    backgroundColor: Colors.backgroundSecondary,
    paddingHorizontal: 7,
    paddingVertical: 1,
    borderRadius: 10,
    minWidth: 22,
    alignItems: 'center',
  },
  badgeActive: {
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  badgeText: {
    fontSize: 11,
    fontFamily: 'Poppins_700Bold',
    color: Colors.textSecondary,
  },
  badgeTextActive: {
    color: '#FFF',
  },
});
