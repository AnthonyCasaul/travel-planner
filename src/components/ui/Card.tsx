// ============================================================
// Card Component - Reusable card container
// ============================================================

import React from "react";
import {
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TouchableOpacity,
} from "react-native";
import { useTheme } from "../../hooks/useTheme";
import { BorderRadius, Spacing, Shadows } from "../../theme";

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  elevation?: "sm" | "md" | "lg";
  padding?: "none" | "sm" | "md" | "lg";
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  onPress,
  elevation = "md",
  padding = "md",
}) => {
  const { colors } = useTheme();

  const shadowStyle = Shadows[elevation];
  const paddingValue = {
    none: 0,
    sm: Spacing.sm,
    md: Spacing.md,
    lg: Spacing.lg,
  }[padding];

  const cardStyle: ViewStyle = {
    backgroundColor: colors.card,
    borderRadius: BorderRadius.lg,
    padding: paddingValue,
    borderWidth: 1,
    borderColor: colors.borderLight,
    ...shadowStyle,
  };

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.7}
        style={[cardStyle, style]}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={[cardStyle, style]}>{children}</View>;
};
