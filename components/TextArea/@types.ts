import { TextInputProps } from "react-native";

export interface TextAreaProps extends TextInputProps {

    label: string | undefined,
    setValue: (value : string) => void,
    textStyle: string | undefined
}