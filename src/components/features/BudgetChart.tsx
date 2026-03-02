// ============================================================
// BudgetChart Component - Visual expense breakdown
// ============================================================

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { BudgetBreakdown } from "../../types";
import { useTheme } from "../../hooks/useTheme";
import { Card } from "../ui/Card";
import { formatCurrency } from "../../utils/helpers";
import { BorderRadius, Spacing, Typography } from "../../theme";

interface BudgetChartProps {
  breakdown: BudgetBreakdown;
}

const CHART_COLORS = [
  "#2563EB",
  "#8B5CF6",
  "#F59E0B",
  "#10B981",
  "#EF4444",
  "#06B6D4",
  "#EC4899",
];

export const BudgetChart: React.FC<BudgetChartProps> = ({ breakdown }) => {
  const { colors } = useTheme();
  const total = breakdown.categories.reduce((sum, c) => sum + c.estimated, 0);

  return (
    <Card style={styles.container}>
      <Text style={[Typography.h4, { color: colors.text }]}>
        Budget Breakdown
      </Text>
      <Text
        style={[
          Typography.caption,
          { color: colors.textTertiary, marginTop: 2 },
        ]}
      >
        Total estimated:{" "}
        {formatCurrency(breakdown.totalEstimated, breakdown.currency)}
      </Text>

      {/* Bar chart */}
      <View style={[styles.barContainer, { backgroundColor: colors.surface }]}>
        {breakdown.categories.map((cat, i) => {
          const width = total > 0 ? (cat.estimated / total) * 100 : 0;
          return (
            <View
              key={cat.name}
              style={[
                styles.barSegment,
                {
                  width: `${width}%`,
                  backgroundColor: CHART_COLORS[i % CHART_COLORS.length],
                },
                i === 0 && {
                  borderTopLeftRadius: 4,
                  borderBottomLeftRadius: 4,
                },
                i === breakdown.categories.length - 1 && {
                  borderTopRightRadius: 4,
                  borderBottomRightRadius: 4,
                },
              ]}
            />
          );
        })}
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        {breakdown.categories.map((cat, i) => (
          <View key={cat.name} style={styles.legendItem}>
            <View
              style={[
                styles.legendDot,
                { backgroundColor: CHART_COLORS[i % CHART_COLORS.length] },
              ]}
            />
            <View style={styles.legendText}>
              <Text style={[Typography.bodySm, { color: colors.text }]}>
                {cat.name}
              </Text>
              <Text
                style={[Typography.caption, { color: colors.textTertiary }]}
              >
                {formatCurrency(cat.estimated, breakdown.currency)} (
                {cat.percentage}%)
              </Text>
            </View>
          </View>
        ))}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  barContainer: {
    flexDirection: "row",
    height: 12,
    borderRadius: 6,
    overflow: "hidden",
    marginTop: Spacing.md,
    marginBottom: Spacing.md,
  },
  barSegment: {
    height: "100%",
  },
  legend: {
    gap: Spacing.sm,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: Spacing.sm,
  },
  legendText: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
