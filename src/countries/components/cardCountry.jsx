import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function CardCountry({ id, flag, name, code, image, FunctionDelete, FunctionEdit }) {

    const deleteId = (id) => {
        FunctionDelete(id)
    }

    // Enviamos los datos del pais al padre para llenar el formulario
    const editCountry = () => {
        FunctionEdit({ id, name, code, flag, image })
    }

    return (
        <ScrollView>

            <View style={styles.card}>
                <Image
                    style={styles.imgFlag}
                    source={{ uri: image }}
                />
                <View style={styles.info}>

                    <Text style={styles.label}>Pais:</Text>
                    <Text style={styles.value}>{name}</Text>
                    <Text style={styles.label}>Bandera:</Text>
                    <Text style={styles.valueFlag}>{flag}</Text>

                    <View style={styles.actions}>
                        <Pressable
                            style={styles.btnDeleteWrap}
                            onPress={() => deleteId(id)}
                        >
                            <Text style={styles.btnDelete}>Eliminar</Text>
                        </Pressable>

                        <Pressable
                            style={styles.btnEditWrap}
                            onPress={editCountry}
                        >
                            <Text style={styles.btnEdit}>Editar</Text>
                        </Pressable>
                    </View>
                </View>
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#E6FFFB',
        borderRadius: 20,
        borderWidth: 2,
        borderColor: '#0E2F44',
        borderBottomWidth: 5,
        marginTop: 10,
        padding: 12,
        flexDirection: 'row',
        alignItems: 'stretch',
        gap: 16
    },

    imgFlag: {
        width: 110,
        minHeight: 130,
        borderRadius: 14,
        borderWidth: 3,
        borderColor: '#38BDF8',
        backgroundColor: '#A7F0E3'
    },

    info: {
        flex: 1
    },

    label: {
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 2,
        textTransform: 'uppercase',
        color: '#14B8A6',
        marginTop: 4
    },

    value: {
        fontSize: 18,
        fontWeight: '900',
        color: '#0E2F44'
    },

    valueFlag: {
        fontSize: 14,
        fontWeight: '700',
        color: '#16405A'
    },

    actions: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 12
    },

    btnDeleteWrap: {
        flex: 1,
        height: 36,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#EF4444',
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center'
    },

    btnEditWrap: {
        flex: 1,
        height: 36,
        borderRadius: 12,
        backgroundColor: '#0E2F44',
        borderBottomWidth: 4,
        borderBottomColor: '#38BDF8',
        justifyContent: 'center',
        alignItems: 'center'
    },

    btnDelete: {
        color: '#EF4444',
        fontWeight: '900',
        fontSize: 12,
        letterSpacing: 2,
        textTransform: 'uppercase'
    },

    btnEdit: {
        color: '#5EEAD4',
        fontWeight: '900',
        fontSize: 12,
        letterSpacing: 2,
        textTransform: 'uppercase'
    }
})