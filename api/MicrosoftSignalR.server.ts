import { HubConnectionBuilder } from "@microsoft/signalr"
import * as Crypto from 'expo-crypto'
import AsyncStorage  from "@react-native-async-storage/async-storage"

export async function sendBarcode(code: string) {
    const host = await AsyncStorage.getItem("SIGNALR_HOST") || null
    const port = await AsyncStorage.getItem("SIGNALR_PORT") || null
    var SIGNALR_HOST = host
    var SIGNALR_PORT = port

    if (!host)
        SIGNALR_HOST = "10.252.135.170"
    if (!port)
        SIGNALR_PORT = "5000"
    
    const connection = new HubConnectionBuilder()
        .withUrl(`http://${SIGNALR_HOST}:${SIGNALR_PORT}/hubs/scanner`)
        .build();

    await connection.start();

    await connection.invoke(
        "SendBarcode",
        "caixa-01",
        code,
        "scanner-001",
        Crypto.randomUUID()
    );

    await connection.stop();
}
