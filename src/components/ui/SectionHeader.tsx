// ============================================================
// SectionHeader Component
// ============================================================

import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../hooks/useTheme";
import { Spacing, Typography } from "../../theme";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  actionLabel,
  onActionPress,
}) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Text style={[Typography.h3, { color: colors.text }]}>{title}</Text>
        {subtitle && (
          <Text
            style={[
              Typography.bodySm,
              { color: colors.textTertiary, marginTop: 2 },
            ]}
          >
            {subtitle}
          </Text>
        )}
      </View>
      {actionLabel && onActionPress && (
        <TouchableOpacity
          onPress={onActionPress}
          style={styles.action}
          activeOpacity={0.7}
        >
          <Text style={[Typography.buttonSm, { color: colors.primary }]}>
            {actionLabel}
          </Text>
          <Ionicons name="chevron-forward" size={16} color={colors.primary} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  left: {
    flex: 1,
  },
  action: {
    flexDirection: "row",
    alignItems: "center",
  },
});
