import axios from "axios";
import { useEffect, useState } from "react";
import { FlatList, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import CardCategory from "./components/cardCategory";

export default function CategoryModule() {

    // Url base de la API
    const urlApi = process.env.EXPO_PUBLIC_URL_API;

    // Registros que vienen de la API
    const [dataList, setDataList] = useState([])

    // Abrir o cerrar el modal
    const [isVisible, setIsVisible] = useState(false)

    // null = creando, con id = editando
    const [editId, setEditId] = useState(null)

    // Datos del formulario
    const [Name, setName] = useState("")
    const [Description, setDescription] = useState("")
    const [Image, setImage] = useState("")

    // Listar
    const FunctionsDataList = async () => {
        try {
            const response = await axios.get(urlApi + "/categories")
            setDataList(response.data.data)
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        FunctionsDataList()
    }, [])

    // Eliminar
    const FunctionDelete = async (id) => {
        try {
            const response = await axios.delete(urlApi + "/categories/" + id)
            if (response.data.success) {
                FunctionsDataList()
            }
        } catch (error) {
            console.error(error)
        }
    }

    // Abrir el modal con los datos para editar
    const FunctionEdit = (category) => {
        setEditId(category.id)
        setName(category.name)
        setDescription(category.description)
        setImage(category.image)
        setIsVisible(true)
    }

    // Abrir el modal vacío para crear
    const openNew = () => {
        setEditId(null)
        setName("")
        setDescription("")
        setImage("")
        setIsVisible(true)
    }

    // Guardar: crea o actualiza según editId
    const saveData = async () => {
        try {
            const body = { name: Name, description: Description, image: Image }
            let response

            if (editId) {
                response = await axios.put(urlApi + "/categories/" + editId, body)
            } else {
                response = await axios.post(urlApi + "/categories", body)
            }

            if (response.data.success) {
                FunctionsDataList()
            }
            setIsVisible(false)
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <View style={styles.container}>
            <Pressable onPress={openNew} style={styles.btnOpenModal}>
                <Text style={styles.textBtnOpenModal}>Nuevo</Text>
            </Pressable>

            <ScrollView>
                <View style={styles.cardList}>
                    <FlatList
                        data={dataList}
                        keyExtractor={(item) => item._id}
                        renderItem={({ item }) => (
                            <CardCategory
                                id={item._id}
                                name={item.name}
                                description={item.description}
                                image={item.image}
                                FunctionDelete={FunctionDelete}
                                FunctionEdit={FunctionEdit}
                            />
                        )}
                    />
                </View>
            </ScrollView>

            {/* Modal */}
            <Modal visible={isVisible} animationType="slide">
                <View style={styles.headerModal}>
                    <Text style={styles.TextheaderModal}>
                        {editId ? "Editar Categoria" : "Nueva Categoria"}
                    </Text>
                    <Pressable onPress={() => setIsVisible(false)} style={styles.btnCloseModal}>
                        <Text style={styles.TextheaderModal}>X</Text>
                    </Pressable>
                </View>

                <View style={styles.bodyModal}>
                    <Text style={styles.label}>Nombre</Text>
                    <TextInput
                        style={styles.textInputs}
                        value={Name}
                        onChangeText={setName}
                        placeholder="Nombre de la categoria"
                    />
                    <Text style={styles.label}>Descripcion</Text>
                    <TextInput
                        style={styles.textInputs}
                        value={Description}
                        onChangeText={setDescription}
                        placeholder="Descripcion de la categoria"
                    />
                    <Text style={styles.label}>Imagen</Text>
                    <TextInput
                        style={styles.textInputs}
                        value={Image}
                        onChangeText={setImage}
                        placeholder="Url de la imagen"
                    />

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