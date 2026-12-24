import { ActivityIndicator, Text, TouchableHighlight, View } from "react-native"
import { ButtonProps } from "./@types"

export const Button: React.FC<ButtonProps> = ({ onPress, disabled, loading, name, backgroundColor }) => {
    return (
        <TouchableHighlight
        underlayColor={'none'}
        activeOpacity={0.5}
        onPress={onPress}
        disabled={disabled || loading}
        style={{ backgroundColor: disabled ? 'silver': '#005456' }}
            className={`flex w-full rounded-md p-4 py-5 justify-center items-center`}
            >
                { disabled ? <Text className="text-white">{name}</Text> : loading ? <ActivityIndicator color={'white'} />  : <Text className="text-white">{name}</Text>}
                
        </TouchableHighlight>
    )
}