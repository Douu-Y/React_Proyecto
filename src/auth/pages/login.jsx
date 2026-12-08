import axios from "axios"
import { useState } from "react"
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native"
import { AuthSession } from "../../../context/authProvider"

export default function LoginUserModul() {
    const [username, setUserName] = useState("")
    const [passwordName, setPasswordName] = useState("")

    const urlApi = process.env.EXPO_PUBLIC_URL_API

    const { login } = AuthSession()

    const accesUser = async () => {
        if (!username || !passwordName) return

        try {
            const response = await axios.post(urlApi + "/auth/login", {
                email: username,
                password: passwordName,
            })

            if (response.data.success) {
                await login(response.data.data.user)
            }
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.label}>Usuario</Text>
                <TextInput
                    style={styles.inputs}
                    value={username}
                    onChangeText={setUserName}
                    placeholder="Usuario"
                    autoCapitalize="none"
                />
                <Text style={styles.label}>Contraseña</Text>
                <TextInput
                    style={styles.inputs}
                    value={passwordName}
                    onChangeText={setPasswordName}
                    placeholder="Contraseña"
                    secureTextEntry
                />

                <Pressable onPress={accesUser} style={styles.btn}>
                    <Text style={styles.btnText}>ACCEDER</Text>
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#A7F0E3",
    },
    card: {
        width: "88%",
        maxWidth: 400,
        padding: 28,
        borderRadius: 30,
        backgroundColor: "#0E2F44",
        borderWidth: 3,
        borderColor: "#38BDF8",
    },
    label: {
        fontSize: 12,
        fontWeight: "800",
        color: "#5EEAD4",
        letterSpacing: 2,
        textTransform: "uppercase",
        marginBottom: 6,
        marginTop: 12,
    },
    inputs: {
        height: 48,
        width: "100%",
        borderRadius: 14,
        paddingHorizontal: 14,
        color: "#E6FFFB",
        backgroundColor: "#16405A",
        borderWidth: 1.5,
        borderColor: "#5EEAD4",
    },
    btn: {
        marginTop: 28,
        height: 50,
        width: "100%",
        borderRadius: 14,
        backgroundColor: "#5EEAD4",
        justifyContent: "center",
        alignItems: "center",
    },
    btnText: {
        color: "#0E2F44",
        fontWeight: "900",
        letterSpacing: 3,
        fontSize: 15,
    },
})