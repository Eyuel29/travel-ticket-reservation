
import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { MaterialIcons } from '@expo/vector-icons';

// Import Screens
import SplashScreen from '../screens/SplashScreen';
import RoleSelectionScreen from '../screens/RoleSelectionScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import HomeScreen from '../screens/customer/HomeScreen';
import MyTicketsScreen from '../screens/customer/MyTicketsScreen';
import TicketDetailsScreen from '../screens/customer/TicketDetailsScreen';
import SelectDateScreen from '../screens/customer/SelectDateScreen';
import SelectTimeScreen from '../screens/customer/SelectTimeScreen';
import ConfirmReservationScreen from '../screens/customer/ConfirmReservationScreen';
import ReservationSuccessScreen from '../screens/customer/ReservationSuccessScreen';
import ScannerScreen from '../screens/operator/ScannerScreen';
import ValidationResultScreen from '../screens/operator/ValidationResultScreen';
import ManualEntryScreen from '../screens/operator/ManualEntryScreen';

// New Screens
import OnboardingScreen from '../screens/OnboardingScreen';
import AuthSelectionScreen from '../screens/auth/AuthSelectionScreen';
import PhoneBindingScreen from '../screens/auth/PhoneBindingScreen';
import SearchScreen from '../screens/customer/SearchScreen';
import EventDetailsScreen from '../screens/customer/EventDetailsScreen';
import CheckoutScreen from '../screens/customer/CheckoutScreen';
import OrderConfirmationScreen from '../screens/customer/OrderConfirmationScreen';
import ReservationContactInfoScreen from '../screens/customer/ReservationContactInfoScreen';
import QRCodeScreen from '../screens/customer/QRCodeScreen';
import ProfileScreen from '../screens/customer/ProfileScreen';
import EditProfileScreen from '../screens/customer/EditProfileScreen';
import SettingsScreen from '../screens/customer/SettingsScreen';
import ActivityHistoryScreen from '../screens/customer/ActivityHistoryScreen';
import OrderHistoryScreen from '../screens/customer/OrderHistoryScreen';
import OrderDetailsScreen from '../screens/customer/OrderDetailsScreen';
import HelpSupportScreen from '../screens/customer/HelpSupportScreen';
import ReportIssueScreen from '../screens/customer/ReportIssueScreen';
import OperatorSettingsScreen from '../screens/operator/OperatorSettingsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

function CustomerTabs() {
  return (
    <Tab.Navigator id={undefined} screenOptions={{ headerShown: false, tabBarActiveTintColor: '#137fec' }}>
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: ({color}) => <MaterialIcons name="home" size={24} color={color} /> }} />
      <Tab.Screen name="Tickets" component={MyTicketsScreen} options={{ tabBarIcon: ({color}) => <MaterialIcons name="confirmation-number" size={24} color={color} /> }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: ({color}) => <MaterialIcons name="person" size={24} color={color} /> }} /> 
    </Tab.Navigator>
  );
}

function OperatorTabs() {
    return (
        <Tab.Navigator id={undefined} screenOptions={{ headerShown: false, tabBarActiveTintColor: '#ec1313' }}>
            <Tab.Screen name="Scanner" component={ScannerScreen} options={{ tabBarIcon: ({color}) => <MaterialIcons name="qr-code-scanner" size={24} color={color} /> }} />
            <Tab.Screen name="Settings" component={OperatorSettingsScreen} options={{ tabBarIcon: ({color}) => <MaterialIcons name="settings" size={24} color={color} /> }} />
        </Tab.Navigator>
    )
}

export default function RootNavigator() {
  return (
    <Stack.Navigator id={undefined} screenOptions={{ headerShown: false }} initialRouteName="Splash">
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
      <Stack.Screen name="AuthSelection" component={AuthSelectionScreen} />
      <Stack.Screen name="PhoneBinding" component={PhoneBindingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      
      <Stack.Screen name="CustomerTabs" component={CustomerTabs} />
      <Stack.Screen name="OperatorTabs" component={OperatorTabs} />
      
      {/* Commerce & Discovery */}
      <Stack.Screen name="Search" component={SearchScreen} options={{ animation: 'fade_from_bottom' }} />
      <Stack.Screen name="EventDetails" component={EventDetailsScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
      <Stack.Screen name="OrderConfirmation" component={OrderConfirmationScreen} options={{ gestureEnabled: false }} />
      
      {/* Ticket Management */}
      <Stack.Screen name="TicketDetails" component={TicketDetailsScreen} />
      <Stack.Screen name="QRCode" component={QRCodeScreen} options={{ presentation: 'modal' }} />
      
      {/* Reservation Flow */}
      <Stack.Screen name="SelectDate" component={SelectDateScreen} />
      <Stack.Screen name="SelectTime" component={SelectTimeScreen} />
      <Stack.Screen name="ReservationContactInfo" component={ReservationContactInfoScreen} />
      <Stack.Screen name="ConfirmReservation" component={ConfirmReservationScreen} />
      <Stack.Screen name="ReservationSuccess" component={ReservationSuccessScreen} />
      
      {/* Customer Account */}
      <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="ActivityHistory" component={ActivityHistoryScreen} />
      <Stack.Screen name="OrderHistory" component={OrderHistoryScreen} />
      <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} />
      <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
      <Stack.Screen name="ReportIssue" component={ReportIssueScreen} />

      {/* Operator Flows */}
      <Stack.Screen name="ManualEntry" component={ManualEntryScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="ValidationResult" component={ValidationResultScreen} options={{ gestureEnabled: false }} />
      <Stack.Screen name="OperatorSettings" component={OperatorSettingsScreen} />
    </Stack.Navigator>
  );
}
