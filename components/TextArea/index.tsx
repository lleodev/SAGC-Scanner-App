import ThemedView from "components/ThemedView";
import React from "react";
import { Text, TextInput } from "react-native";
import { TextAreaProps } from "./@types";

const TextArea: React.FC<TextAreaProps> = ({ label, value, setValue, textStyle, className, ...rest }) => {
    return (
        <ThemedView className="w-full py-4 gap-4 px-4">
            <Text className={textStyle}>{label}</Text>
            <TextInput value={value} onChangeText={(text) => setValue(text)} {...rest} textAlignVertical="top" multiline className={className} />
        </ThemedView>
    )
}

export default TextArea