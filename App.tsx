import { StatusBar } from 'expo-status-bar';
import './global.css';
import { NotificationProvider } from 'hooks/useNotification';
import { ThemeProvider } from 'hooks/useDarkMode';
import Router from 'router';
import ThemedView from 'components/ThemedView';
import { Dimensions } from 'react-native';
import Login from 'Screen/Login';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import ScreenBounds from 'components/Bounds';

export default function App() {
  return (
    <>
    <NotificationProvider>
      <ThemeProvider>
        <SafeAreaProvider>
          <ThemedView 
          className="flex absolute flex-1" 
          style={{ top: 0, width: Dimensions.get("screen").width, height: Dimensions.get("screen").height }}
          >
            <ScreenBounds>
              <Router />
            </ScreenBounds>
          </ThemedView>
        </SafeAreaProvider>
      </ThemeProvider>
    </NotificationProvider>
    </>
  );
}
