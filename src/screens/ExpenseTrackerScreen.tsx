// ============================================================
// Expense Tracker Screen - Log and visualize trip expenses
// ============================================================

import React, { useState, useCallback, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
  FlatList,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { useTheme } from "../hooks/useTheme";
import { useTripStore, TripState } from "../store/tripStore";
import { Button, Input, Card, Badge, Chip } from "../components/ui";
import { Spacing, Typography, BorderRadius } from "../theme";
import {
  formatCurrency,
  formatDate,
  getCategoryConfig,
  calculateExpensesByCategory,
} from "../utils/helpers";
import { CATEGORY_CONFIG } from "../utils/constants";
import { RootStackParamList, ActivityCategory, Expense, Trip } from "../types";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "ExpenseTracker">;
  route: RouteProp<RootStackParamList, "ExpenseTracker">;
};

const EXPENSE_CATEGORIES: ActivityCategory[] = [
  "food",
  "transport",
  "accommodation",
  "culture",
  "shopping",
  "adventure",
  "nightlife",
  "relaxation",
];

export const ExpenseTrackerScreen: React.FC<Props> = ({
  navigation,
  route,
}) => {
  const { colors, isDark } = useTheme();
  const { tripId } = route.params;
  const trip = useTripStore((state: TripState) =>
    state.trips.find((t: Trip) => t.id === tripId),
  );
  const addExpense = useTripStore((state: TripState) => state.addExpense);
  const removeExpense = useTripStore((state: TripState) => state.removeExpense);

  const [showAddModal, setShowAddModal] = useState(false);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<ActivityCategory>("food");

  const expenses = trip?.expenses || [];
  const totalSpent = useMemo(
    () => expenses.reduce((sum: number, e: Expense) => sum + e.amount, 0),
    [expenses],
  );
  const expensesByCategory = useMemo(
    () => calculateExpensesByCategory(expenses),
    [expenses],
  );
  const budgetEstimate = trip?.budgetBreakdown?.totalEstimated || 0;
  const remaining = budgetEstimate - totalSpent;

  const handleAddExpense = useCallback(() => {
    if (!description.trim() || !amount.trim() || isNaN(Number(amount))) {
      Alert.alert(
        "Invalid Input",
        "Please enter a valid description and amount",
      );
      return;
    }

    addExpense({
      tripId,
      category,
      description: description.trim(),
      amount: parseFloat(amount),
      currency: "USD",
      date: new Date().toISOString(),
    });

    setDescription("");
    setAmount("");
    setShowAddModal(false);
  }, [description, amount, category, tripId, addExpense]);

  const handleDeleteExpense = useCallback(
    (expenseId: string) => {
      Alert.alert("Delete Expense", "Are you sure?", [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => removeExpense(tripId, expenseId),
        },
      ]);
    },
    [tripId, removeExpense],
  );

  const topCategories = Object.entries(expensesByCategory)
    .sort(([, a]: [string, number], [, b]: [string, number]) => b - a)
    .slice(0, 5);

  const renderExpense = useCallback(
    ({ item }: { item: Expense }) => {
      const config = getCategoryConfig(item.category);
      const catColor = colors[config.color as keyof typeof colors] as string;
      return (
        <TouchableOpacity
          onLongPress={() => handleDeleteExpense(item.id)}
          activeOpacity={0.8}
          style={[
            styles.expenseItem,
            { borderBottomColor: colors.borderLight },
          ]}
        >
          <View
            style={[styles.expenseIcon, { backgroundColor: `${catColor}15` }]}
          >
            <Ionicons
              name={config.icon as keyof typeof Ionicons.glyphMap}
              size={18}
              color={catColor}
            />
          </View>
          <View style={styles.expenseContent}>
            <Text style={[Typography.body, { color: colors.text }]}>
              {item.description}
            </Text>
            <Text style={[Typography.caption, { color: colors.textTertiary }]}>
              {config.label} · {formatDate(item.date, "month-day")}
            </Text>
          </View>
          <Text style={[Typography.h4, { color: colors.error }]}>
            -{formatCurrency(item.amount, item.currency)}
          </Text>
        </TouchableOpacity>
      );
    },
    [colors, handleDeleteExpense],
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[Typography.h2, { color: colors.text }]}>Expenses</Text>
        <TouchableOpacity
          onPress={() => setShowAddModal(true)}
          style={styles.addBtn}
        >
          <Ionicons name="add-circle" size={28} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={expenses}
        renderItem={renderExpense}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            {/* Summary Cards */}
            <View style={styles.summaryRow}>
              <Card style={[styles.summaryCard, { flex: 1 }]} elevation="sm">
                <Text
                  style={[Typography.caption, { color: colors.textTertiary }]}
                >
                  Total Spent
                </Text>
                <Text
                  style={[Typography.h2, { color: colors.error, marginTop: 2 }]}
                >
                  {formatCurrency(totalSpent)}
                </Text>
              </Card>
              <Card style={[styles.summaryCard, { flex: 1 }]} elevation="sm">
                <Text
                  style={[Typography.caption, { color: colors.textTertiary }]}
                >
                  {remaining >= 0 ? "Remaining" : "Over Budget"}
                </Text>
                <Text
                  style={[
                    Typography.h2,
                    {
                      color: remaining >= 0 ? colors.success : colors.error,
                      marginTop: 2,
                    },
                  ]}
                >
                  {formatCurrency(Math.abs(remaining))}
                </Text>
              </Card>
            </View>

            {/* Progress bar */}
            {budgetEstimate > 0 && (
              <Card style={styles.progressCard} elevation="sm">
                <View style={styles.progressHeader}>
                  <Text style={[Typography.label, { color: colors.text }]}>
                    Budget Usage
                  </Text>
                  <Text
                    style={[Typography.bodySm, { color: colors.textTertiary }]}
                  >
                    {Math.round((totalSpent / budgetEstimate) * 100)}%
                  </Text>
                </View>
                <View
                  style={[
                    styles.progressBar,
                    { backgroundColor: colors.surface },
                  ]}
                >
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${Math.min((totalSpent / budgetEstimate) * 100, 100)}%`,
                        backgroundColor:
                          remaining >= 0 ? colors.success : colors.error,
                      },
                    ]}
                  />
                </View>
              </Card>
            )}

            {/* Category breakdown */}
            {topCategories.length > 0 && (
              <Card style={styles.categoryCard} elevation="sm">
                <Text
                  style={[
                    Typography.h4,
                    { color: colors.text, marginBottom: Spacing.sm },
                  ]}
                >
                  By Category
                </Text>
                {topCategories.map(([cat, amt]: [string, number]) => {
                  const config = getCategoryConfig(cat as ActivityCategory);
                  const pct =
                    totalSpent > 0 ? Math.round((amt / totalSpent) * 100) : 0;
                  return (
                    <View key={cat} style={styles.categoryRow}>
                      <Text
                        style={[
                          Typography.bodySm,
                          { color: colors.text, flex: 1 },
                        ]}
                      >
                        {config.label}
                      </Text>
                      <Text
                        style={[
                          Typography.bodySm,
                          { color: colors.textSecondary },
                        ]}
                      >
                        {formatCurrency(amt)} ({pct}%)
                      </Text>
                    </View>
                  );
                })}
              </Card>
            )}

            <Text
              style={[
                Typography.h4,
                {
                  color: colors.text,
                  paddingHorizontal: Spacing.md,
                  marginTop: Spacing.md,
                  marginBottom: Spacing.sm,
                },
              ]}
            >
              All Expenses
            </Text>
          </>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📊</Text>
            <Text
              style={[
                Typography.bodyMedium,
                { color: colors.textTertiary, textAlign: "center" },
              ]}
            >
              No expenses recorded yet.{"\n"}Tap + to add your first expense.
            </Text>
          </View>
        }
      />

      {/* Add Expense Modal */}
      <Modal visible={showAddModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              { backgroundColor: colors.background },
            ]}
          >
            <View style={styles.modalHeader}>
              <Text style={[Typography.h3, { color: colors.text }]}>
                Add Expense
              </Text>
              <TouchableOpacity onPress={() => setShowAddModal(false)}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            <Input
              label="Description"
              placeholder="e.g. Dinner at local restaurant"
              value={description}
              onChangeText={setDescription}
            />

            <Input
              label="Amount (USD)"
              placeholder="0.00"
              value={amount}
              onChangeText={setAmount}
              keyboardType="decimal-pad"
              icon={
                <Text style={[Typography.body, { color: colors.textTertiary }]}>
                  $
                </Text>
              }
            />

            <Text
              style={[
                Typography.label,
                { color: colors.textSecondary, marginBottom: Spacing.sm },
              ]}
            >
              Category
            </Text>
            <View style={styles.chipWrap}>
              {EXPENSE_CATEGORIES.map((cat) => {
                const config = CATEGORY_CONFIG[cat];
                return (
                  <Chip
                    key={cat}
                    label={config.label}
                    selected={category === cat}
                    onPress={() => setCategory(cat)}
                  />
                );
              })}
            </View>

            <Button
              title="Add Expense"
              onPress={handleAddExpense}
              fullWidth
              size="lg"
              style={{ marginTop: Spacing.lg }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 56,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  addBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  listContent: {
    paddingBottom: Spacing.xxl,
  },
  summaryRow: {
    flexDirection: "row",
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    gap: Spacing.sm,
  },
  summaryCard: {
    alignItems: "center",
  },
  progressCard: {
    marginHorizontal: Spacing.md,
    marginTop: Spacing.sm,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.sm,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
  categoryCard: {
    marginHorizontal: Spacing.md,
    marginTop: Spacing.sm,
  },
  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: Spacing.xs + 2,
  },
  expenseItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.sm + 4,
    paddingHorizontal: Spacing.md,
    borderBottomWidth: 1,
  },
  expenseIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.sm + 4,
  },
  expenseContent: {
    flex: 1,
  },
  empty: {
    alignItems: "center",
    paddingVertical: Spacing.xxl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    borderTopLeftRadius: BorderRadius.xxl,
    borderTopRightRadius: BorderRadius.xxl,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxl,
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  chipWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
});
