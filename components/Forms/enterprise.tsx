import { Entypo, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Button } from "components/Button";
import Header from "components/Header";
import TextBox from "components/Input";
import TextArea from "components/TextArea";
import ThemedView from "components/ThemedView";
import { useDarkMode } from "hooks/useDarkMode";
import React, { useState } from "react";
import { ScrollView, Text, TextInput, TextInputProps, View, ViewProps } from "react-native"
import DropDownPicker from "react-native-dropdown-picker";

export default function EnterpriseForm()
{
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState(null);
    const [items, setItems] = useState([
    { label: 'Gasolina', value: 'gasolina' },
    { label: 'Gasóleo', value: 'gasóleo' },
    ]);

    const [open2, setOpen2] = useState(false);
    const [value2, setValue2] = useState(null);
    const [items2, setItems2] = useState([
    { label: 'Gasolina', value: 'gasolina' },
    { label: 'Gasóleo', value: 'gasóleo' },
    ]);

    const [ firstname, setFirstname ] = useState<string | undefined >(undefined)
    const [ NIF, setNIF ] = useState<string | undefined >(undefined)
    const [ phone, setPhone ] = useState<string | undefined >(undefined)
    const [ phone2, setPhone2 ] = useState<string | undefined >(undefined)
    const [ email, setEmail ] = useState<string | undefined >(undefined)
    const [ address, setAddress ] = useState<string | undefined >(undefined)
    const [ loading, setLoading ] = useState<boolean>(false)


    return (
        <ThemedView className=" flex relative flex-1 w-full h-full justify-center ">
            <Header back />
            <ThemedView className="flex mt-20 w-full p-6">
                <ScrollView className="">
                    <Text className="text-3xl mb-10">Informações da Firma</Text>
                    <ThemedView>
                        <TextBox value={firstname} setValue={setFirstname} icon={() => <MaterialIcons size={20} name="drive-file-rename-outline" />} placeHolder="Nome..." label="Nome da firma"  />
                        <TextBox value={NIF} setValue={setNIF} icon={() => <MaterialIcons size={20} name="drive-file-rename-outline" />} placeHolder="Insira o NIF" label="NIF" />
                        <TextBox value={phone} setValue={setPhone} icon={() => <Ionicons size={20} name="call-outline" />} placeHolder="+244 954 454 545" label="Contacto" keyboardType="numeric" />
                        <TextBox value={phone2} setValue={setPhone2} icon={() => <Ionicons size={20} name="call-outline" />} placeHolder="+244 954 454 545" label="Contacto 2 (Opcional)" keyboardType="numeric" />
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
                        <TextArea value={address} setValue={setAddress} label="Mais detalhes do seu endereço" textStyle="text-[#092C4C] font-light" textAlignVertical="top" placeholder="Cazenga, Hoji-ya-henda, rua do funchal" multiline className="flex border border-[silver] h-[100px] rounded-md p-2"  />
                    </ThemedView>
                    <ThemedView className="mb-20">
                        <Button name="Enviar" />
                    </ThemedView>
                </ScrollView>
            </ThemedView>
        </ThemedView>
    )
}