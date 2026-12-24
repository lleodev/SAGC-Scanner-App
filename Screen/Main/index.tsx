import { FontAwesome, FontAwesome6, Ionicons, MaterialCommunityIcons, SimpleLineIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Button } from "components/Button";
import { _default } from "components/constants/colors";
import ShadowView from "components/ShadowView";
import ThemedView from "components/ThemedView";
import React, { useEffect } from "react";
import { ScrollView, Text, TouchableHighlight, TouchableOpacity, View } from "react-native";
import { AccountType } from "./@types";
import Scanner from "components/Scanner";
import { Barcode } from "expo-barcode-generator"
import { sendBarcode } from "api/MicrosoftSignalR.server";

const Main: React.FC<{}> = () => 
{
    const [ selected, setSelected ] = React.useState<AccountType>("none")
    const [ agent, setAgent ] = React.useState<boolean>(false)
    const [ enterprise, setEnterprise ] = React.useState<boolean>(false)
    const [ loading, setLoading ] = React.useState<boolean>(false)
    const [ sending, setSending ] = React.useState<boolean>(false)
    const [ scannedCode, setScannedCode ] = React.useState<string | null>(null)

    const Navigator = useNavigation<any>()

    function set(selected: AccountType)
    {
        setSelected(selected);
    }

    function foraward()
    {
        setLoading(true)
        if (selected != 'none')
        {
            Navigator.navigate('Signup', { selected })
            setLoading(false)
        }
    }

    async function HandleCodeScanned(code: string) {
        try
        {
            setSending(true)
            setScannedCode(code)
            await sendBarcode(code)
        }
        catch (error) {
            alert("Erro de conexão: Não foi possivel manter contacto com o servidor\nPor favor verifique as definições de conexão e tente novamente.")
        }
        finally {
            setSending(false) 
        }
    }

    return (
        <ThemedView className="flex-1 gap-6" >
            <ThemedView className="w-full p-6 items-end">
                <TouchableOpacity
                onPress={() => Navigator.navigate("Settings")}
                >
                    <Ionicons name="settings" size={20} color={'black'} />
                </TouchableOpacity>
            </ThemedView>
            <ThemedView className="px-6 flex gap-4">
                <Text className="text-4xl text-[#092C4C]">Scanner</Text>
                <Text className="text-black/40">Aponte a camera para o codigo de barras do produto que deseja scanear</Text>
            </ThemedView>
            <ThemedView className="items-center justify-center w-full  h-[200px]">
                <View className="flex w-[85%] h-[80%]  rounded-md">
                    <Scanner OnScanned={HandleCodeScanned} />
                </View>
            </ThemedView>
            <ThemedView className="w-full items-center">
                {
                    scannedCode && 
                        <Barcode
                            value={scannedCode}
                            options={{

                                format: "EAN13",
                                width: 2,
                                height: 100,
                                displayValue: true,
                                fontSize: 18,
                                fontOptions: "bold",
                                background: "#FFFFFF00",
                                lineColor: "#000000",
                            }}
                        />
                }
            </ThemedView>
            <ThemedView className="flex w-full gap-8 p-2 absolute bottom-20">
                <ThemedView className="flex p-6">
                    <Button loading={sending} onPress={() => scannedCode ? HandleCodeScanned(scannedCode): null} disabled={!scannedCode ? true : false} backgroundColor={_default} name="Enviar novamente" />
                </ThemedView>
            </ThemedView>
        </ThemedView>
    )
}

export default Main