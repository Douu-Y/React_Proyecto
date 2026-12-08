import { Tabs } from "expo-router"
import { Pressable, StyleSheet, Text } from "react-native"
import { IconProducts, IconCategory, IconCountries, IconHome, IconUsers } from "../../components/icon"
import { AuthSession } from "../../context/authProvider"

export default function TabsLayout() {
    const { logout } = AuthSession()

    return (
        <Tabs
            screenOptions={{
                headerStyle: styles.header,
                headerTintColor: "#5EEAD4",
                headerTitleStyle: styles.headerTitle,
                headerRight: () => (
                    <Pressable
                        onPress={logout}
                        style={({ pressed }) => [styles.btnLogout, pressed && styles.btnPressed]}
                    >
                        <Text style={styles.btnLogoutText}>Cerrar sesión</Text>
                    </Pressable>
                ),
                tabBarStyle: styles.tabBar,
                tabBarActiveTintColor: "#5EEAD4",
                tabBarInactiveTintColor: "#8FA8CC",
                tabBarLabelStyle: styles.tabLabel,
            }}
        >
            <Tabs.Screen
                name="index"
                options={{ title: "Inicio", tabBarIcon: () => <IconHome /> }}
            />
            <Tabs.Screen
                name="users"
                options={{ title: "Usuarios", tabBarIcon: () => <IconUsers /> }}
            />
            <Tabs.Screen
                name="category"
                options={{ title: "Categorias", tabBarIcon: () => <IconCategory /> }}
            />
            <Tabs.Screen
                name="countries"
                options={{ title: "Paises", tabBarIcon: () => <IconCountries /> }}
            />
            <Tabs.Screen
                name="products"
                options={{ title: "Productos", tabBarIcon: () => <IconProducts /> }}
            />
        </Tabs>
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

    // Botón cerrar sesión
    btnLogout: {
        marginRight: 15,
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: "#EF4444",
        backgroundColor: "#FFFFFF",
    },
    btnPressed: {
        opacity: 0.8,
    },
    btnLogoutText: {
        color: "#EF4444",
        fontWeight: "900",
        fontSize: 11,
        letterSpacing: 2,
        textTransform: "uppercase",
    },

    // Navbar
    tabBar: {
        backgroundColor: "#0E2F44",
        borderTopWidth: 3,
        borderTopColor: "#38BDF8",
        height: 64,
        paddingBottom: 8,
        paddingTop: 6,
    },
    tabLabel: {
        fontSize: 10,
        fontWeight: "800",
        letterSpacing: 1,
        textTransform: "uppercase",
    },
})