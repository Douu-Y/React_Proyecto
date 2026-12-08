import { Pressable, StyleSheet, Text, View } from "react-native";

export default function CardUser({ id, name, email, phone, role, FunctionDelete, FunctionEdit }) {

    const editUser = () => {
        FunctionEdit({ id, name, email, phone, role })
    }

    return (
        <View style={styles.card}>
            <View>
                <Text style={styles.label}>Nombre:</Text>
                <Text style={styles.value}>{name}</Text>
                <Text style={styles.label}>Correo:</Text>
                <Text style={styles.valueSmall}>{email}</Text>
                <Text style={styles.label}>Telefono:</Text>
                <Text style={styles.valueSmall}>{phone}</Text>
                <Text style={styles.label}>Rol:</Text>
                <Text style={styles.valueRole}>{role}</Text>

                <View style={styles.actions}>
                    <Pressable style={styles.btnDeleteWrap} onPress={() => FunctionDelete(id)}>
                        <Text style={styles.btnDelete}>Eliminar</Text>
                    </Pressable>
                    <Pressable style={styles.btnEditWrap} onPress={editUser}>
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
        padding: 16,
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
    valueRole: {
        alignSelf: 'flex-start',
        marginTop: 2,
        paddingVertical: 3,
        paddingHorizontal: 12,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: '#0E2F44',
        color: '#5EEAD4',
        fontSize: 12,
        fontWeight: '800',
        letterSpacing: 1,
        textTransform: 'uppercase'
    },
    actions: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 14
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