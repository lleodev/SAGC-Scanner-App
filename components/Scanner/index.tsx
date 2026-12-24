import { sendBarcode } from "api/MicrosoftSignalR.server";
import { CameraView, useCameraPermissions } from "expo-camera";
import React, { useEffect, useRef, useState } from "react";
import { View, Text } from "react-native";
import { useAudioPlayer } from "expo-audio"

export default function Scanner({ code, OnScanned } : { code?: string, OnScanned: (code: string) => void }) {
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);
    const [ lastScan, setLastScan ] = React.useState<number>(0)
    const player = useAudioPlayer(require("../../assets/scan-success.mp3"))

    const playScanSound = () => {
        player.seekTo(0)
        player.play()
    }

    if (!permission?.granted) {
        return (
            <View>
                <Text onPress={requestPermission}>
                    Permitir acesso à câmera
                </Text>
            </View>
        );
    }
 
    return (
        <CameraView
            style={{ flex: 1 }}
            facing="back"
            barcodeScannerSettings={{
                barcodeTypes: ["ean13", "ean8", "code128", "upc_a"],
            }}
            
            onBarcodeScanned={
                ({ data }) => {
                    const now = Date.now()
                    if (now - lastScan < 1500)
                        return
                    setScanned(true);
                    OnScanned(data);
                    playScanSound()
                    setLastScan(Date.now())
                }
            }
        />
    );
}