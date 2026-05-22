import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { Colors } from "../constants/colors";

const GetStartedPage = ({ navigation }: any) => {
  const theme = Colors.light;

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      {/* Hero Image Section */}
      <View style={styles.imageContainer}>
        <View
          style={[
            styles.imagePlaceholder,
            { backgroundColor: theme.iconContainer },
          ]}
        >
          <MaterialIcons name="fastfood" size={120} color={theme.primary} />
        </View>
      </View>

      {/* Build three small cards such that they can fit in a single line inside a mobile screen, all have a big text and small descriptiont test, first one contains rating by customers 5/5 your own creative description for it and second one is downlaods 100 m+, 3rd one is order placed 1 billion+ */}
      <View style={styles.cardsContainer}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>5/5</Text>
          <Text style={styles.cardDescription}>Rating by customers</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>100M+</Text>
          <Text style={styles.cardDescription}>Downloads</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>1B+</Text>
          <Text style={styles.cardDescription}>Order placed</Text>
        </View>
      </View>

      {/* Content Section */}
      <View style={styles.contentContainer}>
        <Text
          style={[
            styles.mainHeading,
            { color: theme.textPrimary, fontFamily: "Poppins-Bold" },
          ]}
        >
          Fast Food Delivery
        </Text>

        <Text
          style={[
            styles.subheading,
            { color: theme.textSecondary, fontFamily: "Poppins-Regular" },
          ]}
        >
          Order your food in a few clicks and get them delivered in a few
          minutes
        </Text>

        {/* Features Section */}
        <View style={styles.featuresContainer}>
          <View style={styles.featureItem}>
            <View
              style={[
                styles.featureIcon,
                { backgroundColor: theme.primary + "20" },
              ]}
            >
              <MaterialIcons name="flash-on" size={24} color={theme.primary} />
            </View>
            <Text
              style={[
                styles.featureText,
                { color: theme.textPrimary, fontFamily: "Poppins-Medium" },
              ]}
            >
              Fast Delivery
            </Text>
          </View>

          <View style={styles.featureItem}>
            <View
              style={[
                styles.featureIcon,
                { backgroundColor: theme.primary + "20" },
              ]}
            >
              <MaterialIcons name="verified" size={24} color={theme.primary} />
            </View>
            <Text
              style={[
                styles.featureText,
                { color: theme.textPrimary, fontFamily: "Poppins-Medium" },
              ]}
            >
              Quality Food
            </Text>
          </View>

          <View style={styles.featureItem}>
            <View
              style={[
                styles.featureIcon,
                { backgroundColor: theme.primary + "20" },
              ]}
            >
              <MaterialIcons name="lock" size={24} color={theme.primary} />
            </View>
            <Text
              style={[
                styles.featureText,
                { color: theme.textPrimary, fontFamily: "Poppins-Medium" },
              ]}
            >
              Secure Payments
            </Text>
          </View>
        </View>
      </View>

      {/* Button Section */}
      <View style={styles.btnContainer}>
        <Pressable
          style={({ pressed }) => [
            [styles.btn, { backgroundColor: theme.primary }],
            pressed && { opacity: 0.8 },
          ]}
          onPress={() => navigation.navigate("SignIn")}
        >
          <Text
            style={[
              styles.btnText,
              { fontFamily: "Poppins-SemiBold", color: "#FFF" },
            ]}
          >
            Get Started
          </Text>
          <MaterialIcons name="arrow-forward" size={20} color="#FFF" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default GetStartedPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 20,
  },

  imageContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    marginBottom: 10,
  },

  imagePlaceholder: {
    width: 200,
    height: 200,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },

  contentContainer: {
    flex: 1,
    justifyContent: "center",
  },

  mainHeading: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 12,
    lineHeight: 40,
  },

  subheading: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 32,
  },

  cardsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 32,
  },

  card: {
    flex: 1,
    alignItems: "center",
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },

  cardDescription: {
    fontSize: 12,
    textAlign: "center",
    fontWeight: "500",
  },

  featuresContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },

  featureItem: {
    flex: 1,
    alignItems: "center",
  },

  featureIcon: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  featureText: {
    fontSize: 12,
    textAlign: "center",
    fontWeight: "500",
  },

  btnContainer: {
    paddingVertical: 20,
  },

  btn: {
    flexDirection: "row",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    shadowColor: "#FFA500",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  btnText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
