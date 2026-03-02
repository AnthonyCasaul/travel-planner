// ============================================================
// Home Screen - Dashboard with trips & AI previews
// ============================================================

import React, { useMemo, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  StatusBar,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { CompositeNavigationProp } from "@react-navigation/native";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { useTheme } from "../hooks/useTheme";
import { useTripStore, TripState } from "../store/tripStore";
import { useUserStore, UserState } from "../store/userStore";
import { TripCard } from "../components/features/TripCard";
import { DestinationCard } from "../components/features/DestinationCard";
import { Button, SectionHeader, Card, EmptyState } from "../components/ui";
import { Spacing, Typography, BorderRadius, Shadows } from "../theme";
import { getGreeting } from "../utils/helpers";
import { TRENDING_DESTINATIONS } from "../utils/constants";
import {
  RootStackParamList,
  MainTabParamList,
  TrendingDestination,
  Trip,
} from "../types";

type Props = {
  navigation: CompositeNavigationProp<
    BottomTabNavigationProp<MainTabParamList, "Home">,
    NativeStackNavigationProp<RootStackParamList>
  >;
};

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, isDark } = useTheme();
  const trips = useTripStore((state: TripState) => state.trips);
  const preferences = useUserStore((state: UserState) => state.preferences);
  const [refreshing, setRefreshing] = React.useState(false);

  const upcomingTrips = useMemo(
    () =>
      trips
        .filter((t: Trip) => new Date(t.startDate) >= new Date())
        .sort(
          (a: Trip, b: Trip) =>
            new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
        ),
    [trips],
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const handleTripPress = useCallback(
    (tripId: string) => {
      navigation.navigate("TripDetails", { tripId });
    },
    [navigation],
  );

  const handleDestinationPress = useCallback(
    (dest: TrendingDestination) => {
      navigation.navigate("CreateTrip");
    },
    [navigation],
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text
              style={[Typography.bodyMedium, { color: colors.textTertiary }]}
            >
              {getGreeting()} 👋
            </Text>
            <Text style={[Typography.h1, { color: colors.text, marginTop: 2 }]}>
              TravelMate
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate("Chat")}
            style={[
              styles.notifBtn,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={22}
              color={colors.text}
            />
          </TouchableOpacity>
        </View>

        {/* Quick Action */}
        <TouchableOpacity
          onPress={() => navigation.navigate("CreateTrip")}
          activeOpacity={0.8}
          style={[
            styles.planButton,
            { backgroundColor: colors.primary },
            Shadows.lg,
          ]}
        >
          <View style={styles.planButtonContent}>
            <View>
              <Text style={[Typography.h3, { color: "#FFF" }]}>
                Plan a New Trip
              </Text>
              <Text
                style={[
                  Typography.bodySm,
                  { color: "rgba(255,255,255,0.8)", marginTop: 2 },
                ]}
              >
                AI-powered itinerary in seconds
              </Text>
            </View>
            <View style={styles.planIconCircle}>
              <Ionicons name="add" size={28} color={colors.primary} />
            </View>
          </View>
        </TouchableOpacity>

        {/* AI Tip Card */}
        <Card style={styles.aiCard} elevation="sm">
          <View style={styles.aiCardRow}>
            <View
              style={[
                styles.aiIcon,
                { backgroundColor: `${colors.secondary}15` },
              ]}
            >
              <Ionicons name="sparkles" size={20} color={colors.secondary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[Typography.h4, { color: colors.text }]}>
                AI Travel Tip
              </Text>
              <Text
                style={[
                  Typography.bodySm,
                  { color: colors.textSecondary, marginTop: 2 },
                ]}
              >
                March is perfect for cherry blossom season in Japan! 🌸 Want me
                to plan a trip?
              </Text>
            </View>
          </View>
          <Button
            title="Ask AI Assistant"
            onPress={() => navigation.navigate("Chat")}
            variant="outline"
            size="sm"
            style={{ marginTop: Spacing.sm + 4 }}
          />
        </Card>

        {/* Upcoming Trips */}
        <SectionHeader
          title="Your Trips"
          subtitle={`${upcomingTrips.length} upcoming`}
          actionLabel={trips.length > 0 ? "See All" : undefined}
          onActionPress={() => {}}
        />

        {upcomingTrips.length > 0 ? (
          upcomingTrips
            .slice(0, 3)
            .map((trip: Trip) => (
              <TripCard
                key={trip.id}
                trip={trip}
                onPress={() => handleTripPress(trip.id)}
              />
            ))
        ) : (
          <EmptyState
            icon="🗺️"
            title="No trips yet"
            description="Start planning your next adventure with our AI-powered planner"
            actionLabel="Create First Trip"
            onAction={() => navigation.navigate("CreateTrip")}
          />
        )}

        {/* Trending */}
        <SectionHeader
          title="Trending Destinations"
          subtitle="Popular this season"
        />
        <FlatList
          data={
            TRENDING_DESTINATIONS.slice(
              0,
              6,
            ) as unknown as TrendingDestination[]
          }
          renderItem={({ item }) => (
            <DestinationCard
              destination={item}
              onPress={() => handleDestinationPress(item)}
            />
          )}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.trendingList}
        />

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingTop: 60,
    paddingBottom: Spacing.md,
  },
  notifBtn: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.round,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  planButton: {
    marginHorizontal: Spacing.md,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  planButtonContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  planIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
  },
  aiCard: {
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  aiCardRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  aiIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.sm + 4,
  },
  trendingList: {
    paddingHorizontal: Spacing.md,
  },
  bottomSpacer: {
    height: Spacing.xl,
  },
});
