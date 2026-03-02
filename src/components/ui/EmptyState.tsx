// ============================================================
// EmptyState Component
// ============================================================

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../../hooks/useTheme";
import { Spacing, Typography } from "../../theme";
import { Button } from "./Button";

interface EmptyStateProps {
  icon: string;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{icon}</Text>
      <Text
        style={[
          Typography.h3,
          { color: colors.text, textAlign: "center", marginTop: Spacing.md },
        ]}
      >
        {title}
      </Text>
      <Text
        style={[
          Typography.bodyMedium,
          {
            color: colors.textSecondary,
            textAlign: "center",
            marginTop: Spacing.sm,
            maxWidth: 280,
          },
        ]}
      >
        {description}
      </Text>
      {actionLabel && onAction && (
        <Button
          title={actionLabel}
          onPress={onAction}
          style={{ marginTop: Spacing.lg }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.huge,
  },
  icon: {
    fontSize: 64,
  },
});
