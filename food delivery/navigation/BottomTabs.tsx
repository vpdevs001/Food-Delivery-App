import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialIcons, Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCart } from "../context/CartContext";
import { Colors } from "../constants/colors";
import HomeStack from "./HomeStack";
import SearchPage from "../screens/homeTab/searchPage";
import OrdersPage from "../screens/homeTab/ordersPage";
import ProfilePage from "../screens/homeTab/profilePage";
export type BottomTabParamList = {
  HomeTab: undefined;
  Search: undefined;
  Orders: undefined;
  Profile: undefined;
};
const Tab = createBottomTabNavigator<BottomTabParamList>();
const BottomTabs = () => {
  const { cartCount } = useCart();
  const theme = Colors.light;
  return (
    <SafeAreaView
      style={{ flex: 1 }}
      edges={["top", "left", "right", "bottom"]}
    >
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: theme.primary,
          tabBarInactiveTintColor: theme.textSecondary,
          tabBarStyle: {
            borderTopWidth: 0,
            paddingBottom: 8,
            paddingTop: 8,
            height: 65,
          },
          tabBarLabelStyle: {
            fontFamily: "Poppins-Medium",
            fontSize: 12,
            marginTop: 4,
          },
          tabBarBadgeStyle: {
            backgroundColor: theme.primary,
            color: theme.white,
            fontFamily: "Poppins-SemiBold",
            fontSize: 11,
          },
          tabBarIcon: ({ color, size }) => {
            if (route.name === "HomeTab") {
              return <Ionicons name="home" size={size} color={color} />;
            } else if (route.name === "Search") {
              return <MaterialIcons name="search" size={size} color={color} />;
            } else if (route.name === "Orders") {
              return <MaterialIcons name="receipt" size={size} color={color} />;
            } else if (route.name === "Profile") {
              return <MaterialIcons name="person" size={size} color={color} />;
            }
          },
        })}
      >
        <Tab.Screen
          name="HomeTab"
          component={HomeStack}
          options={{
            title: "Home",
          }}
        />
        <Tab.Screen
          name="Search"
          component={SearchPage}
          options={{
            title: "Search",
          }}
        />
        <Tab.Screen
          name="Orders"
          component={OrdersPage}
          options={{
            title: "Orders",
            tabBarBadge: cartCount > 0 ? cartCount : undefined,
          }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfilePage}
          options={{
            title: "Profile",
          }}
        />
      </Tab.Navigator>
    </SafeAreaView>
  );
};
export default BottomTabs;
