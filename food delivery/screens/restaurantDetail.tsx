import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { MaterialIcons } from "@expo/vector-icons";
import { Colors } from "../constants/colors";
import { useCart } from "../context/CartContext";
import { HomeStackParamList } from "../navigation/HomeStack";
type Props = NativeStackScreenProps<HomeStackParamList, "RestaurantDetail">;
const RestaurantDetailPage: React.FC<Props> = ({ route, navigation }) => {
  const { name, price, image, rating } = route.params;
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const handleAddToCart = () => {
    setQuantity(1);
  };
  const handleGoToCart = () => {
    navigation.navigate("Cart");
  };
  const incrementQuantity = () => {
    setQuantity((prev) => prev + 1);
  };
  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image source={{ uri: image }} style={styles.image} />

        <View style={styles.content}>
          <View style={styles.headerInfo}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{name}</Text>
              <View style={styles.ratingContainer}>
                <MaterialIcons
                  name="star"
                  size={18}
                  color={Colors.light.warning}
                />
                <Text style={styles.rating}>{rating.toFixed(1)}</Text>
              </View>
            </View>
            <Text style={styles.price}>${price.toFixed(2)}</Text>
          </View>

          <View style={styles.descriptionSection}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.description}>
              Delicious and freshly prepared meal made with high-quality
              ingredients. Perfect for a quick bite or a hearty meal.
            </Text>
          </View>

          <View style={styles.quantitySection}>
            <Text style={styles.sectionTitle}>Quantity</Text>
            <View style={styles.quantitySelector}>
              <Pressable
                style={styles.quantityButton}
                onPress={decrementQuantity}
              >
                <MaterialIcons
                  name="remove"
                  size={24}
                  color={Colors.light.primary}
                />
              </Pressable>
              <Text style={styles.quantityText}>{quantity}</Text>
              <Pressable
                style={styles.quantityButton}
                onPress={incrementQuantity}
              >
                <MaterialIcons
                  name="add"
                  size={24}
                  color={Colors.light.primary}
                />
              </Pressable>
            </View>
          </View>

          <View style={styles.totalSection}>
            <Text style={styles.totalLabel}>Total Price</Text>
            <Text style={styles.totalPrice}>
              ${(price * quantity).toFixed(2)}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.addToCartButton,
            pressed && { opacity: 0.9 },
          ]}
          onPress={handleAddToCart}
        >
          <MaterialIcons
            name="add-shopping-cart"
            size={20}
            color={Colors.light.white}
          />
          <Text style={styles.addToCartButtonText}>Add to Cart</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.goToCartButton,
            pressed && { opacity: 0.9 },
          ]}
          onPress={handleGoToCart}
        >
          <MaterialIcons
            name="shopping-bag"
            size={20}
            color={Colors.light.primary}
          />
          <Text style={styles.goToCartButtonText}>View Cart</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  image: {
    width: "100%",
    height: 300,
    backgroundColor: Colors.light.grey100,
  },
  content: {
    padding: 16,
  },
  headerInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomColor: Colors.light.cardBorder,
    borderBottomWidth: 1,
  },
  name: {
    fontFamily: "Poppins-Bold",
    fontSize: 22,
    color: Colors.light.textPrimary,
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  rating: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 14,
    color: Colors.light.textPrimary,
    marginLeft: 6,
  },
  price: {
    fontFamily: "Poppins-Bold",
    fontSize: 24,
    color: Colors.light.primary,
  },
  descriptionSection: {
    marginBottom: 24,
  },
  quantitySection: {
    marginBottom: 24,
  },
  totalSection: {
    backgroundColor: Colors.light.primaryLight,
    padding: 16,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 100,
  },
  sectionTitle: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 16,
    color: Colors.light.textPrimary,
    marginBottom: 12,
  },
  description: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: Colors.light.textSecondary,
    lineHeight: 20,
  },
  quantitySelector: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: Colors.light.cardBorder,
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: Colors.light.cardBackground,
    alignSelf: "flex-start",
  },
  quantityButton: {
    padding: 12,
  },
  quantityText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 16,
    color: Colors.light.textPrimary,
    minWidth: 40,
    textAlign: "center",
  },
  totalLabel: {
    fontFamily: "Poppins-Medium",
    fontSize: 14,
    color: Colors.light.white,
  },
  totalPrice: {
    fontFamily: "Poppins-Bold",
    fontSize: 20,
    color: Colors.light.white,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.light.white,
    borderTopColor: Colors.light.cardBorder,
    borderTopWidth: 1,
    flexDirection: "row",
    gap: 12,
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
  addToCartButton: {
    backgroundColor: Colors.light.primary,
  },
  addToCartButtonText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 14,
    color: Colors.light.white,
  },
  goToCartButton: {
    borderColor: Colors.light.primary,
    borderWidth: 2,
    backgroundColor: Colors.light.white,
  },
  goToCartButtonText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 14,
    color: Colors.light.primary,
  },
});
export default RestaurantDetailPage;
