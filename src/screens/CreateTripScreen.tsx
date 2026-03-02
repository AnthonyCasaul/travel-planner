// ============================================================
// Create Trip Screen - Destination picker, date picker, budget, type
// ============================================================

import React, { useState, useCallback, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  StatusBar,
  FlatList,
  Modal,
  Platform,
} from "react-native";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useTheme } from "../hooks/useTheme";
import { useTripStore, TripState } from "../store/tripStore";
import { useAI } from "../hooks/useAI";
import { Button, Input, Chip, Card } from "../components/ui";
import { Spacing, Typography, BorderRadius } from "../theme";
import { TRAVEL_STYLES, BUDGET_TIERS, DESTINATIONS } from "../utils/constants";
import {
  RootStackParamList,
  TravelStyle,
  BudgetTier,
  TripType,
} from "../types";

type DestinationEntry = (typeof DESTINATIONS)[number];

const TRIP_TYPES: { id: TripType; label: string; icon: string }[] = [
  { id: "solo", label: "Solo", icon: "🧳" },
  { id: "couple", label: "Couple", icon: "💑" },
  { id: "family", label: "Family", icon: "👨‍👩‍👧‍👦" },
  { id: "group", label: "Group", icon: "👥" },
  { id: "business", label: "Business", icon: "💼" },
];

const DESTINATION_IMAGES: Record<string, string> = {
  tokyo: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
  paris: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
  bali: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
  london: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800",
  rome: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800",
  barcelona:
    "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800",
  "new york":
    "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800",
  dubai: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
  bangkok: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800",
  singapore:
    "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800",
  sydney: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800",
  default: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800",
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "CreateTrip">;
};

// ---- Destination Search Modal ----
const DestinationModal: React.FC<{
  visible: boolean;
  onClose: () => void;
  onSelect: (d: DestinationEntry) => void;
}> = ({ visible, onClose, onSelect }) => {
  const { colors } = useTheme();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return DESTINATIONS as unknown as DestinationEntry[];
    const q = query.toLowerCase();
    return (DESTINATIONS as unknown as DestinationEntry[]).filter(
      (d) =>
        d.city.toLowerCase().includes(q) || d.country.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View
        style={[modalStyles.container, { backgroundColor: colors.background }]}
      >
        <View style={modalStyles.header}>
          <Text style={[Typography.h3, { color: colors.text }]}>
            Select Destination
          </Text>
          <TouchableOpacity
            onPress={onClose}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="close" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        <View
          style={[
            modalStyles.searchBox,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Ionicons name="search" size={20} color={colors.textTertiary} />
          <Input
            placeholder="Search city or country..."
            value={query}
            onChangeText={setQuery}
            containerStyle={{ flex: 1, marginBottom: 0 }}
            autoFocus
          />
        </View>

        <FlatList
          data={filtered}
          keyExtractor={(item) => `${item.city}-${item.country}`}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: 40 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => {
                onSelect(item);
                setQuery("");
                onClose();
              }}
              style={[
                modalStyles.item,
                { borderBottomColor: colors.borderLight },
              ]}
              activeOpacity={0.6}
            >
              <Ionicons name="location" size={20} color={colors.primary} />
              <View style={{ marginLeft: Spacing.sm, flex: 1 }}>
                <Text style={[Typography.bodyMedium, { color: colors.text }]}>
                  {item.city}
                </Text>
                <Text
                  style={[Typography.caption, { color: colors.textTertiary }]}
                >
                  {item.country}
                </Text>
              </View>
              <Text
                style={[Typography.caption, { color: colors.textTertiary }]}
              >
                {item.code}
              </Text>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View style={modalStyles.empty}>
              <Ionicons
                name="search-outline"
                size={40}
                color={colors.textTertiary}
              />
              <Text
                style={[
                  Typography.bodyMedium,
                  { color: colors.textTertiary, marginTop: Spacing.sm },
                ]}
              >
                No destinations found
              </Text>
              <Text
                style={[Typography.caption, { color: colors.textTertiary }]}
              >
                Try a different search
              </Text>
            </View>
          }
        />
      </View>
    </Modal>
  );
};

// ---- Main Screen ----

export const CreateTripScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, isDark } = useTheme();
  const addTrip = useTripStore((state: TripState) => state.addTrip);
  const { fetchItinerary, fetchBudget, fetchOutfits, isLoadingItinerary } =
    useAI();

  const [destination, setDestination] = useState("");
  const [country, setCountry] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [showDestinationModal, setShowDestinationModal] = useState(false);

  // Date picker state
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(
    new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
  );
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  const [budgetTier, setBudgetTier] = useState<BudgetTier>("mid-range");
  const [tripType, setTripType] = useState<TripType>("solo");
  const [selectedStyles, setSelectedStyles] = useState<TravelStyle[]>([]);

  const formatDisplayDate = (date: Date): string => {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatISODate = (date: Date): string => {
    return date.toISOString().split("T")[0];
  };

  const tripDays = useMemo(() => {
    const diffMs = endDate.getTime() - startDate.getTime();
    return Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24)) + 1);
  }, [startDate, endDate]);

  const handleSelectDestination = useCallback((d: DestinationEntry) => {
    setDestination(d.city);
    setCountry(d.country);
    setCountryCode(d.code);
  }, []);

  const onStartDateChange = useCallback(
    (_event: DateTimePickerEvent, selectedDate?: Date) => {
      setShowStartPicker(Platform.OS === "ios");
      if (selectedDate) {
        setStartDate(selectedDate);
        if (selectedDate >= endDate) {
          const newEnd = new Date(selectedDate);
          newEnd.setDate(newEnd.getDate() + 3);
          setEndDate(newEnd);
        }
      }
    },
    [endDate],
  );

  const onEndDateChange = useCallback(
    (_event: DateTimePickerEvent, selectedDate?: Date) => {
      setShowEndPicker(Platform.OS === "ios");
      if (selectedDate) {
        setEndDate(selectedDate);
      }
    },
    [],
  );

  const toggleStyle = useCallback((style: TravelStyle) => {
    setSelectedStyles((prev) =>
      prev.includes(style) ? prev.filter((s) => s !== style) : [...prev, style],
    );
  }, []);

  const validateForm = (): boolean => {
    if (!destination.trim()) {
      Alert.alert("Missing Info", "Please select a destination city");
      return false;
    }
    if (endDate <= startDate) {
      Alert.alert("Invalid Dates", "End date must be after start date");
      return false;
    }
    return true;
  };

  const handleCreate = useCallback(async () => {
    if (!validateForm()) return;

    const imageKey = destination.toLowerCase().trim();
    const imageUrl = DESTINATION_IMAGES[imageKey] || DESTINATION_IMAGES.default;

    const startStr = formatISODate(startDate);
    const endStr = formatISODate(endDate);

    const tripId = addTrip({
      destination: destination.trim(),
      country: country.trim() || destination.trim(),
      countryCode,
      imageUrl,
      startDate: startStr,
      endDate: endStr,
      budgetTier,
      tripType,
      travelStyles: selectedStyles,
      itinerary: [],
      budgetBreakdown: undefined,
      outfitSuggestions: undefined,
    });

    const [itinerary, budget, outfits] = await Promise.all([
      fetchItinerary(
        destination,
        startStr,
        endStr,
        budgetTier,
        tripType,
        selectedStyles,
      ),
      fetchBudget(destination, startStr, endStr, budgetTier, tripType),
      fetchOutfits(destination, tripType, selectedStyles),
    ]);

    const updateTrip = useTripStore.getState().updateTrip;
    if (itinerary) updateTrip(tripId, { itinerary });
    if (budget) updateTrip(tripId, { budgetBreakdown: budget });
    if (outfits) updateTrip(tripId, { outfitSuggestions: outfits });

    navigation.replace("TripDetails", { tripId });
  }, [
    destination,
    country,
    countryCode,
    startDate,
    endDate,
    budgetTier,
    tripType,
    selectedStyles,
    addTrip,
    fetchItinerary,
    fetchBudget,
    fetchOutfits,
    navigation,
  ]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[Typography.h2, { color: colors.text }]}>Create Trip</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.form}
      >
        {/* Destination Picker */}
        <Text
          style={[
            Typography.label,
            { color: colors.textSecondary, marginBottom: Spacing.xs },
          ]}
        >
          Destination
        </Text>
        <TouchableOpacity
          onPress={() => setShowDestinationModal(true)}
          activeOpacity={0.7}
          style={[
            styles.pickerBtn,
            {
              backgroundColor: colors.surface,
              borderColor: destination ? colors.primary : colors.border,
            },
          ]}
        >
          <Ionicons
            name="location"
            size={20}
            color={destination ? colors.primary : colors.textTertiary}
          />
          {destination ? (
            <View style={{ marginLeft: Spacing.sm, flex: 1 }}>
              <Text style={[Typography.bodyMedium, { color: colors.text }]}>
                {destination}
              </Text>
              <Text
                style={[Typography.caption, { color: colors.textTertiary }]}
              >
                {country} {countryCode ? `(${countryCode})` : ""}
              </Text>
            </View>
          ) : (
            <Text
              style={[
                Typography.bodyMedium,
                { color: colors.textTertiary, marginLeft: Spacing.sm, flex: 1 },
              ]}
            >
              Select a city...
            </Text>
          )}
          <Ionicons name="chevron-down" size={20} color={colors.textTertiary} />
        </TouchableOpacity>

        {/* Date Pickers */}
        <Text
          style={[
            Typography.label,
            {
              color: colors.textSecondary,
              marginBottom: Spacing.xs,
              marginTop: Spacing.md,
            },
          ]}
        >
          Travel Dates
        </Text>
        <View style={styles.dateRow}>
          <TouchableOpacity
            onPress={() => setShowStartPicker(true)}
            activeOpacity={0.7}
            style={[
              styles.dateBtn,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                flex: 1,
                marginRight: Spacing.sm,
              },
            ]}
          >
            <Ionicons
              name="calendar-outline"
              size={18}
              color={colors.primary}
            />
            <View style={{ marginLeft: Spacing.xs }}>
              <Text
                style={[Typography.caption, { color: colors.textTertiary }]}
              >
                From
              </Text>
              <Text
                style={[
                  Typography.bodySm,
                  { color: colors.text, fontWeight: "600" },
                ]}
              >
                {formatDisplayDate(startDate)}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setShowEndPicker(true)}
            activeOpacity={0.7}
            style={[
              styles.dateBtn,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                flex: 1,
              },
            ]}
          >
            <Ionicons
              name="calendar-outline"
              size={18}
              color={colors.primary}
            />
            <View style={{ marginLeft: Spacing.xs }}>
              <Text
                style={[Typography.caption, { color: colors.textTertiary }]}
              >
                To
              </Text>
              <Text
                style={[
                  Typography.bodySm,
                  { color: colors.text, fontWeight: "600" },
                ]}
              >
                {formatDisplayDate(endDate)}
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Trip Duration Badge */}
        <View
          style={[
            styles.durationBadge,
            { backgroundColor: `${colors.primary}12` },
          ]}
        >
          <Ionicons name="time-outline" size={16} color={colors.primary} />
          <Text
            style={[
              Typography.bodySm,
              { color: colors.primary, marginLeft: 4, fontWeight: "600" },
            ]}
          >
            {tripDays} {tripDays === 1 ? "day" : "days"}
          </Text>
        </View>

        {/* Date Picker Modals */}
        {showStartPicker && (
          <DateTimePicker
            value={startDate}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            minimumDate={new Date()}
            onChange={onStartDateChange}
          />
        )}
        {showEndPicker && (
          <DateTimePicker
            value={endDate}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            minimumDate={new Date(startDate.getTime() + 86400000)}
            onChange={onEndDateChange}
          />
        )}

        {/* Trip Type */}
        <Text
          style={[
            Typography.label,
            {
              color: colors.textSecondary,
              marginBottom: Spacing.sm,
              marginTop: Spacing.md,
            },
          ]}
        >
          Trip Type
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.typeScroll}
        >
          {TRIP_TYPES.map((type) => (
            <TouchableOpacity
              key={type.id}
              onPress={() => setTripType(type.id)}
              activeOpacity={0.7}
              style={[
                styles.typeCard,
                {
                  backgroundColor:
                    tripType === type.id
                      ? `${colors.primary}15`
                      : colors.surface,
                  borderColor:
                    tripType === type.id ? colors.primary : colors.border,
                },
              ]}
            >
              <Text style={styles.typeIcon}>{type.icon}</Text>
              <Text
                style={[
                  Typography.caption,
                  {
                    color:
                      tripType === type.id
                        ? colors.primary
                        : colors.textSecondary,
                    fontWeight: tripType === type.id ? "600" : "400",
                  },
                ]}
              >
                {type.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Budget Tier */}
        <Text
          style={[
            Typography.label,
            {
              color: colors.textSecondary,
              marginBottom: Spacing.sm,
              marginTop: Spacing.md,
            },
          ]}
        >
          Budget Range
        </Text>
        <View style={styles.budgetRow}>
          {BUDGET_TIERS.map((tier: (typeof BUDGET_TIERS)[number]) => (
            <TouchableOpacity
              key={tier.id}
              onPress={() => setBudgetTier(tier.id as BudgetTier)}
              activeOpacity={0.7}
              style={[
                styles.budgetPill,
                {
                  backgroundColor:
                    budgetTier === tier.id ? colors.primary : colors.surface,
                  borderColor:
                    budgetTier === tier.id ? colors.primary : colors.border,
                },
              ]}
            >
              <Text style={styles.budgetPillIcon}>{tier.icon}</Text>
              <Text
                style={[
                  Typography.bodySm,
                  {
                    color: budgetTier === tier.id ? "#FFF" : colors.text,
                    fontWeight: "600",
                  },
                ]}
              >
                {tier.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Travel Styles */}
        <Text
          style={[
            Typography.label,
            {
              color: colors.textSecondary,
              marginBottom: Spacing.sm,
              marginTop: Spacing.md,
            },
          ]}
        >
          Travel Styles
        </Text>
        <View style={styles.chipWrap}>
          {TRAVEL_STYLES.map((style: (typeof TRAVEL_STYLES)[number]) => (
            <Chip
              key={style.id}
              label={`${style.icon} ${style.label}`}
              selected={selectedStyles.includes(style.id as TravelStyle)}
              onPress={() => toggleStyle(style.id as TravelStyle)}
            />
          ))}
        </View>

        {/* AI badge */}
        <Card style={styles.aiNote} elevation="sm">
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Ionicons name="sparkles" size={18} color={colors.secondary} />
            <Text
              style={[
                Typography.bodySm,
                {
                  color: colors.textSecondary,
                  marginLeft: Spacing.sm,
                  flex: 1,
                },
              ]}
            >
              AI will generate itinerary, outfits & comprehensive budget
              breakdown (flights, hotels, food, transport, souvenirs & more).
            </Text>
          </View>
        </Card>

        {/* Create Button */}
        <Button
          title={
            isLoadingItinerary
              ? "Creating your trip..."
              : "✨ Create Trip with AI"
          }
          onPress={handleCreate}
          loading={isLoadingItinerary}
          fullWidth
          size="lg"
          style={styles.createBtn}
        />

        <View style={{ height: Spacing.xxl }} />
      </ScrollView>

      {/* Destination Search Modal */}
      <DestinationModal
        visible={showDestinationModal}
        onClose={() => setShowDestinationModal(false)}
        onSelect={handleSelectDestination}
      />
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
    paddingBottom: Spacing.md,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  form: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
  },
  pickerBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    marginBottom: Spacing.xs,
  },
  dateRow: {
    flexDirection: "row",
  },
  dateBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: Spacing.sm + 4,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
  },
  durationBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: Spacing.xs + 2,
    borderRadius: BorderRadius.round,
    marginTop: Spacing.sm,
  },
  typeScroll: {
    marginBottom: Spacing.sm,
  },
  typeCard: {
    paddingVertical: Spacing.sm + 4,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    alignItems: "center",
    marginRight: Spacing.sm,
    minWidth: 72,
  },
  typeIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  budgetRow: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  budgetPill: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.sm + 4,
    borderRadius: BorderRadius.round,
    borderWidth: 1.5,
    gap: 4,
  },
  budgetPillIcon: {
    fontSize: 16,
  },
  chipWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  aiNote: {
    marginTop: Spacing.md,
  },
  createBtn: {
    marginTop: Spacing.lg,
  },
});

const modalStyles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? 56 : 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: Spacing.md,
    paddingLeft: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.sm,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.sm + 4,
    paddingHorizontal: Spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  empty: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: Spacing.xxxl,
  },
});
