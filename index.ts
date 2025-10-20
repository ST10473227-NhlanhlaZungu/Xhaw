import React from 'react';
import { registerRootComponent } from 'expo';
import { View, Text } from 'react-native';

// A minimal inline App component so the './App' module is not required.
const App = () =>
  React.createElement(
	View,
	{ style: { flex: 1, alignItems: 'center', justifyContent: 'center' } },
	React.createElement(Text, null, 'Hello, App')
  );

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
