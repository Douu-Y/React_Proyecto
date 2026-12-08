import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function CardCategory({ id, name, description, image, FunctionDelete, FunctionEdit }) {

    // Mandamos los datos de la categoría al padre para llenar el formulario
    const editCategory = () => {
        FunctionEdit({ id, name, description, image })
    }

    return (
        <View style={styles.card}>
            <Image
                style={styles.img}
                source={{ uri: image }}
            />
            <View style={styles.info}>
                <Text style={styles.label}>Categoria:</Text>
                <Text style={styles.value}>{name}</Text>
                <Text style={styles.label}>Descripcion:</Text>
                <Text style={styles.valueSmall}>{description}</Text>

                <View style={styles.actions}>
                    <Pressable style={styles.btnDeleteWrap} onPress={() => FunctionDelete(id)}>
                        <Text style={styles.btnDelete}>Eliminar</Text>
                    </Pressable>
                    <Pressable style={styles.btnEditWrap} onPress={editCategory}>
                        <Text style={styles.btnEdit}>Editar</Text>
                    </Pressable>
                </View>
            </View>
        </View>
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
    img: {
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
    valueSmall: {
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