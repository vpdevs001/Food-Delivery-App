import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../constants/colors";
const dummyOrder = {
  name: "Classic Burger",
  restaurant: "Burger House",
  image: "https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg",
  price: 10.49,
  status: "Delivered",
  date: "May 20, 2026",
  isVeg: false,
};
const OrdersPage: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Orders</Text>
        <Text style={styles.headerSubtitle}>Track your meal deliveries</Text>
      </View>

      <View style={styles.orderContainer}>
        <Text style={styles.sectionTitle}>Recent Order</Text>
        <View style={styles.orderCard}>
          <Image source={{ uri: dummyOrder.image }} style={styles.orderImage} />
          <View style={styles.orderContent}>
            <View
              style={[
                styles.orderBadge,
                dummyOrder.isVeg ? styles.vegBadge : styles.nonVegBadge,
              ]}
            >
              <Text style={styles.orderBadgeText}>
                {dummyOrder.isVeg ? "Veg" : "Non-Veg"}
              </Text>
            </View>
            <Text style={styles.orderName}>{dummyOrder.name}</Text>
            <Text style={styles.orderRestaurant}>{dummyOrder.restaurant}</Text>
            <Text style={styles.orderDate}>{dummyOrder.date}</Text>
            <View style={styles.orderFooter}>
              <Text style={styles.orderPrice}>
                ${dummyOrder.price.toFixed(2)}
              </Text>
              <Text style={styles.orderStatus}>{dummyOrder.status}</Text>
            </View>
          </View>
        </View>
      </View>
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
  orderContainer: {
    padding: 16,
  },
  sectionTitle: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 18,
    color: Colors.light.textPrimary,
    marginBottom: 12,
  },
  orderCard: {
    flexDirection: "row",
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 14,
    overflow: "hidden",
    borderColor: Colors.light.cardBorder,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  orderImage: {
    width: 110,
    height: 110,
    backgroundColor: Colors.light.grey100,
  },
  orderContent: {
    flex: 1,
    padding: 14,
    justifyContent: "space-between",
  },
  orderBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    marginBottom: 8,
  },
  orderBadgeText: {
    fontFamily: "Poppins-Medium",
    fontSize: 10,
    color: Colors.light.textPrimary,
  },
  orderName: {
    fontFamily: "Poppins-Bold",
    fontSize: 16,
    color: Colors.light.textPrimary,
    marginBottom: 4,
  },
  orderRestaurant: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginBottom: 6,
  },
  orderDate: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
  orderFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  orderPrice: {
    fontFamily: "Poppins-Bold",
    fontSize: 15,
    color: Colors.light.primary,
  },
  orderStatus: {
    fontFamily: "Poppins-Medium",
    fontSize: 12,
    color: Colors.light.success || Colors.light.primary,
  },
  vegBadge: {
    backgroundColor: Colors.light.success + "22",
  },
  nonVegBadge: {
    backgroundColor: Colors.light.error + "22",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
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
    lineHeight: 20,
  },
});
export default OrdersPage;
