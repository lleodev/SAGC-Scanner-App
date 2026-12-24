import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import TextBox from "components/Input";
import ThemedView from "components/ThemedView";
import { Text, TouchableOpacity, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export default function Settings () {
    const Navigator = useNavigation()
    const [ host, setHost ] = useState<string | undefined>("10.252.135.170")
    const [ port, setPort ] = useState<string | undefined>("5000")
    
    async function handleLoadSettings(){
        const _host = await AsyncStorage.getItem("SIGNALR_HOST") || "10.252.135.170"
        const _port = await AsyncStorage.getItem("SIGNALR_PORT") || "5000"

        setHost(_host)
        setPort(_port)
    }

    async function handleSave () {
        await AsyncStorage.setItem("SIGNALR_HOST", host || "10.252.135.170")
        await AsyncStorage.setItem("SIGNALR_PORT", port || "5000")

        alert("Configuração salva com sucesso!")
    }

    useEffect(() => {

        handleLoadSettings()

    }, [])

    return (
        <ThemedView className="flex-1 gap-6" >
            <ThemedView className="p-6 flex-row justify-between">
                <TouchableOpacity
                onPress={() => Navigator.goBack()}
                >
                    <View className="flex-row items-center gap-3">
                        <Ionicons name="arrow-back" size={20} />
                        <Text className="text-xl">Configurações</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                onPress={handleSave}
                >
                    <Text>Save</Text>
                </TouchableOpacity>
            </ThemedView>
            <ThemedView>
                <TextBox 
                value={host}
                setValue={setHost}
                icon={() => <Ionicons name="server" />}
                 label="Endereço do servidor"
                 placeHolder="10.252.172.70"
                />
                <TextBox 
                value={port}
                setValue={setPort}
                icon={() => <Ionicons name="exit-sharp" />}
                 label="Porta do servidor"
                 placeHolder="5000"
                />
            </ThemedView>
        </ThemedView>
    )
}