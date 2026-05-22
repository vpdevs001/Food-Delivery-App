import Button from "../../components/button";
import Field from "../../components/field";
import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { Colors } from "../../constants/colors";
export default function SignInPage({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const theme = Colors.light;
  const handleSignIn = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: "Main" }],
    });
  };
  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerContainer}>
          <Text
            style={[
              styles.mainTitle,
              { color: theme.textPrimary, fontFamily: "Poppins-Bold" },
            ]}
          >
            Welcome Back
          </Text>
          <Text
            style={[
              styles.subtitle,
              { color: theme.textSecondary, fontFamily: "Poppins-Regular" },
            ]}
          >
            Sign in to your account to continue
          </Text>
        </View>

        <View
          style={[
            styles.iconContainer,
            { backgroundColor: theme.primary + "15" },
          ]}
        >
          <MaterialIcons name="login" size={60} color={theme.primary} />
        </View>

        <View style={styles.formContainer}>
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
            placeholder="Enter your password..."
            value={password}
            onChangeText={setPassword}
            security={true}
            iconName="lock-closed-outline"
          />

          <Pressable style={styles.forgotContainer}>
            <Text
              style={[
                styles.forgotPassword,
                { color: theme.primary, fontFamily: "Poppins-SemiBold" },
              ]}
            >
              Forgot your password?
            </Text>
          </Pressable>

          <Button text="Sign In" onPress={handleSignIn} disabled={false} />
        </View>

        <View style={styles.dividerContainer}>
          <View
            style={[styles.divider, { backgroundColor: theme.inputBorder }]}
          />
          <Text
            style={[
              styles.dividerText,
              { color: theme.textSecondary, fontFamily: "Poppins-Regular" },
            ]}
          >
            Or continue with
          </Text>
          <View
            style={[styles.divider, { backgroundColor: theme.inputBorder }]}
          />
        </View>

        <View style={styles.socialContainer}>
          <Pressable
            style={[
              styles.socialButton,
              {
                borderColor: theme.inputBorder,
                backgroundColor: theme.cardBackground,
              },
            ]}
          >
            <MaterialIcons name="phone" size={28} color={theme.textPrimary} />
          </Pressable>
          <Pressable
            style={[
              styles.socialButton,
              {
                borderColor: theme.inputBorder,
                backgroundColor: theme.cardBackground,
              },
            ]}
          >
            <MaterialIcons
              name="language"
              size={28}
              color={theme.textPrimary}
            />
          </Pressable>
        </View>

        <View style={styles.footerContainer}>
          <Text
            style={[
              styles.footerText,
              { color: theme.textSecondary, fontFamily: "Poppins-Regular" },
            ]}
          >
            Don't have an account?{" "}
          </Text>
          <Pressable onPress={() => navigation.navigate("SignUp")}>
            <Text
              style={[
                styles.footerLink,
                { color: theme.primary, fontFamily: "Poppins-SemiBold" },
              ]}
            >
              Sign Up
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
    marginBottom: 32,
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
    marginBottom: 28,
  },
  forgotContainer: {
    alignItems: "flex-end",
    marginBottom: 20,
    marginTop: -8,
  },
  forgotPassword: {
    fontSize: 13,
    fontWeight: "600",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
    marginTop: 8,
  },
  divider: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: 12,
    fontSize: 12,
    fontWeight: "500",
  },
  socialContainer: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 24,
    justifyContent: "center",
  },
  socialButton: {
    width: 70,
    height: 70,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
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
