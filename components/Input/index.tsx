import ThemedView from "components/ThemedView";
import { useDarkMode } from "hooks/useDarkMode";
import React, { useState } from "react";
import { Text, TextInput, TextInputProps, TouchableHighlight, View, ViewProps } from "react-native"
import { TextBoxProps } from "./@types";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

const TextBox: React.FC<TextBoxProps> = ({ secureTextEntry,  label, keyboardType, icon, focus, className, style, children, placeHolder, value, setValue, ...rest }) => {
    const { mode, toggleTheme } = useDarkMode()
    const [ hide, sethide ] = useState<boolean>(true)
    
    return (
        <View className=
        { 
            " flex px-4 py-2 gap-4" 
            }>
            <Text className="text-[#092C4C] font-light">{label}</Text>
            <View className={`flex flex-row justify-center items-center rounded-md border ${focus ? 'border-[#092C4C]': ' border-[silver] ' }` }>
                <View className={"flex w-[10%] "}>
                    {icon && icon()}
                </View>
                <View className={"flex " + (secureTextEntry ? ' w-[70%] ': ' w-[80%] ' ) + className }>
                    <TextInput 
                    secureTextEntry={hide ? secureTextEntry : false}
                    keyboardType={keyboardType}
                    className="text-[#092C4C] h-16 " style={[style, {  }]} {...rest} 
                    value={value}
                    placeholderTextColor={mode == 'dark' ? "silver" : "dimgray"}
                    placeholder={ placeHolder }
                        onChangeText={(text) => setValue(text)}    
                    />
                </View>
                {
                    secureTextEntry && (
                        <TouchableHighlight 
                        underlayColor={'none'}
                        onPress={() => sethide((hide) => !hide)}
                        className="flex w-[10%]">
                            <Ionicons size={20} name={ hide ? 'eye-off-outline' : "eye-outline"} />
                        </TouchableHighlight>

                    )
                }
            </View>
        </View>
    )
}

export default TextBox;