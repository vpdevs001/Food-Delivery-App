import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import GetStartedPage from "../screens/getStarted";
import SignInPage from "../screens/auth/signinPage";
import SignUpPage from "../screens/auth/signupPage";
import DrawerNav from "./DrawerNav";
export type RootStackParamList = {
  GetStarted: undefined;
  SignIn: undefined;
  SignUp: undefined;
  Main: undefined;
};
const Stack = createNativeStackNavigator<RootStackParamList>();
const RootNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Group>
        <Stack.Screen name="GetStarted" component={GetStartedPage} />
        <Stack.Screen name="SignIn" component={SignInPage} />
        <Stack.Screen name="SignUp" component={SignUpPage} />
      </Stack.Group>
      <Stack.Group>
        <Stack.Screen name="Main" component={DrawerNav} />
      </Stack.Group>
    </Stack.Navigator>
  );
};
export default RootNavigator;
