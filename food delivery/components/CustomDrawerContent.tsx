import React from "react";
import { View, StyleSheet, Pressable, Text } from "react-native";
import {
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";
import type {
  DrawerNavigationProp,
  DrawerContentComponentProps,
} from "@react-navigation/drawer";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Colors } from "../constants/colors";
import type { DrawerParamList } from "../navigation/DrawerNav";
type DrawerNavigation = DrawerNavigationProp<DrawerParamList>;
const CustomDrawerContent: React.FC<DrawerContentComponentProps> = (props) => {
  const navigation = useNavigation<DrawerNavigation>();
  const handleLogout = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: "GetStarted" as any }],
    });
  };
  return (
    <DrawerContentScrollView
      {...props}
      scrollEnabled={false}
      style={styles.container}
    >
      <View style={styles.userHeader}>
        <View style={styles.avatarContainer}>
          <MaterialIcons
            name="account-circle"
            size={50}
            color={Colors.light.primary}
          />
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>John Doe</Text>
          <Text style={styles.userEmail}>john@example.com</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <DrawerItemList {...props} />

      <Pressable style={styles.logoutButton} onPress={handleLogout}>
        <MaterialIcons name="logout" size={22} color={Colors.light.error} />
        <Text style={styles.logoutText}>Logout</Text>
      </Pressable>
    </DrawerContentScrollView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.white,
  },
  userHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 24,
    backgroundColor: Colors.light.grey100,
    borderBottomColor: Colors.light.cardBorder,
    borderBottomWidth: 1,
  },
  avatarContainer: {
    marginRight: 16,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 16,
    color: Colors.light.textPrimary,
    marginBottom: 4,
  },
  userEmail: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.light.cardBorder,
    marginVertical: 12,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginTop: "auto",
    borderTopColor: Colors.light.cardBorder,
    borderTopWidth: 1,
  },
  logoutText: {
    fontFamily: "Poppins-Medium",
    fontSize: 14,
    color: Colors.light.error,
    marginLeft: 16,
  },
});
export default CustomDrawerContent;
