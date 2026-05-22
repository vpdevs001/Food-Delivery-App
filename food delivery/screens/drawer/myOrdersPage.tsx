import React from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { Colors } from "../../constants/colors";
const MyOrdersPage: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders</Text>
        <Text style={styles.headerSubtitle}>Your order history</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.emptyContainer}>
          <MaterialIcons
            name="history"
            size={80}
            color={Colors.light.grey300}
          />
          <Text style={styles.emptyTitle}>No order history</Text>
          <Text style={styles.emptySubtitle}>
            Once you place orders, they will appear here for easy reordering
          </Text>
          <Pressable style={styles.orderButton}>
            <Text style={styles.orderButtonText}>Start Ordering</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: Colors.light.white,
    borderBottomColor: Colors.light.cardBorder,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 24,
    color: Colors.light.textPrimary,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: Colors.light.textSecondary,
  },
  content: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
    minHeight: 400,
  },
  emptyTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 18,
    color: Colors.light.textPrimary,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: Colors.light.textSecondary,
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 20,
  },
  orderButton: {
    backgroundColor: Colors.light.primary,
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
  },
  orderButtonText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 14,
    color: Colors.light.white,
  },
});
export default MyOrdersPage;
