import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Switch,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { Colors } from "../../constants/colors";
const SettingsPage: React.FC = () => {
  const theme = Colors.light;
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const styles = createStyles(theme);
  const SettingItem: React.FC<SettingItemProps> = ({
    icon,
    label,
    value,
    isSwitch,
    switchValue,
    onSwitchChange,
    onPress,
  }) => (
    <Pressable style={styles.settingItem} onPress={onPress} disabled={isSwitch}>
      <View style={styles.settingIconContainer}>
        <MaterialIcons name={icon as any} size={22} color={theme.primary} />
      </View>
      <View style={styles.settingContent}>
        <Text style={styles.settingLabel}>{label}</Text>
        <Text style={styles.settingValue}>{value}</Text>
      </View>
      {isSwitch ? (
        <Switch
          value={switchValue}
          onValueChange={onSwitchChange}
          trackColor={{
            false: theme.grey200,
            true: theme.primaryLight,
          }}
          thumbColor={switchValue ? theme.primary : theme.grey400}
        />
      ) : (
        <MaterialIcons
          name="chevron-right"
          size={24}
          color={theme.textSecondary}
        />
      )}
    </Pressable>
  );
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
        <Text style={styles.headerSubtitle}>Manage your preferences</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <SettingItem
            icon="notifications"
            label="Push Notifications"
            value="Receive order updates and promotions"
            isSwitch
            switchValue={notificationsEnabled}
            onSwitchChange={setNotificationsEnabled}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <SettingItem
            icon="security"
            label="Privacy & Security"
            value="Manage your privacy settings"
          />
          <SettingItem
            icon="vpn-key"
            label="Change Password"
            value="Update your account password"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <SettingItem icon="info" label="App Version" value="1.0.0" />
          <SettingItem
            icon="description"
            label="Terms of Service"
            value="View our terms"
          />
          <SettingItem
            icon="privacy-tip"
            label="Privacy Policy"
            value="View our policy"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
interface SettingItemProps {
  icon: string;
  label: string;
  value: string;
  isSwitch?: boolean;
  switchValue?: boolean;
  onSwitchChange?: (value: boolean) => void;
  onPress?: () => void;
}
const createStyles = (
  theme: typeof import("../../constants/colors").Colors.light,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    header: {
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 12,
      backgroundColor: theme.white,
      borderBottomColor: theme.cardBorder,
      borderBottomWidth: 1,
    },
    headerTitle: {
      fontFamily: "Poppins-Bold",
      fontSize: 24,
      color: theme.textPrimary,
      marginBottom: 4,
    },
    headerSubtitle: {
      fontFamily: "Poppins-Regular",
      fontSize: 13,
      color: theme.textSecondary,
    },
    content: {
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 32,
    },
    section: {
      marginBottom: 24,
    },
    sectionTitle: {
      fontFamily: "Poppins-SemiBold",
      fontSize: 14,
      color: theme.textPrimary,
      marginBottom: 12,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    settingItem: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.cardBackground,
      paddingHorizontal: 12,
      paddingVertical: 12,
      borderRadius: 8,
      marginBottom: 8,
      borderColor: theme.cardBorder,
      borderWidth: 1,
    },
    settingIconContainer: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: theme.primaryLight,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 12,
    },
    settingContent: {
      flex: 1,
    },
    settingLabel: {
      fontFamily: "Poppins-SemiBold",
      fontSize: 13,
      color: theme.textPrimary,
      marginBottom: 2,
    },
    settingValue: {
      fontFamily: "Poppins-Regular",
      fontSize: 11,
      color: theme.textSecondary,
    },
  });
export default SettingsPage;
