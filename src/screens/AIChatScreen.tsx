// ============================================================
// AI Chat Screen - Conversational travel assistant
// ============================================================

import React, { useState, useRef, useCallback, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { CompositeNavigationProp } from "@react-navigation/native";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { useTheme } from "../hooks/useTheme";
import { useChatStore, ChatState } from "../store/chatStore";
import { useAI } from "../hooks/useAI";
import { ChatBubble } from "../components/features/ChatBubble";
import { Chip } from "../components/ui";
import { Spacing, Typography, BorderRadius, Shadows } from "../theme";
import { QUICK_SUGGESTIONS } from "../utils/constants";
import { RootStackParamList, MainTabParamList, ChatMessage } from "../types";

type Props = {
  navigation: CompositeNavigationProp<
    BottomTabNavigationProp<MainTabParamList, "Chat">,
    NativeStackNavigationProp<RootStackParamList>
  >;
};

export const AIChatScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, isDark } = useTheme();
  const { messages, isTyping } = useChatStore();
  const clearMessages = useChatStore((state: ChatState) => state.clearMessages);
  const { sendChatMessage, isLoadingChat } = useAI();
  const [inputText, setInputText] = useState("");
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages.length]);

  const handleSend = useCallback(async () => {
    const trimmed = inputText.trim();
    if (!trimmed || isLoadingChat) return;
    setInputText("");
    await sendChatMessage(trimmed);
  }, [inputText, isLoadingChat, sendChatMessage]);

  const handleSuggestion = useCallback(
    async (suggestion: string) => {
      if (isLoadingChat) return;
      setInputText("");
      await sendChatMessage(suggestion);
    },
    [isLoadingChat, sendChatMessage],
  );

  const lastMessage = messages[messages.length - 1];
  const suggestionsToShow =
    lastMessage?.suggestions || (messages.length <= 1 ? QUICK_SUGGESTIONS : []);

  const renderMessage = useCallback(
    ({ item }: { item: ChatMessage }) => <ChatBubble message={item} />,
    [],
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <View style={styles.headerLeft}>
          <View style={[styles.aiAvatar, { backgroundColor: colors.primary }]}>
            <Ionicons name="sparkles" size={18} color="#FFF" />
          </View>
          <View>
            <Text style={[Typography.h4, { color: colors.text }]}>
              AI Travel Assistant
            </Text>
            <Text style={[Typography.caption, { color: colors.success }]}>
              {isTyping ? "Typing..." : "Online"}
            </Text>
          </View>
        </View>
        <TouchableOpacity onPress={clearMessages} style={styles.clearBtn}>
          <Ionicons
            name="refresh-outline"
            size={22}
            color={colors.textTertiary}
          />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.chatArea}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={90}
      >
        {/* Messages */}
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messageList}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={
            isTyping ? (
              <View style={styles.typingIndicator}>
                <View
                  style={[
                    styles.aiAvatarSmall,
                    { backgroundColor: colors.primary },
                  ]}
                >
                  <Text
                    style={{ color: "#FFF", fontSize: 10, fontWeight: "700" }}
                  >
                    AI
                  </Text>
                </View>
                <View
                  style={[
                    styles.typingBubble,
                    {
                      backgroundColor: colors.surface,
                      borderColor: colors.borderLight,
                    },
                  ]}
                >
                  <ActivityIndicator size="small" color={colors.primary} />
                  <Text
                    style={[
                      Typography.bodySm,
                      { color: colors.textTertiary, marginLeft: 8 },
                    ]}
                  >
                    Thinking...
                  </Text>
                </View>
              </View>
            ) : null
          }
        />

        {/* Suggestion chips */}
        {suggestionsToShow.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.suggestionsContainer}
          >
            {suggestionsToShow.map((suggestion: string) => (
              <Chip
                key={suggestion}
                label={suggestion}
                onPress={() => handleSuggestion(suggestion)}
                variant="outline"
              />
            ))}
          </ScrollView>
        )}

        {/* Input */}
        <View
          style={[
            styles.inputBar,
            { backgroundColor: colors.surface, borderTopColor: colors.border },
          ]}
        >
          <TextInput
            style={[
              styles.input,
              Typography.body,
              {
                color: colors.text,
                backgroundColor: colors.background,
                borderColor: colors.border,
              },
            ]}
            placeholder="Ask me anything about travel..."
            placeholderTextColor={colors.textTertiary}
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={1000}
            onSubmitEditing={handleSend}
            blurOnSubmit={false}
          />
          <TouchableOpacity
            onPress={handleSend}
            disabled={!inputText.trim() || isLoadingChat}
            style={[
              styles.sendBtn,
              {
                backgroundColor: inputText.trim()
                  ? colors.primary
                  : colors.border,
              },
            ]}
          >
            <Ionicons
              name="send"
              size={18}
              color={inputText.trim() ? "#FFF" : colors.textTertiary}
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  aiAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.sm + 4,
  },
  clearBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  chatArea: {
    flex: 1,
  },
  messageList: {
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  typingIndicator: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
  },
  aiAvatarSmall: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.sm,
  },
  typingBubble: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
  },
  suggestionsContainer: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  inputBar: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
    paddingBottom: Spacing.lg,
    borderTopWidth: 1,
  },
  input: {
    flex: 1,
    maxHeight: 100,
    borderWidth: 1,
    borderRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    marginRight: Spacing.sm,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
});
