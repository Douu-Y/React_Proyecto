import { Stack } from "expo-router"
import { StyleSheet } from "react-native"
import { AuthProvider, AuthSession } from "../context/authProvider"

export default function Layout() {
    return (
        <AuthProvider>
            <RootLayout />
        </AuthProvider>
    )
}

function RootLayout() {
    const { isSession } = AuthSession()

    return (
        <Stack>
            <Stack.Protected guard={!!isSession}>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            </Stack.Protected>
            <Stack.Protected guard={!isSession}>
                <Stack.Screen
                    name="login"
                    options={{
                        title: "Iniciar sesión",
                        headerStyle: styles.header,
                        headerTintColor: "#5EEAD4",
                        headerTitleStyle: styles.headerTitle,
                    }}
                />
            </Stack.Protected>
        </Stack>
    )
}

const styles = StyleSheet.create({
    header: {
        backgroundColor: "#0E2F44",
        borderBottomWidth: 3,
        borderBottomColor: "#38BDF8",
    },
    headerTitle: {
        fontWeight: "800",
        fontSize: 18,
        letterSpacing: 1,
        textTransform: "uppercase",
    },
})