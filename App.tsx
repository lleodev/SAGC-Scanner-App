import { StatusBar } from 'expo-status-bar';

import './global.css';
import { NotificationProvider } from 'hooks/useNotification';
import { ThemeProvider } from 'hooks/useDarkMode';
import Router from 'router';
import ThemedView from 'components/ThemedView';
import { Dimensions } from 'react-native';

export default function App() {
  return (
    <>
    <NotificationProvider>
      <ThemeProvider>
        <ThemedView className=' flex absolute flex-1 ' style={{ top: 0, width: Dimensions.get('screen').width, height: Dimensions.get('screen').height, paddingTop: 30 }}>
          <Router />
        </ThemedView>
      </ThemeProvider>
    </NotificationProvider>
    </>
  );
}
