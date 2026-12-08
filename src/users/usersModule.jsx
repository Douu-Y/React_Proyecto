import axios from "axios";
import { useEffect, useState } from "react";
import { Alert, FlatList, Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import CardUser from "./components/cardUser";

// Solo "cliente" está confirmado en tu Swagger. Si tu enum tiene más valores, agrégalos aquí.
const ROLES = ["cliente", "admin"]

export default function UsersModule() {

    const urlApi = process.env.EXPO_PUBLIC_URL_API;

    const [dataList, setDataList] = useState([])
    const [isVisible, setIsVisible] = useState(false)
    const [editId, setEditId] = useState(null)

    // Datos del formulario
    const [Name, setName] = useState("")
    const [Email, setEmail] = useState("")
    const [Phone, setPhone] = useState("")
    const [Password, setPassword] = useState("")
    const [Role, setRole] = useState(ROLES[0])

    const FunctionsDataList = async () => {
        try {
            const response = await axios.get(urlApi + "/users")
            setDataList(response.data.data)
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        FunctionsDataList()
    }, [])

    const FunctionDelete = async (id) => {
        try {
            const response = await axios.delete(urlApi + "/users/" + id)
            if (response.data.success) {
                FunctionsDataList()
            }
        } catch (error) {
            console.error(error)
        }
    }

    const FunctionEdit = (user) => {
        setEditId(user._id ?? user.id)
        setName(user.name)
        setEmail(user.email)
        setPhone(user.phone)
        setPassword("")
        setRole(user.role || ROLES[0])
        setIsVisible(true)
    }

    const openNew = () => {
        setEditId(null)
        setName("")
        setEmail("")
        setPhone("")
        setPassword("")
        setRole(ROLES[0])
        setIsVisible(true)
    }

    const saveData = async () => {
        // Validación antes de enviar
        if (!Name.trim() || !Email.trim() || !Phone.trim()) {
            Alert.alert("Faltan datos", "Nombre, correo y teléfono son obligatorios")
            return
        }
        if (!editId && !Password.trim()) {
            Alert.alert("Faltan datos", "La contraseña es obligatoria")
            return
        }

        try {
            const body = {
                name: Name.trim(),
                email: Email.trim(),
                phone: Phone.trim(),
                role: Role,
            }

            // Al crear siempre se envía; al editar solo si escribiste una nueva
            if (!editId || Password.trim()) {
                body.password = Password
            }

            let response

            if (editId) {
                response = await axios.put(urlApi + "/users/" + editId, body)
            } else {
                response = await axios.post(urlApi + "/users", body)
            }

            if (response.data.success) {
                FunctionsDataList()
                setIsVisible(false)
            }
        } catch (error) {
            const serverData = error.response?.data
            console.log("Status:", error.response?.status)
            console.log("Respuesta del servidor:", JSON.stringify(serverData, null, 2))
            console.log("Método:", editId ? "PUT" : "POST", "| editId:", editId)

            Alert.alert(
                "Error al guardar",
                serverData?.message || serverData?.error || "El servidor rechazó los datos"
            )
        }
    }

    return (
        <View style={styles.container}>
            <Pressable onPress={openNew} style={styles.btnOpenModal}>
                <Text style={styles.textBtnOpenModal}>Nuevo</Text>
            </Pressable>

            <FlatList
                data={dataList}
                keyExtractor={(item) => item._id}
                contentContainerStyle={styles.cardList}
                renderItem={({ item }) => (
                    <CardUser
                        id={item._id}
                        name={item.name}
                        email={item.email}
                        phone={item.phone}
                        role={item.role}
                        FunctionDelete={FunctionDelete}
                        FunctionEdit={FunctionEdit}
                    />
                )}
            />

            <Modal visible={isVisible} animationType="slide">
                <View style={styles.headerModal}>
                    <Text style={styles.TextheaderModal}>
                        {editId ? "Editar Usuario" : "Nuevo Usuario"}
                    </Text>
                    <Pressable onPress={() => setIsVisible(false)} style={styles.btnCloseModal}>
                        <Text style={styles.TextheaderModal}>X</Text>
                    </Pressable>
                </View>

                <View style={styles.bodyModal}>
                    <Text style={styles.label}>Nombre</Text>
                    <TextInput style={styles.textInputs} value={Name} onChangeText={setName} placeholder="Nombre del usuario" />

                    <Text style={styles.label}>Correo</Text>
                    <TextInput
                        style={styles.textInputs}
                        value={Email}
                        onChangeText={setEmail}
                        placeholder="Correo del usuario"
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />

                    <Text style={styles.label}>Telefono</Text>
                    <TextInput
                        style={styles.textInputs}
                        value={Phone}
                        onChangeText={setPhone}
                        placeholder="Telefono del usuario"
                        keyboardType="phone-pad"
                    />

                    <Text style={styles.label}>
                        {editId ? "Nueva contraseña (opcional)" : "Contraseña"}
                    </Text>
                    <TextInput
                        style={styles.textInputs}
                        value={Password}
                        onChangeText={setPassword}
                        placeholder="Contraseña"
                        secureTextEntry
                        autoCapitalize="none"
                    />

                    <Text style={styles.label}>Rol</Text>
                    <View style={styles.rolesRow}>
                        {ROLES.map((r) => (
                            <Pressable
                                key={r}
                                onPress={() => setRole(r)}
                                style={[styles.roleBtn, Role === r && styles.roleBtnActive]}
                            >
                                <Text style={[styles.roleText, Role === r && styles.roleTextActive]}>
                                    {r}
                                </Text>
                            </Pressable>
                        ))}
                    </View>

                    <Pressable onPress={saveData} style={styles.btnSaveData}>
                        <Text style={styles.TextSaveModal}>
                            {editId ? "ACTUALIZAR DATOS" : "GUARDAR DATOS"}
                        </Text>
                    </Pressable>
                </View>
            </Modal>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#A7F0E3'
    },
    cardList: {
        padding: 15,
        paddingBottom: 80,
    },
    btnOpenModal: {
        backgroundColor: '#5EEAD4',
        position: 'absolute',
        bottom: 16,
        right: 20,
        zIndex: 2,
        paddingHorizontal: 22,
        borderRadius: 25,
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomWidth: 4,
        borderBottomColor: '#14B8A6',
        elevation: 6,
    },
    textBtnOpenModal: {
        fontSize: 16,
        fontWeight: '900',
        letterSpacing: 2,
        textTransform: 'uppercase',
        color: '#0E2F44'
    },
    bodyModal: {
        flex: 1,
        padding: 24,
        backgroundColor: '#A7F0E3'
    },
    headerModal: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        height: 60,
        paddingHorizontal: 20,
        backgroundColor: '#0E2F44',
        alignItems: 'center',
        borderBottomWidth: 3,
        borderBottomColor: '#38BDF8'
    },
    TextheaderModal: {
        fontSize: 20,
        fontWeight: '800',
        letterSpacing: 1,
        color: '#5EEAD4'
    },
    btnCloseModal: {
        width: 36,
        height: 36,
        borderRadius: 18,
        borderWidth: 1.5,
        borderColor: '#5EEAD4',
        justifyContent: 'center',
        alignItems: 'center'
    },
    label: {
        fontSize: 12,
        fontWeight: '800',
        letterSpacing: 2,
        textTransform: 'uppercase',
        color: '#0E2F44',
        marginTop: 14,
        marginBottom: 6
    },
    textInputs: {
        borderWidth: 2,
        borderColor: '#38BDF8',
        backgroundColor: '#E6FFFB',
        color: '#0E2F44',
        height: 50,
        borderRadius: 14,
        paddingHorizontal: 15
    },
    rolesRow: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 5
    },
    roleBtn: {
        borderWidth: 2,
        borderColor: '#38BDF8',
        backgroundColor: '#E6FFFB',
        borderRadius: 14,
        paddingVertical: 10,
        paddingHorizontal: 22
    },
    roleBtnActive: {
        backgroundColor: '#0E2F44',
        borderColor: '#5EEAD4'
    },
    roleText: {
        color: '#0E2F44',
        fontWeight: '800',
        textTransform: 'uppercase',
        letterSpacing: 1
    },
    roleTextActive: {
        color: '#5EEAD4'
    },
    btnSaveData: {
        marginTop: 30,
        backgroundColor: '#0E2F44',
        justifyContent: 'center',
        height: 52,
        alignItems: 'center',
        borderRadius: 14,
        borderBottomWidth: 4,
        borderBottomColor: '#38BDF8'
    },
    TextSaveModal: {
        color: '#5EEAD4',
        fontWeight: '900',
        letterSpacing: 3,
        fontSize: 14
    }
})