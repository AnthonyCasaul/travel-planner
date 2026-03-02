// ============================================================
// ActivityCard Component
// ============================================================

import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Activity } from "../../types";
import { useTheme } from "../../hooks/useTheme";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { getCategoryConfig, formatCurrency } from "../../utils/helpers";
import { BorderRadius, Spacing, Typography } from "../../theme";

interface ActivityCardProps {
  activity: Activity;
  onPress?: () => void;
  onBookmark?: () => void;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({
  activity,
  onPress,
  onBookmark,
}) => {
  const { colors } = useTheme();
  const config = getCategoryConfig(activity.category);

  const categoryColor = colors[config.color as keyof typeof colors] as string;

  return (
    <Card onPress={onPress} style={styles.card} padding="sm">
      <View style={styles.row}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: `${categoryColor}15` },
          ]}
        >
          <Ionicons
            name={config.icon as keyof typeof Ionicons.glyphMap}
            size={20}
            color={categoryColor}
          />
        </View>
        <View style={styles.content}>
          <Text
            style={[Typography.h4, { color: colors.text }]}
            numberOfLines={1}
          >
            {activity.name}
          </Text>
          <Text
            style={[
              Typography.bodySm,
              { color: colors.textSecondary, marginTop: 2 },
            ]}
            numberOfLines={2}
          >
            {activity.description}
          </Text>
          <View style={styles.meta}>
            <Badge label={config.label} variant="primary" size="sm" />
            {activity.timeSlot && (
              <Text
                style={[
                  Typography.caption,
                  { color: colors.textTertiary, marginLeft: Spacing.sm },
                ]}
              >
                {activity.timeSlot}
              </Text>
            )}
            {activity.estimatedCost > 0 && (
              <Text
                style={[
                  Typography.caption,
                  {
                    color: colors.primary,
                    marginLeft: Spacing.sm,
                    fontWeight: "600",
                  },
                ]}
              >
                {formatCurrency(activity.estimatedCost, activity.currency)}
              </Text>
            )}
          </View>
        </View>
        {onBookmark && (
          <TouchableOpacity onPress={onBookmark} style={styles.bookmark}>
            <Ionicons
              name={activity.isBookmarked ? "bookmark" : "bookmark-outline"}
              size={22}
              color={
                activity.isBookmarked ? colors.accent : colors.textTertiary
              }
            />
          </TouchableOpacity>
        )}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.sm,
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.sm + 4,
  },
  content: {
    flex: 1,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.sm,
  },
  bookmark: {
    padding: Spacing.xs,
    marginLeft: Spacing.sm,
  },
});
