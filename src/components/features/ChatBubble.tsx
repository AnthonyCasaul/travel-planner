// ============================================================
// ChatBubble Component - Chat message display
// ============================================================

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { ChatMessage } from "../../types";
import { useTheme } from "../../hooks/useTheme";
import { BorderRadius, Spacing, Typography } from "../../theme";

interface ChatBubbleProps {
  message: ChatMessage;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
  const { colors } = useTheme();
  const isUser = message.role === "user";

  return (
    <View
      style={[
        styles.container,
        isUser ? styles.userContainer : styles.assistantContainer,
      ]}
    >
      {!isUser && (
        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
          <Text style={styles.avatarText}>AI</Text>
        </View>
      )}
      <View
        style={[
          styles.bubble,
          isUser
            ? { backgroundColor: colors.primary, borderBottomRightRadius: 4 }
            : {
                backgroundColor: colors.surface,
                borderBottomLeftRadius: 4,
                borderWidth: 1,
                borderColor: colors.borderLight,
              },
        ]}
      >
        <Text
          style={[
            Typography.bodyMedium,
            { color: isUser ? "#FFFFFF" : colors.text },
          ]}
        >
          {message.content}
        </Text>
        <Text
          style={[
            Typography.caption,
            {
              color: isUser ? "rgba(255,255,255,0.6)" : colors.textTertiary,
              marginTop: Spacing.xs,
              textAlign: "right",
            },
          ]}
        >
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginBottom: Spacing.sm + 4,
    paddingHorizontal: Spacing.md,
  },
  userContainer: {
    justifyContent: "flex-end",
  },
  assistantContainer: {
    justifyContent: "flex-start",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.sm,
    marginTop: 4,
  },
  avatarText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "700",
  },
  bubble: {
    maxWidth: "75%",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    borderRadius: BorderRadius.lg,
  },
});
