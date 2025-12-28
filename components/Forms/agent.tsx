import { Entypo, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Button } from "components/Button";
import Header from "components/Header";
import TextBox from "components/Input";
import ThemedView from "components/ThemedView";
import { useDarkMode } from "hooks/useDarkMode";
import React, { useState } from "react";
import { ScrollView, Text, TextInput, TextInputProps, View, ViewProps } from "react-native"
import DropDownPicker from "react-native-dropdown-picker";

export default function AgentForm()
{
    const [ firstname, setFirstname ] = useState<string | undefined >(undefined)
    const [ lastname, setLastname ] = useState<string | undefined >(undefined)
    const [ phone, setPhone ] = useState<string | undefined >(undefined)
    const [ email, setEmail ] = useState<string | undefined >(undefined)
    const [ loading, setLoading ] = useState<boolean>(false)

    const Navigator = useNavigation<any>()
    
        function foraward()
        {
            if (firstname && lastname && phone && email)
            {
                Navigator.navigate('SetVehicle', { firstname, lastname, phone, email })
            }
        }
    
        React.useEffect(() => {
                
        }, [firstname, lastname, phone, email])

    return (
         <ThemedView className=" flex flex-1 w-full h-full justify-center ">
            <Header back  />
            <ThemedView className="flex mt-20 w-full p-6">
                <ScrollView className="">
                    <Text className="text-3xl mb-10">Informações do abastecedor</Text>
                    <ThemedView>
                        <TextBox value={firstname} setValue={setFirstname} icon={() => <MaterialIcons size={20} name="drive-file-rename-outline" />} placeHolder="Primeiro nome" label="nome"  />
                        <TextBox value={lastname} setValue={setLastname} icon={() => <MaterialIcons size={20} name="drive-file-rename-outline" />} placeHolder="Último nome" label="Sobrenome" />
                        <TextBox value={phone} setValue={setPhone} icon={() => <Ionicons size={20} name="call-outline" />} placeHolder="+244 954 454 545" label="Contacto" keyboardType="numeric" />
                        <TextBox value={email} setValue={setEmail} icon={() => <Entypo name="email" />} placeHolder="exemplo@gmail.com" label="Email" />
                    </ThemedView>
                    <ThemedView className="mb-20 mt-10">
                        <Button disabled={firstname && lastname && phone && email ? false : true} onPress={foraward} loading={loading}  name="Enviar" />
                    </ThemedView>
                </ScrollView>
            </ThemedView>
        </ThemedView>
    )
}