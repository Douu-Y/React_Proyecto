import { StyleSheet, Text, View } from "react-native"
import { AuthSession } from "../context/authProvider"

export default function Home() {
    const { isSession } = AuthSession()

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.welcome}>Bienvenido</Text>
                <Text style={styles.name}>{isSession?.name}</Text>

                <View style={styles.divider} />

                <Text style={styles.text}>
                    Gestiona usuarios, categorías, países y productos desde un solo lugar. Usa las pestañas de abajo para ir a cada sección.
                </Text>
            </View>

            {/* <Text style={styles.sectionTitle}>Secciones</Text>
            <View style={styles.grid}>
                <View style={styles.item}>
                    <Text style={styles.itemText}>Usuarios</Text>
                </View>
                <View style={styles.item}>
                    <Text style={styles.itemText}>Categorias</Text>
                </View>
                <View style={styles.item}>
                    <Text style={styles.itemText}>Paises</Text>
                </View>
                <View style={styles.item}>
                    <Text style={styles.itemText}>Productos</Text>
                </View>
            </View> */}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#A7F0E3",
    },
    card: {
        padding: 24,
        borderRadius: 24,
        backgroundColor: "#0E2F44",
        borderWidth: 3,
        borderColor: "#38BDF8",
    },
    welcome: {
        fontSize: 14,
        fontWeight: "800",
        letterSpacing: 3,
        textTransform: "uppercase",
        color: "#5EEAD4",
    },
    name: {
        fontSize: 28,
        fontWeight: "900",
        color: "#E6FFFB",
        marginTop: 4,
    },
    divider: {
        height: 2,
        backgroundColor: "#38BDF8",
        marginVertical: 16,
    },
    text: {
        fontSize: 14,
        lineHeight: 22,
        color: "#BFE9F5",
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: "800",
        letterSpacing: 2,
        textTransform: "uppercase",
        color: "#0E2F44",
        marginTop: 28,
        marginBottom: 10,
    },
    grid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
    },
    item: {
        width: "48%",
        height: 70,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: "#0E2F44",
        borderBottomWidth: 5,
        backgroundColor: "#E6FFFB",
        justifyContent: "center",
        alignItems: "center",
    },
    itemText: {
        fontSize: 13,
        fontWeight: "900",
        letterSpacing: 2,
        textTransform: "uppercase",
        color: "#0E2F44",
    },
})