/**
 * Auth Stack — Stack navigator for Login and Signup screens.
 * Shown when the user is not authenticated.
 */
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Placeholder screens — will be built in Phase 3
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';

export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};

const Stack = createStackNavigator<AuthStackParamList>();

export default function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
  );
}
