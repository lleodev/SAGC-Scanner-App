import ThemedView from "components/ThemedView";
import { StatusBar } from "expo-status-bar";
import { useDarkMode } from "hooks/useDarkMode";
import React from "react";
import { Dimensions, ViewProps } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

const ScreenBounds: React.FC<ViewProps> = ( { children, className, ...rest } ) =>
{
    const { bottom, top } = useSafeAreaInsets()
    const { mode, toggleTheme } = useDarkMode()

    return (
        <ThemedView className="flex absolute flex-1"  
        style={{ top, bottom, width: "100%", height: "100%" }} 
        >
            {children} 
        </ThemedView>
    )
}

export default ScreenBounds