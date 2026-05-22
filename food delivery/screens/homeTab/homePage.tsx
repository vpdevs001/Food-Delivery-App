import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Image,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { MaterialIcons } from "@expo/vector-icons";
import { Colors } from "../../constants/colors";
import { fetchMeals, Meal } from "../../services/dummyData";
import { HomeStackParamList } from "../../navigation/HomeStack";
type Props = NativeStackScreenProps<HomeStackParamList, "Home">;
const HomePage: React.FC<Props> = ({ navigation }) => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    loadMeals();
  }, []);
  const loadMeals = async () => {
    setLoading(true);
    const data = await fetchMeals();
    setMeals(data);
    setLoading(false);
  };
  const handleMealPress = (meal: Meal) => {
    navigation.navigate("RestaurantDetail", {
      name: meal.name,
      price: meal.price,
      image: meal.image,
      rating: meal.rating,
    });
  };
  const renderMealCard = ({ item }: { item: Meal }) => (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.8 }]}
      onPress={() => handleMealPress(item)}
    >
      <Image source={{ uri: item.image }} style={styles.mealImage} />
      <View style={styles.cardContent}>
        <View
          style={[
            styles.badge,
            item.isVeg ? styles.vegBadge : styles.nonVegBadge,
          ]}
        >
          <Text style={styles.badgeText}>{item.isVeg ? "Veg" : "Non-Veg"}</Text>
        </View>
        <Text style={styles.mealName} numberOfLines={1}>
          {item.name}
        </Text>
        <View style={styles.mealDetails}>
          <View style={styles.ratingContainer}>
            <MaterialIcons name="star" size={14} color={Colors.light.warning} />
            <Text style={styles.rating}>{item.rating.toFixed(1)}</Text>
          </View>
          <Text style={styles.price}>${item.price.toFixed(2)}</Text>
        </View>
      </View>
    </Pressable>
  );
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Food Delivery</Text>
        <Text style={styles.headerSubtitle}>Order your favorite meals</Text>
      </View>

      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={Colors.light.primary} />
        </View>
      ) : meals.length > 0 ? (
        <FlatList
          data={meals}
          renderItem={renderMealCard}
          keyExtractor={(item, index) => `${item.name}-${index}`}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          scrollIndicatorInsets={{ right: 1 }}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <MaterialIcons
            name="restaurant"
            size={64}
            color={Colors.light.grey300}
          />
          <Text style={styles.emptyText}>No meals available</Text>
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
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  listContent: {
    paddingHorizontal: 8,
    paddingVertical: 12,
  },
  row: {
    justifyContent: "space-between",
    paddingHorizontal: 8,
    marginBottom: 12,
  },
  card: {
    flex: 0.48,
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 12,
    overflow: "hidden",
    borderColor: Colors.light.cardBorder,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  mealImage: {
    width: "100%",
    height: 140,
    backgroundColor: Colors.light.grey100,
  },
  cardContent: {
    padding: 12,
  },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    marginBottom: 8,
  },
  vegBadge: {
    backgroundColor: Colors.light.success + "22",
  },
  nonVegBadge: {
    backgroundColor: Colors.light.error + "22",
  },
  badgeText: {
    fontFamily: "Poppins-Medium",
    fontSize: 10,
    color: Colors.light.textPrimary,
  },
  mealName: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 13,
    color: Colors.light.textPrimary,
    marginBottom: 8,
  },
  mealDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.grey100,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  rating: {
    fontFamily: "Poppins-Medium",
    fontSize: 11,
    color: Colors.light.textPrimary,
    marginLeft: 4,
  },
  price: {
    fontFamily: "Poppins-Bold",
    fontSize: 14,
    color: Colors.light.primary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontFamily: "Poppins-Medium",
    fontSize: 16,
    color: Colors.light.textSecondary,
    marginTop: 12,
  },
});
export default HomePage;
