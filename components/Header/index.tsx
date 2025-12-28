import { Ionicons } from "@expo/vector-icons";
import ThemedView from "components/ThemedView";
import React from "react";
import { Text } from "react-native";

const Header: React.FC<{}> = () => {
    return (
        <ThemedView className="flex top-0 left-0 w-full absolute p-6 flex-row items-center  gap-6">
            <Ionicons size={20} name="chevron-back"  />
            <Text>Titulo da tela</Text>
        </ThemedView>
    )
}

export default Header