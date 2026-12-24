import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import Wellcome from "Screen/Main";
import Settings from "Screen/Settings";

const Stack = createNativeStackNavigator();

const Router = () => {

    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Main">
                <Stack.Screen options={{ headerShown: false }} name="Main" component={Wellcome} />
                <Stack.Screen options={{ headerShown: false }} name="Settings" component={Settings} />
            </Stack.Navigator>
        </NavigationContainer>
)
}

export default Router