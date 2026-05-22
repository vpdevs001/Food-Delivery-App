import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { Colors } from "../constants/colors";

interface FieldProps {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  security: boolean;
  iconName: keyof typeof Ionicons.glyphMap;
  label: string;
}

const Field = ({
  placeholder,
  value,
  onChangeText,
  security,
  iconName,
  label,
}: FieldProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const theme = Colors.light;

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.label,
          { color: theme.textPrimary, fontFamily: "Poppins-Medium" },
        ]}
      >
        {label}
      </Text>
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: theme.inputBackground,
            borderColor: isFocused
              ? theme.inputBorderFocused
              : theme.inputBorder,
          },
        ]}
      >
        <Ionicons
          name={iconName}
          size={20}
          color={isFocused ? theme.primary : theme.inputIcon}
        />
        <TextInput
          secureTextEntry={security}
          style={[
            styles.input,
            { color: theme.inputText, fontFamily: "Poppins-Regular" },
          ]}
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          placeholderTextColor={theme.inputIcon}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        {security && (
          <Ionicons name="eye-off-outline" size={20} color={theme.inputIcon} />
        )}
      </View>
    </View>
  );
};

export default Field;

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    gap: 12,
    marginTop: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },

  input: {
    flex: 1,
    fontSize: 14,
  },

  label: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 4,
  },
});
