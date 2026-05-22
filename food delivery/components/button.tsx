import { StyleSheet, Text, Pressable } from "react-native";
import { Colors } from "../constants/colors";

interface ButtonProps {
  text: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary";
  loading?: boolean;
}

const Button = ({
  text,
  onPress,
  disabled = false,
  variant = "primary",
  loading = false,
}: ButtonProps) => {
  const theme = Colors.light;

  const isPrimary = variant === "primary";
  const buttonStyle = [
    styles.button,
    isPrimary
      ? { backgroundColor: theme.primary }
      : {
          backgroundColor: "transparent",
          borderWidth: 2,
          borderColor: theme.primary,
        },
    disabled && styles.disabled,
  ];

  const textStyle = [
    styles.buttonText,
    {
      color: isPrimary ? "#FFF" : theme.primary,
      fontFamily: "Poppins-SemiBold",
    },
  ];

  return (
    <Pressable
      style={({ pressed }) => [
        buttonStyle,
        pressed && !disabled && { opacity: 0.8 },
      ]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      <Text style={textStyle}>{loading ? "Loading..." : text}</Text>
    </Pressable>
  );
};

export default Button;

const styles = StyleSheet.create({
  button: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  disabled: {
    opacity: 0.5,
  },
});
