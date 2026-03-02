// ============================================================
// DestinationCard Component - For explore / trending
// ============================================================

import React from "react";
import { View, Text, ImageBackground, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { TrendingDestination } from "../../types";
import { Card } from "../ui/Card";
import { useTheme } from "../../hooks/useTheme";
import { formatCurrency } from "../../utils/helpers";
import { BorderRadius, Spacing, Typography } from "../../theme";

interface DestinationCardProps {
  destination: TrendingDestination;
  onPress: () => void;
  layout?: "horizontal" | "vertical";
}

export const DestinationCard: React.FC<DestinationCardProps> = ({
  destination,
  onPress,
  layout = "vertical",
}) => {
  const { colors } = useTheme();

  if (layout === "horizontal") {
    return (
      <Card
        onPress={onPress}
        style={styles.horizontalCard}
        padding="none"
        elevation="md"
      >
        <ImageBackground
          source={{ uri: destination.imageUrl }}
          style={styles.horizontalImage}
          imageStyle={{
            borderTopLeftRadius: BorderRadius.lg,
            borderBottomLeftRadius: BorderRadius.lg,
          }}
        />
        <View style={styles.horizontalContent}>
          <Text style={[Typography.h4, { color: colors.text }]}>
            {destination.name}
          </Text>
          <Text style={[Typography.caption, { color: colors.textTertiary }]}>
            {destination.country}
          </Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={14} color={colors.accent} />
            <Text
              style={[
                Typography.bodySm,
                { color: colors.text, marginLeft: 4, fontWeight: "600" },
              ]}
            >
              {destination.rating}
            </Text>
            <Text
              style={[
                Typography.caption,
                { color: colors.textTertiary, marginLeft: Spacing.sm },
              ]}
            >
              ~{formatCurrency(destination.averageBudget)}/day
            </Text>
          </View>
        </View>
      </Card>
    );
  }

  return (
    <Card
      onPress={onPress}
      style={styles.verticalCard}
      padding="none"
      elevation="md"
    >
      <ImageBackground
        source={{ uri: destination.imageUrl }}
        style={styles.verticalImage}
        imageStyle={{
          borderTopLeftRadius: BorderRadius.lg,
          borderTopRightRadius: BorderRadius.lg,
        }}
      >
        <View style={styles.overlay}>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={12} color="#FBBF24" />
            <Text
              style={[
                Typography.caption,
                { color: "#FFF", fontWeight: "700", marginLeft: 3 },
              ]}
            >
              {destination.rating}
            </Text>
          </View>
        </View>
      </ImageBackground>
      <View style={styles.verticalContent}>
        <Text style={[Typography.h4, { color: colors.text }]}>
          {destination.name}
        </Text>
        <Text style={[Typography.caption, { color: colors.textTertiary }]}>
          {destination.country} · {destination.bestSeason}
        </Text>
        <Text
          style={[
            Typography.bodySm,
            { color: colors.textSecondary, marginTop: 4 },
          ]}
          numberOfLines={2}
        >
          {destination.description}
        </Text>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  verticalCard: {
    width: 220,
    marginRight: Spacing.md,
  },
  verticalImage: {
    height: 140,
    justifyContent: "flex-end",
  },
  verticalContent: {
    padding: Spacing.sm + 4,
  },
  overlay: {
    padding: Spacing.sm,
    alignItems: "flex-end",
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.round,
  },
  horizontalCard: {
    flexDirection: "row",
    marginBottom: Spacing.sm + 4,
    height: 100,
  },
  horizontalImage: {
    width: 100,
    height: "100%",
  },
  horizontalContent: {
    flex: 1,
    padding: Spacing.sm + 4,
    justifyContent: "center",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.xs,
  },
});
