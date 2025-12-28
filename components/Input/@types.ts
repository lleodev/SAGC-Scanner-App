import { TextInputProps } from "react-native";

export interface TextBoxProps extends TextInputProps
{
    label: string | undefined;
    placeHolder: string | undefined;
    setValue: (value: string) => void;
    focus?: boolean;
    icon?: () => React.ReactNode,
    name?: string
}
