import { TouchableHighlightProps } from "react-native";

export interface ButtonProps extends TouchableHighlightProps {

    name?: string;
    backgroundColor?: string,
    loading?: boolean
}