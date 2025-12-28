import { EvilIcons, Ionicons } from "@expo/vector-icons";
import { Button } from "components/Button";
import TextBox from "components/Input";
import { Link } from "components/Link";
import ThemedView from "components/ThemedView";
import { useDarkMode } from "hooks/useDarkMode";
import React from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TextInputProps, View, ViewProps } from "react-native"

const Login = () => 
{
    const [ phone, setPhone ] = React.useState<string | undefined>(undefined);
    const [ password, setPassword ] = React.useState<string | undefined>(undefined);
    const [ loading, setLoading ] = React.useState<boolean>(false);
    
    return (
        <ThemedView className="flex-1 flex-col justify-center items-center gap-36">
            <KeyboardAvoidingView className="flex w-full h-full gap-4 "
            >
                <ThemedView className="w-[50%] my-16 px-4">
                        <Text
                        className="text-[#092C4C] text-4xl font-bold"
                        >Bem vindo de volta!</Text>
                    </ThemedView>
                    <ThemedView className="flex ">
                        <TextBox 
                            name="Telefone"
                            keyboardType="numeric"
                            value={phone}
                            setValue={setPhone}
                            icon={() => <Ionicons size={20} color={'#092C4C'} name="call-outline" />} 
                            cursorColor={'#092C4C'} 
                            placeHolder="Insira o seu contacto" 
                        />
                        <TextBox 
                            secureTextEntry
                            name="Senha"
                            keyboardType="default"
                            value={password}
                            setValue={setPassword}
                            icon={() => <EvilIcons size={25} color={'#092C4C'} name="lock" />} 
                            cursorColor={'#092C4C'} 
                            placeHolder="Insira o seu contacto" 
                        />
                    </ThemedView>
                    <ThemedView className="flex w-full justify-end items-end p-4 px-8">
                        <Link color='dimgray' name="Esqueci a senha" />
                    </ThemedView>
                    <ThemedView className="flex w-full p-7 " > 
                        <Button
                            loading={loading}
                            backgroundColor={"#005456"}
                            name="Iniciar sessão"
                        />
                    </ThemedView>
                    <ThemedView className="flex flex-row gap-4 items-center justify-center">
                        <ThemedView  className=" bg-[silver] h-[1px] w-[100px] "><Text> </Text></ThemedView>
                        <ThemedView><Text>Ou</Text></ThemedView>
                        <ThemedView  className=" bg-[silver] h-[1px] w-[100px] "><Text> </Text></ThemedView>
                    </ThemedView>
                    <ThemedView className="flex flex-row justify-center gap-2">
                        <Text className="text-black/40">Ainda não tem uma conta</Text>
                        <Link name="Registar" />
                    </ThemedView>

            </KeyboardAvoidingView>
        </ThemedView>
    )
}

export default Login