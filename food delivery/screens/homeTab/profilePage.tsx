import React from "react";
import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import { DrawerParamList } from "../../navigation/DrawerNav";
import { Colors } from "../../constants/colors";
type ProfileScreenProps = {
  navigation: DrawerNavigationProp<DrawerParamList, "MainTabs">;
};
const ProfilePage: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const openDrawer = () => {
    navigation.openDrawer();
  };
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Profile</Text>
          <Text style={styles.headerSubtitle}>Your account information</Text>
        </View>
        <Pressable style={styles.menuButton} onPress={openDrawer}>
          <MaterialIcons
            name="menu"
            size={24}
            color={Colors.light.textPrimary}
          />
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <MaterialIcons
              name="account-circle"
              size={80}
              color={Colors.light.primary}
            />
          </View>
          <Text style={styles.userName}>John Doe</Text>
          <Text style={styles.userEmail}>john@example.com</Text>
        </View>

        <View style={styles.optionsContainer}>
          <ProfileOption
            icon="edit"
            label="Edit Profile"
            value="Update your information"
            onPress={() => {}}
          />
          <ProfileOption
            icon="location-on"
            label="Delivery Addresses"
            value="Manage your addresses"
            onPress={() => {}}
          />
          <ProfileOption
            icon="payment"
            label="Payment Methods"
            value="Add or remove cards"
            onPress={() => {}}
          />
          <ProfileOption
            icon="favorite"
            label="Favorites"
            value="Your saved meals"
            onPress={() => {}}
          />
          <ProfileOption
            icon="notification-important"
            label="Notifications"
            value="Manage alerts"
            onPress={() => {}}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
interface ProfileOptionProps {
  icon: string;
  label: string;
  value: string;
  onPress: () => void;
}
const ProfileOption: React.FC<ProfileOptionProps> = ({
  icon,
  label,
  value,
  onPress,
}) => (
  <Pressable style={styles.optionItem} onPress={onPress}>
    <View style={styles.optionIconContainer}>
      <MaterialIcons
        name={icon as any}
        size={22}
        color={Colors.light.primary}
      />
    </View>
    <View style={styles.optionContent}>
      <Text style={styles.optionLabel}>{label}</Text>
      <Text style={styles.optionValue}>{value}</Text>
    </View>
    <MaterialIcons
      name="chevron-right"
      size={24}
      color={Colors.light.textSecondary}
    />
  </Pressable>
);
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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
  },
  headerSubtitle: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginTop: 4,
  },
  menuButton: {
    padding: 8,
  },
  profileCard: {
    backgroundColor: Colors.light.cardBackground,
    marginHorizontal: 16,
    marginTop: 16,
    paddingVertical: 24,
    alignItems: "center",
    borderRadius: 12,
    borderColor: Colors.light.cardBorder,
    borderWidth: 1,
  },
  avatarContainer: {
    marginBottom: 12,
  },
  userName: {
    fontFamily: "Poppins-Bold",
    fontSize: 18,
    color: Colors.light.textPrimary,
    marginBottom: 4,
  },
  userEmail: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: Colors.light.textSecondary,
  },
  optionsContainer: {
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 32,
  },
  optionItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.cardBackground,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 12,
    borderColor: Colors.light.cardBorder,
    borderWidth: 1,
  },
  optionIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.light.primaryLight,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  optionContent: {
    flex: 1,
  },
  optionLabel: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 14,
    color: Colors.light.textPrimary,
    marginBottom: 2,
  },
  optionValue: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
});
export default ProfilePage;
