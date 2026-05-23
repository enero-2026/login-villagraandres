import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import LoginScreen from './src/pantallas/LoginScreen';
import WelcomeScreen from './src/pantallas/WelcomeScreen';
import { useFirebaseSession } from './src/hooks/useFirebaseSession';

export default function App() {
  const activeUser = useFirebaseSession();

  if (activeUser === undefined) {
    return (
      <View style={styles.loaderShell}>
        <ActivityIndicator size="large" color="#2563eb" />
        <StatusBar style="auto" />
      </View>
    );
  }

  return (
    <View style={styles.appFrame}>
      {activeUser ? <WelcomeScreen user={activeUser} /> : <LoginScreen />}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  appFrame: {
    flex: 1,
  },
  loaderShell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
});
