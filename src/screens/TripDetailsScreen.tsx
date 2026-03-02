// ============================================================
// Trip Details Screen - Itinerary, outfits, budget, expenses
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
  Share,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { useTheme } from "../hooks/useTheme";
import { useTripStore, TripState } from "../store/tripStore";
import { ActivityCard } from "../components/features/ActivityCard";
import { BudgetChart } from "../components/features/BudgetChart";
import {
  Button,
  Card,
  Badge,
  SectionHeader,
  CardSkeleton,
} from "../components/ui";
import { Spacing, Typography, BorderRadius, Shadows } from "../theme";
import { formatDate, daysBetween, formatCurrency } from "../utils/helpers";
import {
  RootStackParamList,
  DayItinerary,
  Trip,
  Expense,
  Activity,
  OutfitSuggestion,
} from "../types";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "TripDetails">;
  route: RouteProp<RootStackParamList, "TripDetails">;
};

type TabType = "itinerary" | "outfits" | "budget";

export const TripDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { colors, isDark } = useTheme();
  const { tripId } = route.params;
  const trip = useTripStore((state: TripState) =>
    state.trips.find((t: Trip) => t.id === tripId),
  );
  const toggleBookmark = useTripStore(
    (state: TripState) => state.toggleBookmark,
  );
  const deleteTrip = useTripStore((state: TripState) => state.deleteTrip);

  const [activeTab, setActiveTab] = useState<TabType>("itinerary");
  const [selectedDay, setSelectedDay] = useState(0);

  const days = useMemo(
    () => (trip ? daysBetween(trip.startDate, trip.endDate) : 0),
    [trip],
  );

  const handleShare = useCallback(async () => {
    if (!trip) return;
    try {
      await Share.share({
        title: `Trip to ${trip.destination}`,
        message: `Check out my trip to ${trip.destination}, ${trip.country}!\n${formatDate(trip.startDate)} - ${formatDate(trip.endDate)}\n\nPlanned with TravelMate ✈️`,
      });
    } catch (error) {
      // ignore
    }
  }, [trip]);

  const handleDelete = useCallback(() => {
    Alert.alert(
      "Delete Trip",
      "Are you sure you want to delete this trip? This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            deleteTrip(tripId);
            navigation.goBack();
          },
        },
      ],
    );
  }, [tripId, deleteTrip, navigation]);

  if (!trip) {
    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor: colors.background,
            justifyContent: "center",
            alignItems: "center",
          },
        ]}
      >
        <Text style={[Typography.body, { color: colors.textSecondary }]}>
          Trip not found
        </Text>
        <Button
          title="Go Back"
          onPress={() => navigation.goBack()}
          style={{ marginTop: Spacing.md }}
        />
      </View>
    );
  }

  const tabs: { key: TabType; label: string; icon: string }[] = [
    { key: "itinerary", label: "Itinerary", icon: "calendar" },
    { key: "outfits", label: "What to Wear", icon: "shirt" },
    { key: "budget", label: "Budget", icon: "wallet" },
  ];

  const currentDay: DayItinerary | undefined = trip.itinerary[selectedDay];

  const totalExpenses = trip.expenses.reduce(
    (sum: number, e: Expense) => sum + e.amount,
    0,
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
        <View style={styles.headerCenter}>
          <Text
            style={[Typography.h3, { color: colors.text }]}
            numberOfLines={1}
          >
            {trip.destination}
          </Text>
          <Text style={[Typography.caption, { color: colors.textTertiary }]}>
            {trip.country} · {days} days
          </Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity onPress={handleShare} style={styles.iconBtn}>
            <Ionicons name="share-outline" size={22} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDelete} style={styles.iconBtn}>
            <Ionicons name="trash-outline" size={22} color={colors.error} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Trip meta */}
      <View style={styles.metaRow}>
        <View style={[styles.metaChip, { backgroundColor: colors.surface }]}>
          <Ionicons name="calendar-outline" size={14} color={colors.primary} />
          <Text
            style={[Typography.caption, { color: colors.text, marginLeft: 4 }]}
          >
            {formatDate(trip.startDate, "month-day")} -{" "}
            {formatDate(trip.endDate, "month-day")}
          </Text>
        </View>
        <Badge label={trip.budgetTier} variant="primary" />
        <Badge label={trip.tripType} variant="info" />
        {totalExpenses > 0 && (
          <TouchableOpacity
            onPress={() => navigation.navigate("ExpenseTracker", { tripId })}
            style={[styles.metaChip, { backgroundColor: colors.successLight }]}
          >
            <Text
              style={[
                Typography.caption,
                { color: colors.success, fontWeight: "600" },
              ]}
            >
              Spent: {formatCurrency(totalExpenses)}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Tabs */}
      <View style={[styles.tabBar, { backgroundColor: colors.surface }]}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            onPress={() => setActiveTab(tab.key)}
            style={[
              styles.tab,
              activeTab === tab.key && {
                borderBottomColor: colors.primary,
                borderBottomWidth: 2,
              },
            ]}
          >
            <Ionicons
              name={tab.icon as keyof typeof Ionicons.glyphMap}
              size={18}
              color={
                activeTab === tab.key ? colors.primary : colors.textTertiary
              }
            />
            <Text
              style={[
                Typography.buttonSm,
                {
                  color:
                    activeTab === tab.key
                      ? colors.primary
                      : colors.textTertiary,
                  marginLeft: 4,
                },
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* ITINERARY TAB */}
        {activeTab === "itinerary" && (
          <>
            {trip.itinerary.length > 0 ? (
              <>
                {/* Day selector */}
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.daySelector}
                >
                  {trip.itinerary.map((day: DayItinerary, index: number) => (
                    <TouchableOpacity
                      key={day.day}
                      onPress={() => setSelectedDay(index)}
                      style={[
                        styles.dayChip,
                        {
                          backgroundColor:
                            selectedDay === index
                              ? colors.primary
                              : colors.surface,
                          borderColor:
                            selectedDay === index
                              ? colors.primary
                              : colors.border,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          Typography.label,
                          {
                            color: selectedDay === index ? "#FFF" : colors.text,
                          },
                        ]}
                      >
                        Day {day.day}
                      </Text>
                      <Text
                        style={[
                          Typography.caption,
                          {
                            color:
                              selectedDay === index
                                ? "rgba(255,255,255,0.7)"
                                : colors.textTertiary,
                          },
                        ]}
                      >
                        {formatDate(day.date, "month-day")}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>

                {/* Day activities */}
                {currentDay && (
                  <View style={styles.dayContent}>
                    <Text
                      style={[
                        Typography.h3,
                        { color: colors.text, marginBottom: Spacing.sm },
                      ]}
                    >
                      {currentDay.title}
                    </Text>
                    {currentDay.activities.map((activity: Activity) => (
                      <ActivityCard
                        key={activity.id}
                        activity={activity}
                        onBookmark={() => toggleBookmark(tripId, activity.id)}
                      />
                    ))}
                  </View>
                )}
              </>
            ) : (
              <View style={styles.loadingContainer}>
                <CardSkeleton />
                <CardSkeleton />
                <Text
                  style={[
                    Typography.bodySm,
                    {
                      color: colors.textTertiary,
                      textAlign: "center",
                      marginTop: Spacing.sm,
                    },
                  ]}
                >
                  Loading AI-generated itinerary...
                </Text>
              </View>
            )}
          </>
        )}

        {/* OUTFITS TAB */}
        {activeTab === "outfits" && (
          <>
            {trip.outfitSuggestions && trip.outfitSuggestions.length > 0 ? (
              trip.outfitSuggestions.map((outfit: OutfitSuggestion) => (
                <Card key={outfit.id} style={styles.outfitCard}>
                  <Text style={[Typography.h4, { color: colors.text }]}>
                    👔 {outfit.occasion}
                  </Text>

                  <Text
                    style={[
                      Typography.label,
                      { color: colors.textSecondary, marginTop: Spacing.sm },
                    ]}
                  >
                    Suggested Items:
                  </Text>
                  {outfit.items.map((item: string, i: number) => (
                    <View key={i} style={styles.outfitItem}>
                      <Ionicons
                        name="checkmark-circle"
                        size={16}
                        color={colors.success}
                      />
                      <Text
                        style={[
                          Typography.bodyMedium,
                          { color: colors.text, marginLeft: Spacing.sm },
                        ]}
                      >
                        {item}
                      </Text>
                    </View>
                  ))}

                  <View
                    style={[
                      styles.noteBox,
                      { backgroundColor: colors.infoLight },
                    ]}
                  >
                    <Ionicons
                      name="partly-sunny"
                      size={16}
                      color={colors.info}
                    />
                    <Text
                      style={[
                        Typography.bodySm,
                        { color: colors.info, marginLeft: Spacing.sm, flex: 1 },
                      ]}
                    >
                      {outfit.weatherNote}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.noteBox,
                      { backgroundColor: colors.warningLight },
                    ]}
                  >
                    <Ionicons
                      name="information-circle"
                      size={16}
                      color={colors.warning}
                    />
                    <Text
                      style={[
                        Typography.bodySm,
                        {
                          color: colors.warning,
                          marginLeft: Spacing.sm,
                          flex: 1,
                        },
                      ]}
                    >
                      {outfit.culturalNote}
                    </Text>
                  </View>

                  {outfit.tips.length > 0 && (
                    <View style={{ marginTop: Spacing.sm }}>
                      <Text
                        style={[
                          Typography.label,
                          { color: colors.textSecondary },
                        ]}
                      >
                        Tips:
                      </Text>
                      {outfit.tips.map((tip: string, i: number) => (
                        <Text
                          key={i}
                          style={[
                            Typography.bodySm,
                            { color: colors.textSecondary, marginTop: 2 },
                          ]}
                        >
                          • {tip}
                        </Text>
                      ))}
                    </View>
                  )}
                </Card>
              ))
            ) : (
              <View style={styles.loadingContainer}>
                <CardSkeleton />
                <Text
                  style={[
                    Typography.bodySm,
                    {
                      color: colors.textTertiary,
                      textAlign: "center",
                      marginTop: Spacing.sm,
                    },
                  ]}
                >
                  Loading outfit suggestions...
                </Text>
              </View>
            )}
          </>
        )}

        {/* BUDGET TAB */}
        {activeTab === "budget" && (
          <>
            {trip.budgetBreakdown ? (
              <>
                <BudgetChart breakdown={trip.budgetBreakdown} />

                {/* Tier comparison */}
                <Card style={styles.tierCard}>
                  <Text style={[Typography.h4, { color: colors.text }]}>
                    Daily Budget by Tier
                  </Text>
                  <View style={styles.tierGrid}>
                    {(["budget", "midRange", "luxury"] as const).map((tier) => {
                      const data = trip.budgetBreakdown!.tiers[tier];
                      const label =
                        tier === "midRange"
                          ? "Mid-Range"
                          : tier.charAt(0).toUpperCase() + tier.slice(1);
                      return (
                        <View
                          key={tier}
                          style={[
                            styles.tierCol,
                            { borderColor: colors.border },
                          ]}
                        >
                          <Text
                            style={[
                              Typography.label,
                              { color: colors.primary },
                            ]}
                          >
                            {label}
                          </Text>
                          <Text
                            style={[
                              Typography.h3,
                              { color: colors.text, marginTop: 4 },
                            ]}
                          >
                            {formatCurrency(data.total)}
                          </Text>
                          <Text
                            style={[
                              Typography.caption,
                              { color: colors.textTertiary },
                            ]}
                          >
                            per day
                          </Text>
                        </View>
                      );
                    })}
                  </View>
                </Card>

                {/* Expense tracker link */}
                <Button
                  title="📊 Track Expenses"
                  onPress={() =>
                    navigation.navigate("ExpenseTracker", { tripId })
                  }
                  variant="outline"
                  fullWidth
                  style={{ marginTop: Spacing.sm }}
                />
              </>
            ) : (
              <View style={styles.loadingContainer}>
                <CardSkeleton />
                <Text
                  style={[
                    Typography.bodySm,
                    {
                      color: colors.textTertiary,
                      textAlign: "center",
                      marginTop: Spacing.sm,
                    },
                  ]}
                >
                  Loading budget breakdown...
                </Text>
              </View>
            )}
          </>
        )}

        <View style={{ height: Spacing.xxl }} />
      </ScrollView>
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
  headerCenter: {
    flex: 1,
    alignItems: "center",
  },
  headerActions: {
    flexDirection: "row",
  },
  iconBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
    flexWrap: "wrap",
  },
  metaChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.round,
  },
  tabBar: {
    flexDirection: "row",
    paddingHorizontal: Spacing.md,
  },
  tab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.sm + 4,
  },
  content: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
  },
  daySelector: {
    paddingBottom: Spacing.md,
    gap: Spacing.sm,
  },
  dayChip: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    alignItems: "center",
    minWidth: 70,
  },
  dayContent: {
    paddingTop: Spacing.sm,
  },
  loadingContainer: {
    paddingTop: Spacing.md,
  },
  outfitCard: {
    marginBottom: Spacing.md,
  },
  outfitItem: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.xs + 2,
  },
  noteBox: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.sm + 4,
    borderRadius: BorderRadius.sm,
    marginTop: Spacing.sm,
  },
  tierCard: {
    marginTop: Spacing.sm,
  },
  tierGrid: {
    flexDirection: "row",
    marginTop: Spacing.sm,
    gap: Spacing.sm,
  },
  tierCol: {
    flex: 1,
    alignItems: "center",
    paddingVertical: Spacing.sm + 4,
    borderWidth: 1,
    borderRadius: BorderRadius.md,
  },
});
