// ============================================================
// Explore Screen - Trending destinations & AI search
// ============================================================

import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { CompositeNavigationProp } from "@react-navigation/native";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { useTheme } from "../hooks/useTheme";
import { Input, SectionHeader, Chip } from "../components/ui";
import { DestinationCard } from "../components/features/DestinationCard";
import { Spacing, Typography } from "../theme";
import { TRENDING_DESTINATIONS } from "../utils/constants";
import {
  RootStackParamList,
  MainTabParamList,
  TrendingDestination,
} from "../types";

const EXPLORE_TAGS = [
  "All",
  "Beach",
  "Mountains",
  "City",
  "Culture",
  "Adventure",
  "Food",
  "Budget",
];

type Props = {
  navigation: CompositeNavigationProp<
    BottomTabNavigationProp<MainTabParamList, "Explore">,
    NativeStackNavigationProp<RootStackParamList>
  >;
};

export const ExploreScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");

  const filteredDestinations = (
    TRENDING_DESTINATIONS as unknown as TrendingDestination[]
  ).filter((d) => {
    const matchesSearch = searchQuery
      ? d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.country.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    const matchesTag =
      selectedTag === "All" ||
      d.tags.some((t: string) => t.toLowerCase() === selectedTag.toLowerCase());
    return matchesSearch && matchesTag;
  });

  const handleDestinationPress = useCallback(
    (dest: TrendingDestination) => {
      navigation.navigate("CreateTrip");
    },
    [navigation],
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      <View style={styles.header}>
        <Text style={[Typography.h1, { color: colors.text }]}>Explore</Text>
        <Text
          style={[
            Typography.bodyMedium,
            { color: colors.textSecondary, marginTop: 2 },
          ]}
        >
          Discover your next destination
        </Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Input
          placeholder="Search destinations..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          icon={
            <Ionicons name="search" size={20} color={colors.textTertiary} />
          }
          containerStyle={{ marginBottom: 0 }}
        />
      </View>

      {/* Tags */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tagsContainer}
      >
        {EXPLORE_TAGS.map((tag) => (
          <Chip
            key={tag}
            label={tag}
            selected={selectedTag === tag}
            onPress={() => setSelectedTag(tag)}
          />
        ))}
      </ScrollView>

      {/* Destinations */}
      <FlatList
        data={filteredDestinations}
        renderItem={({ item }) => (
          <View style={styles.cardContainer}>
            <DestinationCard
              destination={item}
              onPress={() => handleDestinationPress(item)}
              layout="horizontal"
            />
          </View>
        )}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            <SectionHeader
              title="Trending Now"
              subtitle={`${filteredDestinations.length} destinations`}
            />

            {/* Horizontal featured */}
            <FlatList
              data={filteredDestinations.slice(0, 4)}
              renderItem={({ item }) => (
                <DestinationCard
                  destination={item}
                  onPress={() => handleDestinationPress(item)}
                />
              )}
              keyExtractor={(item) => `h-${item.id}`}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            />

            <SectionHeader title="All Destinations" />
          </>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text
              style={[
                Typography.bodyMedium,
                { color: colors.textTertiary, textAlign: "center" },
              ]}
            >
              No destinations found for "{searchQuery}"
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.md,
    paddingTop: 60,
    paddingBottom: Spacing.sm,
  },
  searchContainer: {
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
  },
  tagsContainer: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  listContent: {
    paddingBottom: Spacing.xxl,
  },
  horizontalList: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
  },
  cardContainer: {
    paddingHorizontal: Spacing.md,
  },
  empty: {
    padding: Spacing.xxl,
  },
});
