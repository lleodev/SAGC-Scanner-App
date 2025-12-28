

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

export default function SetPassword()
{

    const [ password, SetPassword ] = useState<string | undefined >(undefined)
    const [ password2, SetPassword2 ] = useState<string | undefined >(undefined)
    const [ loading, setLoading ] = useState<boolean>(false)

    const Navigator = useNavigation<any>()

    function foraward()
    {
        if (password && password2)
        {
            Navigator.navigate('Permission')
        }
    }

    React.useEffect(() => {
            
    }, [])

    return (
         <ThemedView className=" flex flex-1 w-full h-full justify-center ">
            <Header back />
            <ThemedView className="flex mt-20 w-full p-6">
                <ScrollView className="">
                    <Text className="text-3xl">Estamos quase lá!</Text>
                    <Text className="text-3xl mb-10">Crie a sua senha para finalizar.</Text>
                    <ThemedView>
                        <TextBox secureTextEntry value={password} setValue={SetPassword} icon={() => <MaterialIcons size={20} name="lock-outline" />} placeHolder="Insira a senhaa" label="Senha"  />
                        <TextBox secureTextEntry value={password2} setValue={SetPassword2} icon={() => <MaterialIcons size={20} name="lock-outline" />} placeHolder="Insira novamente a senha" label="Confirme a senha" />
                    </ThemedView>
                    <ThemedView className="mb-20 mt-10">
                        <Button disabled={password && password2 && password === password2 ? false : true} onPress={foraward} loading={loading}  name="Enviar" />
                    </ThemedView>
                </ScrollView>
            </ThemedView>
        </ThemedView>
    )
}