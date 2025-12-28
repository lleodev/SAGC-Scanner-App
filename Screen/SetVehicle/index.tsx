import { Entypo, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Button } from "components/Button";
import Header from "components/Header";
import PickImage from "components/ImagePicker";
import TextBox from "components/Input";
import ThemedView from "components/ThemedView";
import { useDarkMode } from "hooks/useDarkMode";
import React, { useState } from "react";
import { Image, ScrollView, Text, TextInput, TextInputProps, TouchableHighlight, View, ViewProps } from "react-native"
import * as ImagePicker from 'expo-image-picker'

export default function SetVehicle()
{

    const [ name, setName ] = useState<string | undefined >(undefined)
    const [ model, setModel ] = useState<string | undefined >(undefined)
    const [ board, setBoard ] = useState<string | undefined >(undefined)
    const [ loading, setLoading ] = useState<boolean>(false)
    const [ photo, setPhoto ] = useState<ImagePicker.ImagePickerAsset | undefined >(undefined)

    const Navigator = useNavigation<any>()

    function foraward()
    {
        if (name && model && board && photo )
        {
            Navigator.navigate('SetPassword')
        }
    }

    React.useEffect(() => {
            
    }, [])

    return (
         <ThemedView className=" flex flex-1 w-full h-full justify-center ">
            <Header back  />
            <ThemedView className="flex mt-20 w-full p-6">
                <ScrollView className="">
                    <Text className="text-3xl">Vez do ruca!</Text>
                    <Text className="text-3xl mb-10">Agora cadastre o teu carro</Text>
                    <ThemedView>
                        <TextBox value={name} setValue={setName} icon={() => <MaterialIcons size={20} name="car-crash" />} placeHolder="Marca..." label="Marca do Veículo"  />
                        <TextBox value={model} setValue={setModel} icon={() => <MaterialIcons size={20} name="car-crash" />} placeHolder="Modelo..." label="Modelo do Veículo" />
                        <TextBox value={board} setValue={setBoard} icon={() => <MaterialIcons size={20} name="car-rental" />} placeHolder="LD-32-45-44" label="Matrícula do veículo" />
                    </ThemedView>
                    <ThemedView className="flex w-full  justify-center px-6 p-2 gap-4">
                    <Text className="text-[#092C4C] font-light">Carregar foto do veículo</Text>
                    <PickImage setPhoto={setPhoto} />
                    </ThemedView>
                    <ThemedView className="mb-20 mt-10">
                        <Button disabled={name && model && board && photo ? false: true} onPress={foraward} loading={loading}  name="Enviar" />
                    </ThemedView>
                </ScrollView>
            </ThemedView>
        </ThemedView>
    )
}