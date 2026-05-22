import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Colors } from "../constants/colors";
import HomePage from "../screens/homeTab/homePage";
import RestaurantDetailPage from "../screens/restaurantDetail";
import CartPage from "../screens/cartPage";
export type HomeStackParamList = {
  Home: undefined;
  RestaurantDetail: {
    name: string;
    price: number;
    image: string;
    rating: number;
  };
  Cart: undefined;
};
const Stack = createNativeStackNavigator<HomeStackParamList>();
const HomeStack = () => {
  const theme = Colors.light;
  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: theme.white,
        headerStyle: {
          backgroundColor: theme.primary,
        },
        headerTitleStyle: {
          fontFamily: "Poppins-SemiBold",
          color: theme.white,
          fontSize: 18,
        },
        contentStyle: {
          backgroundColor: theme.background,
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomePage}
        options={{
          headerShown: false,
          title: "Home",
        }}
      />
      <Stack.Screen
        name="RestaurantDetail"
        component={RestaurantDetailPage}
        options={{
          title: "Restaurant Details",
          contentStyle: {
            backgroundColor: theme.background,
          },
        }}
      />
      <Stack.Screen
        name="Cart"
        component={CartPage}
        options={{
          title: "Your Cart",
          contentStyle: {
            backgroundColor: theme.background,
          },
        }}
      />
    </Stack.Navigator>
  );
};
export default HomeStack;
