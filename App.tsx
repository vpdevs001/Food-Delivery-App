import "react-native-gesture-handler";
import "react-native-reanimated";
import {
  useFonts,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { StyleSheet, View, ActivityIndicator } from "react-native";
import { NavigationContainer, LinkingOptions } from "@react-navigation/native";
import { Colors } from "./food delivery/constants/colors";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { CartProvider } from "./food delivery/context/CartContext";
import RootNavigator, {
  RootStackParamList,
} from "./food delivery/navigation/RootNavigator";
SplashScreen.preventAutoHideAsync();
const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ["foodapp://"],
  config: {
    screens: {
      Main: {
        screens: {
          MainTabs: {
            screens: {
              HomeTab: {
                screens: {
                  RestaurantDetail: "restaurant/:id",
                },
              },
            },
          },
        },
      },
    },
  },
};
export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    "Poppins-Regular": Poppins_400Regular,
    "Poppins-Medium": Poppins_500Medium,
    "Poppins-SemiBold": Poppins_600SemiBold,
    "Poppins-Bold": Poppins_700Bold,
  });
  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);
  if (!fontsLoaded && !fontError) {
    return (
      <View
        style={[styles.container, { backgroundColor: Colors.light.background }]}
      >
        <ActivityIndicator size="large" color={Colors.light.primary} />
      </View>
    );
  }
  return (
    <SafeAreaProvider>
      <CartProvider>
        <NavigationContainer
          linking={linking}
          fallback={<ActivityIndicator size="large" />}
        >
          <RootNavigator />
        </NavigationContainer>
      </CartProvider>
    </SafeAreaProvider>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
