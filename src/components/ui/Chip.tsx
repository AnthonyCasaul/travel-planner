// ============================================================
// Chip Component - Selectable label chips
// ============================================================

import React from "react";
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from "react-native";
import { useTheme } from "../../hooks/useTheme";
import { BorderRadius, Spacing, Typography } from "../../theme";

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: string;
  style?: ViewStyle;
  variant?: "default" | "outline";
}

export const Chip: React.FC<ChipProps> = ({
  label,
  selected = false,
  onPress,
  icon,
  style,
  variant = "default",
}) => {
  const { colors } = useTheme();

  const backgroundColor = selected
    ? variant === "outline"
      ? `${colors.primary}15`
      : colors.primary
    : variant === "outline"
      ? "transparent"
      : colors.surface;

  const textColor = selected
    ? variant === "outline"
      ? colors.primary
      : "#FFFFFF"
    : colors.textSecondary;

  const borderColor = selected ? colors.primary : colors.border;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        styles.chip,
        {
          backgroundColor,
          borderColor,
        },
        style,
      ]}
    >
      {icon && <Text style={[styles.icon]}>{icon}</Text>}
      <Text
        style={[
          Typography.bodySm,
          { color: textColor, fontWeight: selected ? "600" : "400" },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.round,
    borderWidth: 1,
    marginRight: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  icon: {
    fontSize: 16,
    marginRight: Spacing.xs,
  },
});
