import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { Colors } from "../constants/colors";
import BottomTabs from "./BottomTabs";
import CustomDrawerContent from "../components/CustomDrawerContent";
import MyOrdersPage from "../screens/drawer/myOrdersPage";
import SettingsPage from "../screens/drawer/settingsPage";
import HelpPage from "../screens/drawer/helpPage";
export type DrawerParamList = {
  MainTabs: undefined;
  MyOrders: undefined;
  Settings: undefined;
  Help: undefined;
};
const Drawer = createDrawerNavigator<DrawerParamList>();
const DrawerNav = () => {
  const theme = Colors.light;
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: theme.white,
          width: "75%",
        },
        drawerLabelStyle: {
          fontFamily: "Poppins-Medium",
          fontSize: 14,
          marginLeft: -10,
          color: theme.textPrimary,
        },
      }}
    >
      <Drawer.Screen
        name="MainTabs"
        component={BottomTabs}
        options={{
          title: "Home",
          drawerItemStyle: { display: "none" },
        }}
      />
      <Drawer.Screen
        name="MyOrders"
        component={MyOrdersPage}
        options={{
          title: "My Orders",
        }}
      />
      <Drawer.Screen
        name="Settings"
        component={SettingsPage}
        options={{
          title: "Settings",
        }}
      />
      <Drawer.Screen
        name="Help"
        component={HelpPage}
        options={{
          title: "Help & Support",
        }}
      />
    </Drawer.Navigator>
  );
};
export default DrawerNav;
