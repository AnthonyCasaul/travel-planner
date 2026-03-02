// ============================================================
// Profile Screen - Settings, saved trips, preferences
// ============================================================

import React, { useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
  Switch,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { CompositeNavigationProp } from "@react-navigation/native";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { useTheme } from "../hooks/useTheme";
import { useUserStore, UserState } from "../store/userStore";
import { useTripStore, TripState } from "../store/tripStore";
import { Card, Badge, Button } from "../components/ui";
import { Spacing, Typography, BorderRadius } from "../theme";
import { TRAVEL_STYLES, BUDGET_TIERS } from "../utils/constants";
import {
  RootStackParamList,
  MainTabParamList,
  Trip,
  Expense,
  TravelStyle,
} from "../types";

type Props = {
  navigation: CompositeNavigationProp<
    BottomTabNavigationProp<MainTabParamList, "Profile">,
    NativeStackNavigationProp<RootStackParamList>
  >;
};

export const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, isDark, toggleTheme } = useTheme();
  const preferences = useUserStore((state: UserState) => state.preferences);
  const resetPreferences = useUserStore(
    (state: UserState) => state.resetPreferences,
  );
  const trips = useTripStore((state: TripState) => state.trips);

  const totalTrips = trips.length;
  const totalExpenses = trips.reduce(
    (sum: number, t: Trip) =>
      sum + t.expenses.reduce((s: number, e: Expense) => s + e.amount, 0),
    0,
  );
  const bookmarkedCount = trips.reduce(
    (sum: number, t: Trip) => sum + t.bookmarks.length,
    0,
  );
  const countriesVisited = new Set(trips.map((t: Trip) => t.country)).size;

  const handleReset = useCallback(() => {
    Alert.alert(
      "Reset Preferences",
      "This will reset all your preferences. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => resetPreferences(),
        },
      ],
    );
  }, [resetPreferences]);

  const SettingRow: React.FC<{
    icon: keyof typeof Ionicons.glyphMap;
    label: string;
    value?: string;
    onPress?: () => void;
    rightComponent?: React.ReactNode;
  }> = ({ icon, label, value, onPress, rightComponent }) => (
    <TouchableOpacity
      onPress={onPress}
      disabled={!onPress && !rightComponent}
      activeOpacity={onPress ? 0.7 : 1}
      style={[styles.settingRow, { borderBottomColor: colors.borderLight }]}
    >
      <View
        style={[styles.settingIcon, { backgroundColor: `${colors.primary}15` }]}
      >
        <Ionicons name={icon} size={18} color={colors.primary} />
      </View>
      <View style={styles.settingContent}>
        <Text style={[Typography.body, { color: colors.text }]}>{label}</Text>
        {value && (
          <Text style={[Typography.bodySm, { color: colors.textTertiary }]}>
            {value}
          </Text>
        )}
      </View>
      {rightComponent ||
        (onPress && (
          <Ionicons
            name="chevron-forward"
            size={18}
            color={colors.textTertiary}
          />
        ))}
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[Typography.h1, { color: colors.text }]}>Profile</Text>
        </View>

        {/* Avatar & Stats */}
        <View style={styles.profileSection}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarText}>✈️</Text>
          </View>
          <Text
            style={[
              Typography.h2,
              { color: colors.text, marginTop: Spacing.sm },
            ]}
          >
            Traveler
          </Text>
          <Text style={[Typography.bodyMedium, { color: colors.textTertiary }]}>
            TravelMate Explorer
          </Text>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {[
            { label: "Trips", value: totalTrips.toString(), icon: "🗺️" },
            {
              label: "Countries",
              value: countriesVisited.toString(),
              icon: "🌍",
            },
            {
              label: "Bookmarks",
              value: bookmarkedCount.toString(),
              icon: "⭐",
            },
            { label: "Spent", value: `$${totalExpenses}`, icon: "💰" },
          ].map((stat, i) => (
            <View
              key={i}
              style={[
                styles.statCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.borderLight,
                },
              ]}
            >
              <Text style={styles.statIcon}>{stat.icon}</Text>
              <Text style={[Typography.h3, { color: colors.text }]}>
                {stat.value}
              </Text>
              <Text
                style={[Typography.caption, { color: colors.textTertiary }]}
              >
                {stat.label}
              </Text>
            </View>
          ))}
        </View>

        {/* Preferences */}
        <Card style={styles.section}>
          <Text
            style={[
              Typography.h4,
              { color: colors.text, marginBottom: Spacing.sm },
            ]}
          >
            Your Preferences
          </Text>

          {preferences.travelStyles.length > 0 && (
            <View style={styles.prefRow}>
              <Text style={[Typography.label, { color: colors.textSecondary }]}>
                Travel Styles:
              </Text>
              <View style={styles.badgeRow}>
                {preferences.travelStyles.map((style: TravelStyle) => {
                  const config = TRAVEL_STYLES.find(
                    (s: (typeof TRAVEL_STYLES)[number]) => s.id === style,
                  );
                  return (
                    <Badge
                      key={style}
                      label={`${config?.icon || ""} ${config?.label || style}`}
                      variant="primary"
                      size="sm"
                      style={{ marginRight: 4, marginBottom: 4 }}
                    />
                  );
                })}
              </View>
            </View>
          )}

          <View style={styles.prefRow}>
            <Text style={[Typography.label, { color: colors.textSecondary }]}>
              Budget:
            </Text>
            <Badge
              label={
                BUDGET_TIERS.find(
                  (b: (typeof BUDGET_TIERS)[number]) =>
                    b.id === preferences.budgetRange,
                )?.label || preferences.budgetRange
              }
              variant="info"
            />
          </View>

          {preferences.favoriteDestinations.length > 0 && (
            <View style={styles.prefRow}>
              <Text style={[Typography.label, { color: colors.textSecondary }]}>
                Favorites:
              </Text>
              <Text style={[Typography.bodySm, { color: colors.text }]}>
                {preferences.favoriteDestinations.join(", ")}
              </Text>
            </View>
          )}
        </Card>

        {/* Settings */}
        <Card style={styles.section} padding="none">
          <Text
            style={[
              Typography.h4,
              {
                color: colors.text,
                padding: Spacing.md,
                paddingBottom: Spacing.sm,
              },
            ]}
          >
            Settings
          </Text>

          <SettingRow
            icon="moon-outline"
            label="Dark Mode"
            rightComponent={
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#FFF"
              />
            }
          />

          <SettingRow
            icon="globe-outline"
            label="Currency"
            value={preferences.currency}
          />

          <SettingRow
            icon="notifications-outline"
            label="Notifications"
            value="Enabled"
          />

          <SettingRow
            icon="shield-checkmark-outline"
            label="API Configuration"
            value="Set up AI keys"
            onPress={() =>
              Alert.alert(
                "API Setup",
                "Configure your API keys for full AI-powered features.\n\nGo to Settings > Developer to add your OpenAI API key.",
              )
            }
          />

          <SettingRow
            icon="download-outline"
            label="Offline Data"
            value="Manage cached trips"
          />
        </Card>

        {/* Actions */}
        <Card style={styles.section} padding="none">
          <SettingRow
            icon="refresh-outline"
            label="Reset Preferences"
            onPress={handleReset}
          />
          <SettingRow
            icon="information-circle-outline"
            label="About TravelMate"
            value="Version 1.0.0"
          />
        </Card>

        <View style={{ height: Spacing.huge }} />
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
    paddingHorizontal: Spacing.md,
    paddingTop: 60,
    paddingBottom: Spacing.sm,
  },
  profileSection: {
    alignItems: "center",
    paddingVertical: Spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 36,
  },
  statsGrid: {
    flexDirection: "row",
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  statCard: {
    flex: 1,
    alignItems: "center",
    paddingVertical: Spacing.sm + 4,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  statIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  section: {
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  prefRow: {
    marginTop: Spacing.sm,
  },
  badgeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 4,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.sm + 4,
    paddingHorizontal: Spacing.md,
    borderBottomWidth: 1,
  },
  settingIcon: {
    width: 34,
    height: 34,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.sm + 4,
  },
  settingContent: {
    flex: 1,
  },
});
