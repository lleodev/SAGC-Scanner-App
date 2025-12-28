import { FontAwesome, FontAwesome6, MaterialCommunityIcons, SimpleLineIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Button } from "components/Button";
import { _default } from "components/constants/colors";
import ShadowView from "components/ShadowView";
import ThemedView from "components/ThemedView";
import React from "react";
import { ScrollView, Text, TouchableHighlight } from "react-native";

const Wellcome: React.FC<{}> = () => 
{

    const [ selected, setSelected ] = React.useState< 'client' | 'agent' | 'enterprise' | 'none'>("none")
    const [ agent, setAgent ] = React.useState<boolean>(false)
    const [ enterprise, setEnterprise ] = React.useState<boolean>(false)
    const [ loading, setLoading ] = React.useState<boolean>(false)

    const Navigator = useNavigation<any>()

    function set(selected: 'client' | 'agent' | 'enterprise' | 'none')
    {
        setSelected(selected);
    }

    function foraward()
    {
        setLoading(true)
        if (selected != 'none')
        {
            Navigator.navigate('Signup')
            setLoading(false)
        }
    }

    return (
        <ThemedView className="flex-1 justify-center gap-16" >
            <ThemedView className="px-6 flex gap-4">
                <Text className="text-4xl text-[#092C4C]">Eu sou...</Text>
                <Text className="text-black/40">Voce está selecionando o modo na qual vai interagir com a app</Text>
            </ThemedView>
            <ThemedView className="flex w-full gap-8 p-2 absolute bottom-20">
                <ScrollView horizontal className="p-4">
                    <TouchableHighlight className="mr-6"
                    underlayColor={'transparent'}
                    onPress={() => set('client')}>
                        <ShadowView 
                        style={{ backgroundColor: selected == 'client' ? _default : '#f5f5f5' }}
                        className={`flex gap-10 w-[120px] h-[120px]  rounded-md justify-center items-center`}>
                            <SimpleLineIcons name="user" size={30} color={ selected == 'client' ? 'white' : _default} />
                            <Text style={{ color: selected == 'client' ? 'white' : '#092C4C' }}>Cliente</Text>
                        </ShadowView>
                    </TouchableHighlight>
                    <TouchableHighlight className="mr-6"
                    underlayColor={'transparent'}
                    onPress={() => set('agent')}>
                        <ShadowView 
                        style={{ backgroundColor: selected == 'agent' ? _default : '#f5f5f5' }}
                        className={` flex gap-10 w-[120px] h-[120px]  rounded-md justify-center items-center`}>
                            <MaterialCommunityIcons name="gas-station" size={30} color={ selected == 'agent' ? 'white' : _default} />
                            <Text style={{ color: selected == 'agent' ? 'white' : '#092C4C' }}>Abastecedor</Text>
                        </ShadowView>
                    </TouchableHighlight>
                    <TouchableHighlight className="mr-6"
                    underlayColor={'transparent'}
                    onPress={() => set('enterprise')}>
                        <ShadowView 
                        style={{ backgroundColor: selected == 'enterprise' ? _default : '#f5f5f5' }}
                        className={` flex gap-10 w-[120px] h-[120px]  rounded-md justify-center items-center `}>
                            <FontAwesome6 name="building" size={30} color={ selected == 'enterprise' ? 'white' : _default} />
                            <Text style={{ color: selected == 'enterprise' ? 'white' : '#092C4C' }}>Empresa</Text>
                        </ShadowView>
                    </TouchableHighlight>
                </ScrollView>
                <ThemedView className="flex p-6">
                    <Button loading={loading} onPress={() => foraward()} disabled={selected == 'none'} backgroundColor={_default} name="Avançar" />
                </ThemedView>
            </ThemedView>
        </ThemedView>
    )
}

export default Wellcome