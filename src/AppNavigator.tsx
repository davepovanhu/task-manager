import React from 'react';
import { createStackNavigator, StackNavigationProp } from '@react-navigation/stack';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import TaskListScreen from './screens/TaskListScreen';
import TaskEditScreen from './screens/TaskEditScreen';
import { useAuth } from './contexts/AuthContext';
import { Task } from './types';

export type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  TaskList: undefined;
  TaskEdit: { task: Task };
};

const Stack = createStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const { user, loading } = useAuth();

  if (loading) return null;  // Splash or loading screen

  return (
    <Stack.Navigator>
      {!user ? (
        <>
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
        </>
      ) : (
        <>
          <Stack.Screen name="TaskList" component={TaskListScreen} options={{ title: 'Tasks' }} />
          <Stack.Screen name="TaskEdit" component={TaskEditScreen} options={{ title: 'Edit Task' }} />
        </>
      )}
    </Stack.Navigator>
  );
}