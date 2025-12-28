import { Ionicons } from '@expo/vector-icons'
import ShadowView from 'components/ShadowView'
import ThemedView from 'components/ThemedView'
import * as ImagePicker from 'expo-image-picker'
import { useState } from 'react'
import { Image, Text, TouchableHighlight } from 'react-native'

export default function PickImage({ loading, photo, setPhoto }: { loading?: boolean, photo?: ImagePicker.ImagePickerAsset, setPhoto: (photo: ImagePicker.ImagePickerAsset | undefined) => void })
{
    const [image, setImage] = useState<ImagePicker.ImagePickerAsset | undefined>(undefined)

    const pickImage = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()
        if (status !== 'granted')
        {
            alert('Permissão negada pelo usuário')
            return ;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [ 1, 1 ],
            quality: 1,
        })
        if (!result.canceled)
        {
            console.log(result.assets[0])
            setImage(result.assets[0]);
            setPhoto(result.assets[0])
        }
        else
            alert('Operação cancelada!')
    }

    const eraseImage = () => {
        setImage(undefined)
        setPhoto(undefined)
    }

    return (
        <ThemedView className='flex gap-6'>
            <ThemedView className="flex gap-4 w-full h-[150px] border-2 border-dashed border-[silver]  rounded-md justify-center items-center">
                <Image style={{  width: 40, height: 40}}
                source={require('../../assets/uploadicon.png')}
                />
                <TouchableHighlight 
                underlayColor={'none'}
                onPress={pickImage}
                className="p-2 px-6 border border-[silver] rounded-md">
                    <Text>Procurar</Text>
                </TouchableHighlight>
            </ThemedView>
            {
                image && (
                    <ShadowView className='flex border border-gray-300 rounded-xl px-6 py-3 flex-row gap-6 justify-between items-center' >
                        <Image style={{ width: 50, height: 50, borderRadius: 100 }} source={{ uri: image.uri }} />
                        <ThemedView>
                            <Text className='font-light text-gray-500 text-sm'>{image.fileName?.substring(0, 15)}...</Text>
                            <Text className='font-light text-gray-500 text-sm'>{(Number(image.fileSize) / (1024) / 1024).toFixed(2)}MB</Text>
                        </ThemedView>
                        <ThemedView>
                            <TouchableHighlight
                            underlayColor={'none'}
                            onPress={eraseImage}
                            className='p-1 border border-red-500 rounded-full bg-red-300/25  '>
                                <Ionicons name='close' color={'red'} size={15} />
                            </TouchableHighlight>
                        </ThemedView>
                    </ShadowView>

                )
            }
        </ThemedView>
    )
}