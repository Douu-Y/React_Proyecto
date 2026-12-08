import axios from "axios";
import { useEffect, useState } from "react";
import { FlatList, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import CardCountry from "./components/cardCountry";

export default function CountriesModule() {

    // Constante para obtener la url base de la API
    const urlApi = process.env.EXPO_PUBLIC_URL_API;

    // Constante global para guardar los registros de la api
    const [dataList, setDataList] = useState([])

    // Constante para abrir o cerrar el modal
    const [isVisible, setIsVisible] = useState(false)

    // null = creando un pais nuevo, con id = editando ese pais
    const [editId, setEditId] = useState(null)

    // Constantes para guardar los datos del formulario
    const [Name, setName] = useState("")
    const [Code, setCode] = useState("")
    const [Flag, setFlag] = useState("")
    const [Image, setImage] = useState("")

    // Función para listar los datos
    const FunctionsDataList = async () => {
        try {
            const response = await axios.get(urlApi + "/countries")
            console.log(response)
            setDataList(response.data.data)
        } catch (error) {
            console.error(error)
        }
    }

    // Renderización de funciones automaticas
    useEffect(() => {
        FunctionsDataList()
    }, [])

    // Funcion para eliminar
    const FunctionDelete = async (id) => {
        try {
            const response = await axios.delete(urlApi + "/countries/" + id)
            console.log(response)
            if (response.data.success) {
                FunctionsDataList()
            }
        } catch (error) {
            console.error(error)
        }
    }

    // Funcion para editar: llena el formulario con los datos del pais y abre el modal
    const FunctionEdit = (country) => {
        setEditId(country.id)
        setName(country.name)
        setCode(country.code)
        setFlag(country.flag)
        setImage(country.image)
        setIsVisible(true)
    }

    // Funcion para crear: limpia el formulario y abre el modal
    const openNew = () => {
        setEditId(null)
        setName("")
        setCode("")
        setFlag("")
        setImage("")
        setIsVisible(true)
    }

    // Funcion para guardar los datos del pais (crea o actualiza segun editId)
    const saveDataCuntry = async () => {
        try {
            const body = { name: Name, code: Code, flag: Flag, image: Image }
            let response

            if (editId) {
                // Si hay id, se actualiza
                response = await axios.put(urlApi + "/countries/" + editId, body)
            } else {
                // Si no hay id, se crea
                response = await axios.post(urlApi + "/countries", body)
            }

            console.log(response)
            if (response.data.success) {
                FunctionsDataList()
            }

            setIsVisible(false)
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <View style={{ flex: 1 }}>
            <Pressable
                onPress={openNew}
                style={styles.btnOpenModal}>
                <Text style={styles.textBtnOpenModal}>Nuevo</Text>
            </Pressable>
            <ScrollView>
                <View style={styles.cardCliet}>

                    <FlatList
                        data={dataList}
                        keyExtractor={(item) => item._id}
                        renderItem={({ item }) => (
                            <CardCountry
                                id={item._id}
                                flag={item.flag}
                                name={item.name}
                                code={item.code}
                                image={item.image}
                                FunctionDelete={FunctionDelete}
                                FunctionEdit={FunctionEdit}
                            />
                        )}
                    >

                    </FlatList>
                </View>
            </ScrollView>

            {/* Modal */}
            <Modal
                visible={isVisible}
                animationType="slide"
            >
                <View style={styles.headerModal}>
                    <Text style={styles.TextheaderModal}>
                        {editId ? "Editar Pais" : "Nuevo Pais"}
                    </Text>
                    <Pressable
                        onPress={() => setIsVisible(false)}
                        style={styles.btnCloseModal}>
                        <Text style={styles.TextheaderModal}>X</Text>
                    </Pressable>
                </View>
                <View style={styles.bodyModal}>

                    <Text style={styles.label}>Nombre</Text>
                    <TextInput
                        style={styles.textInputs}
                        value={Name}
                        onChangeText={setName}
                        placeholder="Nombre del Pais"
                    />
                    <Text style={styles.label}>Codigo</Text>
                    <TextInput
                        style={styles.textInputs}
                        value={Code}
                        onChangeText={setCode}
                        placeholder="Codigo del Pais"
                    />
                    <Text style={styles.label}>Bandera</Text>
                    <TextInput
                        style={styles.textInputs}
                        value={Flag}
                        onChangeText={setFlag}
                        placeholder="Bandera del Pais"
                    />
                    <Text style={styles.label}>Imagen</Text>
                    <TextInput
                        style={styles.textInputs}
                        value={Image}
                        onChangeText={setImage}
                        placeholder="Url de la imagen del Pais"
                    />

                    <Pressable
                        onPress={saveDataCuntry}
                        style={styles.btnSaveData}>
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

    // Estilos de las card
    cardCliet: {
        padding: 15,
        paddingBottom: 80,
    },

    // Estilos del boton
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