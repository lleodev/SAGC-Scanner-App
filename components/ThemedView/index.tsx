import { StatusBar } from "expo-status-bar";
import { useDarkMode } from "hooks/useDarkMode";
import React from "react";
import { View, ViewProps } from "react-native"

interface BaseViewProps extends ViewProps
{
    type?: 'background' | 'foreground'
}

const ThemedView: React.FC<BaseViewProps> = ({ className, style, children, type, ...rest }) => {
    const { mode, toggleTheme } = useDarkMode()

    return (
        <View className={( mode == 'dark'? ( type == 'foreground' ?  " bg-[#0d0d0d] " : " bg-[#000000] " ) : ( type == 'foreground' ?  " bg-white ": " bg-[#f5f5f5] " )) + "  " + className} style={style} {...rest}>
            {children} 
        </View> 
    )
}


export default ThemedView;