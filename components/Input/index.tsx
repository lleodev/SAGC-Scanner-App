import ThemedView from "components/ThemedView";
import { useDarkMode } from "hooks/useDarkMode";
import React from "react";
import { TextInput, TextInputProps, View, ViewProps } from "react-native"
import { TextBoxProps } from "./@types";


const TextBox: React.FC<TextBoxProps> = ({ className, style, children, placeHolder, value, setValue, ...rest }) => {
    const { theme, toggleTheme } = useDarkMode()

    return (
        <ThemedView type="foreground" className=
        { 
            " flex p-4 rounded-2xl " 
        + " " + className}>
            <TextInput className="font-bold text-[#]" style={[style, {  }]} {...rest} 
            value={value}
            placeholderTextColor={theme == 'dark' ? "silver" : "dimgray"}
            placeholder={ placeHolder }
                onChangeText={(text) => setValue(text)}    
            />
        </ThemedView>
    )
}

export default TextBox;