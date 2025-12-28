import { Entypo, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Button } from "components/Button";
import Header from "components/Header";
import TextBox from "components/Input";
import TextArea from "components/TextArea";
import ThemedView from "components/ThemedView";
import { useDarkMode } from "hooks/useDarkMode";
import React, { useState } from "react";
import { ScrollView, Text, TextInput, TextInputProps, View, ViewProps } from "react-native"
import DropDownPicker from "react-native-dropdown-picker";

export default function ClientForm()
{
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState(null);
    const [items, setItems] = useState([
    { label: 'Gasolina', value: 'gasolina' },
    { label: 'Gasóleo', value: 'gasóleo' },
    ]);

    const [ firstname, setFirstname ] = useState<string | undefined >(undefined)
    const [ lastname, setLastname ] = useState<string | undefined >(undefined)
    const [ phone, setPhone ] = useState<string | undefined >(undefined)
    const [ email, setEmail ] = useState<string | undefined >(undefined)
    const [ address, setAddress ] = useState<string | undefined >(undefined)
    const [ loading, setLoading ] = useState<boolean>(false)

    const Navigator = useNavigation<any>()

    function foraward()
    {
        if (firstname && lastname && phone && email && address)
        {
            Navigator.navigate('SetPassword', { firstname, lastname, phone, email, address })
        }
    }

    React.useEffect(() => {
            
    }, [firstname, lastname, phone, email, address])

    return (
        <ThemedView className=" flex flex-1 w-full h-full justify-center ">
            <Header back title="Cadastro" />
            <ThemedView className="flex mt-20 w-full p-6">
                <ScrollView className="">
                    <Text className="text-3xl mb-10">Informações pessoais</Text>
                    <ThemedView>
                        <TextBox value={firstname} setValue={setFirstname} icon={() => <MaterialIcons size={20} name="drive-file-rename-outline" />} placeHolder="Primeiro nome"  label="Nome"  />
                        <TextBox value={lastname} setValue={setLastname} icon={() => <MaterialIcons size={20} name="drive-file-rename-outline" />} placeHolder="Último nome" label="Sobrenome" />
                        <TextBox value={phone} setValue={setPhone} icon={() => <Ionicons size={20} name="call-outline" />} placeHolder="+244 954 454 545" label="Contacto" keyboardType="numeric" />
                        <TextBox value={email} setValue={setEmail} icon={() => <Entypo name="email" />} placeHolder="exemplo@gmail.com" label="Email" />
                        <ThemedView className="w-full px-4 gap-4">
                            <Text className="text-[#092C4C] font-light">Município</Text>
                            <DropDownPicker
                            placeholderStyle={{ color: 'gray' }}
                            style={{ borderColor: 'silver',  }}
                            dropDownContainerStyle={{ borderColor: 'silver'  }}
                            open={open}
                            value={value}
                            items={items}
                            setOpen={setOpen}
                            setValue={setValue}
                            setItems={setItems}
                            placeholder="Selecionar Município"
                            />
                        </ThemedView>
                        <TextArea value={address} setValue={setAddress} textAlignVertical="top" placeholder="Cazenga, Hoji-ya-henda, rua do funchal" multiline className="flex border border-[silver] h-[100px] rounded-md p-2" textStyle="text-[#092C4C] font-light" label="Mais detalhes do seu endereço" />
                    </ThemedView>
                    <ThemedView className="mb-20">
                        <Button
                         onPress={foraward}
                         disabled={firstname && lastname && phone && email && address ? false : true} name="Avançar" />
                    </ThemedView>
                </ScrollView>
            </ThemedView>
        </ThemedView>
    )
}