import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

// REUSABLE BUTTON
function ActionButton({ title, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={styles.button}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
}

// HOME SCREEN
function HomeScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.logo}>SIGHTMATE AI</Text>

      <Text style={styles.welcome}>
        Welcome to SightMate AI
      </Text>

      <Text style={styles.description}>
        Your smart companion for understanding the world around you.
      </Text>

      <ActionButton
        title="Read Text"
        onPress={() => navigation.navigate('Read Text')}
      />

      <ActionButton
        title="Identify Objects"
        onPress={() => navigation.navigate('Identify Objects')}
      />

      <ActionButton
        title="Settings"
        onPress={() => navigation.navigate('Settings')}
      />
    </ScrollView>
  );
}

// READ TEXT SCREEN
function ReadTextScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.screenTitle}>Read Text</Text>

      <Text style={styles.description}>
        This feature will help users capture printed or written text
        and listen to it through voice.
      </Text>

      <Text style={styles.note}>Coming Soon!</Text>
    </View>
  );
}

// IDENTIFY OBJECTS SCREEN
function IdentifyObjectsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.screenTitle}>Identify Objects</Text>

      <Text style={styles.description}>
        This feature will help users identify objects around them
        using their phone camera.
      </Text>

      <Text style={styles.note}>Coming Soon!</Text>
    </View>
  );
}

// SETTINGS SCREEN
function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.screenTitle}>Settings</Text>

      <Text style={styles.description}>
        App settings and accessibility preferences will be available here.
      </Text>

      <Text style={styles.note}>Coming Soon!</Text>
    </View>
  );
}

// MAIN APP
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#123B5D',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          contentStyle: {
            backgroundColor: '#F4F8FB',
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'SIGHTMATE AI' }}
        />

        <Stack.Screen
          name="Read Text"
          component={ReadTextScreen}
        />

        <Stack.Screen
          name="Identify Objects"
          component={IdentifyObjectsScreen}
        />

        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// DESIGN
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#123B5D',
    marginBottom: 20,
    textAlign: 'center',
  },

  welcome: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#172B3A',
    textAlign: 'center',
  },

  description: {
    fontSize: 18,
    lineHeight: 27,
    color: '#263746',
    textAlign: 'center',
    marginBottom: 30,
  },

  screenTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#123B5D',
    marginBottom: 20,
    textAlign: 'center',
  },

  note: {
    fontSize: 18,
    color: '#176B87',
    marginTop: 15,
    textAlign: 'center',
  },

  button: {
    width: '100%',
    minHeight: 65,
    backgroundColor: '#176B87',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
    padding: 15,
  },

  buttonText: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});