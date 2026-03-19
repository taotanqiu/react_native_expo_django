import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import '../global.css';
import { AuthProvider } from '../contexts/AuthContext';
import { CartProvider } from '../contexts/CartContext.jsx';

 

export default function RootLayout() {
  return (
    <AuthProvider  >
<SafeAreaProvider>
   <CartProvider>
<Stack>
<Stack.Screen name="(auth)" options={{ headerShown: false }} />
<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
<Stack.Screen name="restaurant/[id]" options={{ title: '餐厅详情' }} />
<Stack.Screen name="tracking/[id]" options={{  title: 'Track Order', 
    headerTitle: 'Track Order',}} />
</Stack>
</CartProvider>
</SafeAreaProvider>
    </AuthProvider>
  );
}