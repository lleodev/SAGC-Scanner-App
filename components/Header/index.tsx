import { Ionicons } from "@expo/vector-icons";
import ThemedView from "components/ThemedView";
import React from "react";
import { Text, TouchableHighlight } from "react-native";
import { HeaderProps } from "./@types";
import { useNavigation } from "@react-navigation/native";

const Header: React.FC<HeaderProps> = ({ back, title }) => {
    const Navigator = useNavigation()

    return (
        <ThemedView className="flex z-10 top-0 left-0 w-full absolute p-6 flex-row items-center  gap-3">
            {
                back && (
                    <TouchableHighlight

                    onPress={() => Navigator.goBack()}
                     underlayColor={'none'}
                     activeOpacity={0.5}
                     className=" p-3  flex items-center justify-center">
                        <Ionicons size={20} name="chevron-back"  />
                    </TouchableHighlight>
                )
            }
            
            <Text>{title}</Text>
        </ThemedView>
    )
}

export default Header