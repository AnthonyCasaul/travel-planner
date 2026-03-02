// ============================================================
// Onboarding Screen - Travel style, budget, destinations
// ============================================================

import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useTheme } from "../hooks/useTheme";
import { useUserStore } from "../store/userStore";
import { Button, Chip } from "../components/ui";
import { Spacing, Typography, BorderRadius } from "../theme";
import { TRAVEL_STYLES, BUDGET_TIERS } from "../utils/constants";
import { RootStackParamList, TravelStyle, BudgetTier } from "../types";

const { width } = Dimensions.get("window");

const POPULAR_DESTINATIONS = [
  "Tokyo",
  "Paris",
  "Bali",
  "New York",
  "Barcelona",
  "London",
  "Rome",
  "Dubai",
  "Sydney",
  "Cape Town",
  "Maldives",
  "Iceland",
];

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Onboarding">;
};

export const OnboardingScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, isDark } = useTheme();
  const {
    setTravelStyles,
    setBudgetRange,
    setFavoriteDestinations,
    setOnboarded,
  } = useUserStore();

  const [step, setStep] = useState(0);
  const [selectedStyles, setSelectedStyles] = useState<TravelStyle[]>([]);
  const [selectedBudget, setSelectedBudget] = useState<BudgetTier>("mid-range");
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>(
    [],
  );

  const toggleStyle = useCallback((style: TravelStyle) => {
    setSelectedStyles((prev) =>
      prev.includes(style) ? prev.filter((s) => s !== style) : [...prev, style],
    );
  }, []);

  const toggleDestination = useCallback((dest: string) => {
    setSelectedDestinations((prev) =>
      prev.includes(dest) ? prev.filter((d) => d !== dest) : [...prev, dest],
    );
  }, []);

  const handleComplete = useCallback(() => {
    setTravelStyles(selectedStyles);
    setBudgetRange(selectedBudget);
    setFavoriteDestinations(selectedDestinations);
    setOnboarded(true);
    navigation.replace("MainTabs");
  }, [
    selectedStyles,
    selectedBudget,
    selectedDestinations,
    navigation,
    setTravelStyles,
    setBudgetRange,
    setFavoriteDestinations,
    setOnboarded,
  ]);

  const handleNext = useCallback(() => {
    if (step < 2) setStep(step + 1);
    else handleComplete();
  }, [step, handleComplete]);

  const handleBack = useCallback(() => {
    if (step > 0) setStep(step - 1);
  }, [step]);

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.emoji}>✈️</Text>
            <Text
              style={[
                Typography.h1,
                { color: colors.text, textAlign: "center" },
              ]}
            >
              How do you like to travel?
            </Text>
            <Text
              style={[
                Typography.bodyMedium,
                {
                  color: colors.textSecondary,
                  textAlign: "center",
                  marginTop: Spacing.sm,
                },
              ]}
            >
              Select all that apply. We'll personalize your experience.
            </Text>
            <View style={styles.optionsGrid}>
              {TRAVEL_STYLES.map((style: (typeof TRAVEL_STYLES)[number]) => (
                <TouchableOpacity
                  key={style.id}
                  onPress={() => toggleStyle(style.id as TravelStyle)}
                  activeOpacity={0.7}
                  style={[
                    styles.styleCard,
                    {
                      backgroundColor: selectedStyles.includes(
                        style.id as TravelStyle,
                      )
                        ? `${colors.primary}15`
                        : colors.surface,
                      borderColor: selectedStyles.includes(
                        style.id as TravelStyle,
                      )
                        ? colors.primary
                        : colors.border,
                    },
                  ]}
                >
                  <Text style={styles.styleIcon}>{style.icon}</Text>
                  <Text style={[Typography.h4, { color: colors.text }]}>
                    {style.label}
                  </Text>
                  <Text
                    style={[
                      Typography.caption,
                      { color: colors.textTertiary, textAlign: "center" },
                    ]}
                  >
                    {style.description}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );
      case 1:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.emoji}>💰</Text>
            <Text
              style={[
                Typography.h1,
                { color: colors.text, textAlign: "center" },
              ]}
            >
              What's your budget style?
            </Text>
            <Text
              style={[
                Typography.bodyMedium,
                {
                  color: colors.textSecondary,
                  textAlign: "center",
                  marginTop: Spacing.sm,
                },
              ]}
            >
              This helps us tailor recommendations.
            </Text>
            <View style={styles.budgetOptions}>
              {BUDGET_TIERS.map((tier: (typeof BUDGET_TIERS)[number]) => (
                <TouchableOpacity
                  key={tier.id}
                  onPress={() => setSelectedBudget(tier.id as BudgetTier)}
                  activeOpacity={0.7}
                  style={[
                    styles.budgetCard,
                    {
                      backgroundColor:
                        selectedBudget === tier.id
                          ? `${colors.primary}15`
                          : colors.surface,
                      borderColor:
                        selectedBudget === tier.id
                          ? colors.primary
                          : colors.border,
                    },
                  ]}
                >
                  <Text style={styles.budgetIcon}>{tier.icon}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={[Typography.h4, { color: colors.text }]}>
                      {tier.label}
                    </Text>
                    <Text
                      style={[
                        Typography.bodySm,
                        { color: colors.textTertiary },
                      ]}
                    >
                      {tier.description}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.radio,
                      {
                        borderColor:
                          selectedBudget === tier.id
                            ? colors.primary
                            : colors.border,
                        backgroundColor:
                          selectedBudget === tier.id
                            ? colors.primary
                            : "transparent",
                      },
                    ]}
                  >
                    {selectedBudget === tier.id && (
                      <View style={styles.radioDot} />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );
      case 2:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.emoji}>🌍</Text>
            <Text
              style={[
                Typography.h1,
                { color: colors.text, textAlign: "center" },
              ]}
            >
              Dream destinations?
            </Text>
            <Text
              style={[
                Typography.bodyMedium,
                {
                  color: colors.textSecondary,
                  textAlign: "center",
                  marginTop: Spacing.sm,
                },
              ]}
            >
              Pick a few places you'd love to visit.
            </Text>
            <View style={styles.chipWrap}>
              {POPULAR_DESTINATIONS.map((dest) => (
                <Chip
                  key={dest}
                  label={dest}
                  selected={selectedDestinations.includes(dest)}
                  onPress={() => toggleDestination(dest)}
                  variant="outline"
                />
              ))}
            </View>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      {/* Progress indicator */}
      <View style={styles.progressContainer}>
        {[0, 1, 2].map((i) => (
          <View
            key={i}
            style={[
              styles.progressDot,
              {
                backgroundColor: i <= step ? colors.primary : colors.border,
                width: i === step ? 24 : 8,
              },
            ]}
          />
        ))}
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {renderStep()}
      </ScrollView>

      {/* Navigation */}
      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        {step > 0 ? (
          <Button
            title="Back"
            onPress={handleBack}
            variant="ghost"
            style={{ flex: 1 }}
          />
        ) : (
          <TouchableOpacity
            onPress={handleComplete}
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <Text style={[Typography.buttonSm, { color: colors.textTertiary }]}>
              Skip
            </Text>
          </TouchableOpacity>
        )}
        <Button
          title={step === 2 ? "Let's Go! 🚀" : "Continue"}
          onPress={handleNext}
          style={{ flex: 2, marginLeft: Spacing.sm }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  progressContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 60,
    paddingBottom: Spacing.md,
    gap: Spacing.sm,
  },
  progressDot: {
    height: 8,
    borderRadius: 4,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.lg,
  },
  stepContainer: {
    alignItems: "center",
    paddingTop: Spacing.xl,
  },
  emoji: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  optionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: Spacing.sm + 4,
    marginTop: Spacing.xl,
  },
  styleCard: {
    width: (width - 80) / 2,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
    alignItems: "center",
  },
  styleIcon: {
    fontSize: 32,
    marginBottom: Spacing.sm,
  },
  budgetOptions: {
    width: "100%",
    marginTop: Spacing.xl,
    gap: Spacing.sm + 4,
  },
  budgetCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
  },
  budgetIcon: {
    fontSize: 28,
    marginRight: Spacing.md,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#FFF",
  },
  chipWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: Spacing.xl,
  },
  footer: {
    flexDirection: "row",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    paddingBottom: Spacing.xl,
    borderTopWidth: 1,
  },
});
