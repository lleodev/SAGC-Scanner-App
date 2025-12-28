import { Text, TouchableHighlight, View } from "react-native"
import { ButtonProps } from "./@types"

export const Link: React.FC<ButtonProps> = ({ color, name }) => {
    return (
        <TouchableHighlight
            >
                <Text className={`text-[${color}] border-b `}>{name}</Text>
        </TouchableHighlight>
    )
}