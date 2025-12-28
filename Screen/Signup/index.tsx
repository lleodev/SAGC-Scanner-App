import { Entypo, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Button } from "components/Button";
import Header from "components/Header";
import TextBox from "components/Input";
import ThemedView from "components/ThemedView";
import { useDarkMode } from "hooks/useDarkMode";
import React, { useState } from "react";
import { ScrollView, Text, TextInput, TextInputProps, View, ViewProps } from "react-native"
import DropDownPicker from "react-native-dropdown-picker";

export default function Signup()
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

    return (
        <ThemedView className=" flex flex-1 w-full h-full justify-center ">
            <Header />
            <ThemedView className="flex w-full p-6">
                <ScrollView className="">
                    <Text className="text-3xl mb-10">Informações pessoais</Text>
                    <ThemedView>
                        <TextBox icon={() => <MaterialIcons size={20} name="drive-file-rename-outline" />} placeHolder="Primeiro nome" name="Nome"  />
                        <TextBox icon={() => <MaterialIcons size={20} name="drive-file-rename-outline" />} placeHolder="Último nome" name="Sobrenome" />
                        <TextBox icon={() => <Ionicons size={20} name="call-outline" />} placeHolder="+244 954 454 545" name="Contacto" keyboardType="numeric" />
                        <TextBox icon={() => <Entypo name="email" />} placeHolder="exemplo@gmail.com" name="Email" />
                        <ThemedView className="w-full px-4 gap-4">
                            <Text className="text-[#092C4C] font-light">Província</Text>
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
                            placeholder="Selecionar Província"
                            />
                        </ThemedView>
                        <ThemedView className="w-full px-4 gap-4">
                            <Text className="text-[#092C4C] font-light">Município</Text>
                            <DropDownPicker
                            placeholderStyle={{ color: 'gray' }}
                            style={{ borderColor: 'silver',  }}
                            dropDownContainerStyle={{ borderColor: 'silver'  }}
                            open={open2}
                            value={value2}
                            items={items2}
                            setOpen={setOpen2}
                            setValue={setValue2}
                            setItems={setItems2}
                            placeholder="Selecionar Município"
                            />
                        </ThemedView>

                        <ThemedView className="w-full p-5 gap-4">
                            <Text className="text-[#092C4C] font-light">Mais detalhes do seu endereço</Text>
                            <TextInput  textAlignVertical="top" placeholder="Cazenga, Hoji-ya-henda, rua do funchal" multiline className="flex border border-[silver] h-[100px] rounded-md p-2" />
                        </ThemedView>
                    </ThemedView>
                    <ThemedView className="mb-20">
                        <Button name="Enviar" />
                    </ThemedView>
                </ScrollView>
            </ThemedView>
        </ThemedView>
    )
}