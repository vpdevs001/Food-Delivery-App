import Button from "../../components/button";
import Field from "../../components/field";
import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { Colors } from "../../constants/colors";

export default function SignUpPage({ navigation }: any) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);

  const theme = Colors.light;

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerContainer}>
          <Text
            style={[
              styles.mainTitle,
              { color: theme.textPrimary, fontFamily: "Poppins-Bold" },
            ]}
          >
            Create Account
          </Text>
          <Text
            style={[
              styles.subtitle,
              { color: theme.textSecondary, fontFamily: "Poppins-Regular" },
            ]}
          >
            Join us and enjoy delicious food delivery
          </Text>
        </View>

        {/* Icon Circle */}
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: theme.primary + "15" },
          ]}
        >
          <MaterialIcons
            name="person-add"
            size={60}
            color={theme.primary}
          />
        </View>

        {/* Form Container */}
        <View style={styles.formContainer}>
          <Field
            label={"Full Name"}
            placeholder="John Doe"
            value={fullName}
            onChangeText={setFullName}
            security={false}
            iconName="person-outline"
          />

          <Field
            label={"Email Address"}
            placeholder="your@email.com"
            value={email}
            onChangeText={setEmail}
            security={false}
            iconName="mail-outline"
          />

          <Field
            label={"Password"}
            placeholder="Create a strong password..."
            value={password}
            onChangeText={setPassword}
            security={true}
            iconName="lock-closed-outline"
          />

          <Field
            label={"Confirm Password"}
            placeholder="Re-enter your password..."
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            security={true}
            iconName="lock-closed-outline"
          />

          {/* Terms and Conditions */}
          <View style={styles.termsContainer}>
            <Pressable
              style={styles.checkbox}
              onPress={() => setAgreeTerms(!agreeTerms)}
            >
              <View
                style={[
                  styles.checkboxBox,
                  {
                    backgroundColor: agreeTerms ? theme.primary : "transparent",
                    borderColor: agreeTerms ? theme.primary : theme.inputBorder,
                  },
                ]}
              >
                {agreeTerms && (
                  <MaterialIcons name="check" size={16} color="#FFF" />
                )}
              </View>
              <Text
                style={[
                  styles.termsText,
                  { color: theme.textSecondary, fontFamily: "Poppins-Regular" },
                ]}
              >
                I agree to{" "}
                <Text
                  style={[
                    styles.termsLink,
                    { color: theme.primary, fontFamily: "Poppins-SemiBold" },
                  ]}
                >
                  Terms & Conditions
                </Text>
              </Text>
            </Pressable>
          </View>

          {/* Sign Up Button */}
          <Button text="Create Account" onPress={() => {}} disabled={false} />
        </View>

        {/* Footer */}
        <View style={styles.footerContainer}>
          <Text
            style={[
              styles.footerText,
              { color: theme.textSecondary, fontFamily: "Poppins-Regular" },
            ]}
          >
            Already have an account?{" "}
          </Text>
          <Pressable onPress={() => navigation.goBack()}>
            <Text
              style={[
                styles.footerLink,
                { color: theme.primary, fontFamily: "Poppins-SemiBold" },
              ]}
            >
              Sign In
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  headerContainer: {
    marginBottom: 28,
    marginTop: 10,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 8,
    lineHeight: 40,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 21,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 32,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  formContainer: {
    width: "100%",
    marginBottom: 20,
  },
  termsContainer: {
    marginBottom: 20,
    marginTop: 8,
  },
  checkbox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  checkboxBox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    justifyContent: "center",
    alignItems: "center",
  },
  termsText: {
    fontSize: 12,
    flex: 1,
    lineHeight: 18,
  },
  termsLink: {
    fontSize: 12,
    fontWeight: "600",
  },
  footerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 16,
  },
  footerText: {
    fontSize: 14,
  },
  footerLink: {
    fontSize: 14,
    fontWeight: "600",
  },
});
