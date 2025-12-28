import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import Login from "Screen/Login";
import SetPassword from "Screen/SetPassword";
import SetVehicle from "Screen/SetVehicle";
import Signup from "Screen/Signup";
import Wellcome from "Screen/Wellcome";

const Stack = createNativeStackNavigator();

const Router = () => {

    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Wellcome">
                <Stack.Screen options={{ headerShown: false }} name="Login" component={Login} />
                <Stack.Screen options={{ headerShown: false }} name="Signup" component={Signup} />
                <Stack.Screen options={{ headerShown: false }} name="SetPassword" component={SetPassword} />
                <Stack.Screen options={{ headerShown: false }} name="SetVehicle" component={SetVehicle} />
                <Stack.Screen options={{ headerShown: false }} name="Wellcome" component={Wellcome} />
            </Stack.Navigator>
        </NavigationContainer>
)
}

export default Router