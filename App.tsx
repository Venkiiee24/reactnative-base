// @ts-ignore
import "./global.css";
import 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppRoutes from './src/navigation/AppRoutes';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppRoutes />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}