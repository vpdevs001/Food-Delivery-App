import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { MaterialIcons } from "@expo/vector-icons";
import { Colors } from "../constants/colors";
import { useCart, CartItem } from "../context/CartContext";
import { HomeStackParamList } from "../navigation/HomeStack";
type Props = NativeStackScreenProps<HomeStackParamList, "Cart">;
const CartPage: React.FC<Props> = ({ navigation }) => {
  const { cartItems, removeFromCart, clearCart, cartTotal } = useCart();
  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    alert("Order placed successfully!");
    clearCart();
    navigation.reset({
      index: 0,
      routes: [{ name: "Home" }],
    });
  };
  const renderCartItem = ({ item }: { item: CartItem }) => (
    <View style={styles.cartItemContainer}>
      <Image source={{ uri: item.image }} style={styles.itemImage} />
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <View style={styles.itemDetails}>
          <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
          <Text style={styles.itemPrice}>
            ${(item.price * item.quantity).toFixed(2)}
          </Text>
        </View>
      </View>
      <Pressable
        style={styles.removeButton}
        onPress={() => removeFromCart(item.id)}
      >
        <MaterialIcons name="delete" size={20} color={Colors.light.error} />
      </Pressable>
    </View>
  );
  return (
    <SafeAreaView style={styles.container}>
      {cartItems.length > 0 ? (
        <>
          <FlatList
            data={cartItems}
            renderItem={renderCartItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            scrollIndicatorInsets={{ right: 1 }}
          />

          <View style={styles.summarySection}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>${cartTotal.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery</Text>
              <Text style={styles.summaryValue}>$2.99</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>
                ${(cartTotal + 2.99).toFixed(2)}
              </Text>
            </View>
          </View>

          <View style={styles.footer}>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                styles.continueShoppingButton,
                pressed && { opacity: 0.9 },
              ]}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.continueShoppingText}>Continue Shopping</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                styles.placeOrderButton,
                pressed && { opacity: 0.9 },
              ]}
              onPress={handlePlaceOrder}
            >
              <MaterialIcons
                name="check-circle"
                size={20}
                color={Colors.light.white}
              />
              <Text style={styles.placeOrderText}>Place Order</Text>
            </Pressable>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.clearCartButton,
              pressed && { opacity: 0.9 },
            ]}
            onPress={() => {
              clearCart();
              alert("Cart cleared");
            }}
          >
            <Text style={styles.clearCartText}>Clear Cart</Text>
          </Pressable>
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <MaterialIcons
            name="shopping-cart"
            size={80}
            color={Colors.light.grey300}
          />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>
            Add items from the Home tab to get started
          </Text>
          <Pressable
            style={styles.browseButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.browseButtonText}>Browse Meals</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  listContent: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  cartItemContainer: {
    flexDirection: "row",
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 12,
    marginBottom: 12,
    overflow: "hidden",
    borderColor: Colors.light.cardBorder,
    borderWidth: 1,
    padding: 12,
    alignItems: "center",
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: Colors.light.grey100,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 14,
    color: Colors.light.textPrimary,
    marginBottom: 6,
  },
  itemDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  itemQuantity: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
  itemPrice: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 13,
    color: Colors.light.primary,
  },
  removeButton: {
    padding: 8,
    marginLeft: 8,
  },
  summarySection: {
    backgroundColor: Colors.light.cardBackground,
    marginHorizontal: 12,
    marginVertical: 12,
    padding: 16,
    borderRadius: 12,
    borderColor: Colors.light.cardBorder,
    borderWidth: 1,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  summaryLabel: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: Colors.light.textSecondary,
  },
  summaryValue: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 13,
    color: Colors.light.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.light.cardBorder,
    marginVertical: 8,
  },
  totalLabel: {
    fontFamily: "Poppins-Bold",
    fontSize: 15,
    color: Colors.light.textPrimary,
  },
  totalValue: {
    fontFamily: "Poppins-Bold",
    fontSize: 18,
    color: Colors.light.primary,
  },
  footer: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 12,
    borderTopColor: Colors.light.cardBorder,
    borderTopWidth: 1,
  },
  button: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 8,
    gap: 8,
  },
  continueShoppingButton: {
    borderColor: Colors.light.primary,
    borderWidth: 2,
    backgroundColor: Colors.light.white,
  },
  continueShoppingText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 13,
    color: Colors.light.primary,
  },
  placeOrderButton: {
    backgroundColor: Colors.light.primary,
  },
  placeOrderText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 13,
    color: Colors.light.white,
  },
  clearCartButton: {
    alignItems: "center",
    paddingVertical: 8,
    borderTopColor: Colors.light.cardBorder,
    borderTopWidth: 1,
  },
  clearCartText: {
    fontFamily: "Poppins-Medium",
    fontSize: 12,
    color: Colors.light.error,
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
    marginBottom: 24,
  },
  browseButton: {
    backgroundColor: Colors.light.primary,
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
  },
  browseButtonText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 14,
    color: Colors.light.white,
  },
});
export default CartPage;
