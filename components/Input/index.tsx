import ThemedView from "components/ThemedView";
import { useDarkMode } from "hooks/useDarkMode";
import React from "react";
import { Text, TextInput, TextInputProps, View, ViewProps } from "react-native"
import { TextBoxProps } from "./@types";
import { Ionicons } from "@expo/vector-icons";


const TextBox: React.FC<TextBoxProps> = ({  name, keyboardType, icon, focus, className, style, children, placeHolder, value, setValue, ...rest }) => {
    const { mode, toggleTheme } = useDarkMode()

    return (
        <View className=
        { 
            " flex px-4 py-2 gap-4" 
            }>
            <Text className="text-[#092C4C] font-light">{name}</Text>
            <View className={`flex flex-row justify-center items-center rounded-md border ${focus ? 'border-[#092C4C]': ' border-[silver] ' }` }>
                <View className="flex w-[10%]">
                    {icon && icon()}
                </View>
                <View className={"flex w-[80%] " + className }>
                    <TextInput 
                    keyboardType={keyboardType}
                    className="text-[#092C4C] h-16 " style={[style, {  }]} {...rest} 
                    value={value}
                    placeholderTextColor={mode == 'dark' ? "silver" : "dimgray"}
                    placeholder={ placeHolder }
                        onChangeText={(text) => setValue(text)}    
                    />
                </View>
            </View>
        </View>
    )
}

export default TextBox;