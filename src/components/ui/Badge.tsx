// ============================================================
// Badge Component - Status indicators & counters
// ============================================================

import React from "react";
import { View, Text, StyleSheet, ViewStyle } from "react-native";
import { useTheme } from "../../hooks/useTheme";
import { BorderRadius, Spacing, Typography } from "../../theme";

interface BadgeProps {
  label: string;
  variant?: "primary" | "success" | "warning" | "error" | "info";
  size?: "sm" | "md";
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = "primary",
  size = "sm",
  style,
}) => {
  const { colors } = useTheme();

  const colorMap = {
    primary: { bg: `${colors.primary}20`, text: colors.primary },
    success: { bg: colors.successLight, text: colors.success },
    warning: { bg: colors.warningLight, text: colors.warning },
    error: { bg: colors.errorLight, text: colors.error },
    info: { bg: colors.infoLight, text: colors.info },
  };

  const { bg, text } = colorMap[variant];

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: bg,
          paddingVertical: size === "sm" ? 2 : Spacing.xs,
          paddingHorizontal: size === "sm" ? Spacing.sm : Spacing.sm + 4,
        },
        style,
      ]}
    >
      <Text
        style={[
          size === "sm" ? Typography.caption : Typography.bodySm,
          { color: text, fontWeight: "600" },
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    borderRadius: BorderRadius.round,
    alignSelf: "flex-start",
  },
});
