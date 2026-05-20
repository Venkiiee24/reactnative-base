import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Login from "../screens/Login";
const Stack = createNativeStackNavigator();

const AppRoutes = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
      >
        <Stack.Screen component={Login} name="Login"/>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppRoutes;