// ============================================================
// TripCard Component - Trip preview card for dashboard
// ============================================================

import React from "react";
import { View, Text, StyleSheet, ImageBackground } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Trip } from "../../types";
import { useTheme } from "../../hooks/useTheme";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { formatDate, daysBetween } from "../../utils/helpers";
import { BorderRadius, Spacing, Typography, Shadows } from "../../theme";

interface TripCardProps {
  trip: Trip;
  onPress: () => void;
  compact?: boolean;
}

export const TripCard: React.FC<TripCardProps> = ({
  trip,
  onPress,
  compact = false,
}) => {
  const { colors } = useTheme();
  const days = daysBetween(trip.startDate, trip.endDate);
  const isUpcoming = new Date(trip.startDate) > new Date();

  return (
    <Card onPress={onPress} style={styles.card} padding="none" elevation="lg">
      <ImageBackground
        source={{ uri: trip.imageUrl }}
        style={[styles.image, compact && styles.imageCompact]}
        imageStyle={{
          borderTopLeftRadius: BorderRadius.lg,
          borderTopRightRadius: BorderRadius.lg,
        }}
      >
        <View style={styles.imageOverlay}>
          <Badge
            label={isUpcoming ? "Upcoming" : "Completed"}
            variant={isUpcoming ? "info" : "success"}
          />
        </View>
      </ImageBackground>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[Typography.h4, { color: colors.text, flex: 1 }]}>
            {trip.destination}
          </Text>
          <Text style={[Typography.bodySm, { color: colors.textTertiary }]}>
            {trip.country}
          </Text>
        </View>
        <View style={styles.meta}>
          <View style={styles.metaItem}>
            <Ionicons
              name="calendar-outline"
              size={14}
              color={colors.textTertiary}
            />
            <Text
              style={[
                Typography.caption,
                { color: colors.textSecondary, marginLeft: 4 },
              ]}
            >
              {formatDate(trip.startDate, "month-day")} -{" "}
              {formatDate(trip.endDate, "month-day")}
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons
              name="time-outline"
              size={14}
              color={colors.textTertiary}
            />
            <Text
              style={[
                Typography.caption,
                { color: colors.textSecondary, marginLeft: 4 },
              ]}
            >
              {days} days
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons
              name="wallet-outline"
              size={14}
              color={colors.textTertiary}
            />
            <Text
              style={[
                Typography.caption,
                { color: colors.textSecondary, marginLeft: 4 },
              ]}
            >
              {trip.budgetTier}
            </Text>
          </View>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
    marginHorizontal: Spacing.md,
  },
  image: {
    height: 180,
    justifyContent: "flex-start",
  },
  imageCompact: {
    height: 120,
  },
  imageOverlay: {
    padding: Spacing.sm + 4,
    alignItems: "flex-start",
  },
  content: {
    padding: Spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  meta: {
    flexDirection: "row",
    marginTop: Spacing.sm,
    gap: Spacing.md,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
  },
});
