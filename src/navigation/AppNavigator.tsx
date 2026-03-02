// ============================================================
// App Navigation - Tab Navigator + Stack Navigator
// ============================================================

import React from "react";
import { Platform } from "react-native";
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../hooks/useTheme";
import { useUserStore } from "../store/userStore";
import { Typography, Spacing } from "../theme";
import { RootStackParamList, MainTabParamList } from "../types";

// Screens
import {
  OnboardingScreen,
  HomeScreen,
  ExploreScreen,
  CreateTripScreen,
  TripDetailsScreen,
  AIChatScreen,
  ProfileScreen,
  ExpenseTrackerScreen,
} from "../screens";

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

// ---- Bottom Tab Navigator ----
const MainTabs: React.FC = () => {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopColor: colors.tabBarBorder,
          borderTopWidth: 1,
          height: Platform.OS === "ios" ? 88 : 64,
          paddingTop: Spacing.sm,
          paddingBottom: Platform.OS === "ios" ? 28 : Spacing.sm,
        },
        tabBarActiveTintColor: colors.tabBarActive,
        tabBarInactiveTintColor: colors.tabBarInactive,
        tabBarLabelStyle: {
          ...Typography.tabBar,
          marginTop: 2,
        },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          switch (route.name) {
            case "Home":
              iconName = focused ? "home" : "home-outline";
              break;
            case "Explore":
              iconName = focused ? "compass" : "compass-outline";
              break;
            case "Chat":
              iconName = focused
                ? "chatbubble-ellipses"
                : "chatbubble-ellipses-outline";
              break;
            case "Profile":
              iconName = focused ? "person" : "person-outline";
              break;
            default:
              iconName = "help-outline";
          }

          return <Ionicons name={iconName} size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen
        name="Chat"
        component={AIChatScreen}
        options={{ tabBarLabel: "AI Chat" }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

// ---- Root Stack Navigator ----
export const AppNavigator: React.FC = () => {
  const { colors, isDark } = useTheme();
  const isOnboarded = useUserStore((state) => state.isOnboarded);

  const navTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.text,
      border: colors.border,
      notification: colors.error,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
        initialRouteName={isOnboarded ? "MainTabs" : "Onboarding"}
      >
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen
          name="CreateTrip"
          component={CreateTripScreen}
          options={{ animation: "slide_from_bottom" }}
        />
        <Stack.Screen name="TripDetails" component={TripDetailsScreen} />
        <Stack.Screen
          name="AIChat"
          component={AIChatScreen}
          options={{ animation: "slide_from_bottom" }}
        />
        <Stack.Screen name="ExpenseTracker" component={ExpenseTrackerScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
