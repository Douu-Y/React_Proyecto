import axios from "axios";
import { useEffect, useState } from "react";
import { FlatList, Modal, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import CardProduct from "../products/components/cardProducts";

export default function ProductsModule() {

    // Url base de la API
    const urlApi = process.env.EXPO_PUBLIC_URL_API;

    // Registros que vienen de la API
    const [dataList, setDataList] = useState([])

    // Listas para escoger el pais y la categoria en el formulario
    const [countries, setCountries] = useState([])
    const [categories, setCategories] = useState([])

    // Abrir o cerrar el modal
    const [isVisible, setIsVisible] = useState(false)

    // null = creando un producto nuevo, con id = editando ese producto
    const [editId, setEditId] = useState(null)

    // Datos del formulario
    const [Name, setName] = useState("")
    const [Description, setDescription] = useState("")
    const [Price, setPrice] = useState("")
    const [Image, setImage] = useState("")
    const [Available, setAvailable] = useState(true)
    const [Country, setCountry] = useState("")     // aqui va el _id del pais
    const [Category, setCategory] = useState("")   // aqui va el _id de la categoria

    // Listar productos
    const FunctionsDataList = async () => {
        try {
            const response = await axios.get(urlApi + "/products")
            setDataList(response.data.data)
        } catch (error) {
            console.error(error)
        }
    }

    // Listar paises y categorias para el formulario
    const FunctionsOptionsList = async () => {
        try {
            const resCountries = await axios.get(urlApi + "/countries")
            setCountries(resCountries.data.data)
            const resCategories = await axios.get(urlApi + "/categories")
            setCategories(resCategories.data.data)
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        FunctionsDataList()
        FunctionsOptionsList()
    }, [])

    // Eliminar
    const FunctionDelete = async (id) => {
        try {
            const response = await axios.delete(urlApi + "/products/" + id)
            if (response.data.success) {
                FunctionsDataList()
            }
        } catch (error) {
            console.error(error)
        }
    }

    // Editar: llena el formulario con los datos del producto y abre el modal
    const FunctionEdit = (product) => {
        setEditId(product.id)
        setName(product.name)
        setDescription(product.description)
        setPrice(String(product.price))
        setImage(product.image)
        setAvailable(product.available)
        setCountry(product.country)
        setCategory(product.category)
        setIsVisible(true)
    }

    // Crear: limpia el formulario y abre el modal
    const openNew = () => {
        setEditId(null)
        setName("")
        setDescription("")
        setPrice("")
        setImage("")
        setAvailable(true)
        setCountry("")
        setCategory("")
        setIsVisible(true)
    }

    // Guardar: crea o actualiza segun editId
    const saveData = async () => {
        try {
            const body = {
                name: Name,
                description: Description,
                price: Number(Price),   // la API espera un numero, no texto
                image: Image,
                available: Available,
                country: Country,
                category: Category
            }
            let response

            if (editId) {
                response = await axios.put(urlApi + "/products/" + editId, body)
            } else {
                response = await axios.post(urlApi + "/products", body)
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
            <Pressable
                onPress={openNew}
                style={styles.btnOpenModal}>
                <Text style={styles.textBtnOpenModal}>Nuevo</Text>
            </Pressable>

            <FlatList
                data={dataList}
                keyExtractor={(item) => item._id}
                contentContainerStyle={styles.cardCliet}
                renderItem={({ item }) => (
                    <CardProduct
                        id={item._id}
                        name={item.name}
                        description={item.description}
                        price={item.price}
                        image={item.image}
                        available={item.available}
                        country={item.country}
                        category={item.category}
                        FunctionDelete={FunctionDelete}
                        FunctionEdit={FunctionEdit}
                    />
                )}
            />

            {/* Modal */}
            <Modal
                visible={isVisible}
                animationType="slide"
            >
                <View style={styles.headerModal}>
                    <Text style={styles.TextheaderModal}>
                        {editId ? "Editar Producto" : "Nuevo Producto"}
                    </Text>
                    <Pressable
                        onPress={() => setIsVisible(false)}
                        style={styles.btnCloseModal}>
                        <Text style={styles.TextheaderModal}>X</Text>
                    </Pressable>
                </View>

                {/* ScrollView porque el formulario es largo */}
                <ScrollView style={styles.bodyModal}>

                    <Text style={styles.label}>Nombre</Text>
                    <TextInput
                        style={styles.textInputs}
                        value={Name}
                        onChangeText={setName}
                        placeholder="Nombre del producto"
                    />
                    <Text style={styles.label}>Descripcion</Text>
                    <TextInput
                        style={styles.textInputs}
                        value={Description}
                        onChangeText={setDescription}
                        placeholder="Descripcion del producto"
                    />
                    <Text style={styles.label}>Precio</Text>
                    <TextInput
                        style={styles.textInputs}
                        value={Price}
                        onChangeText={setPrice}
                        placeholder="Precio del producto"
                        keyboardType="numeric"
                    />
                    <Text style={styles.label}>Imagen</Text>
                    <TextInput
                        style={styles.textInputs}
                        value={Image}
                        onChangeText={setImage}
                        placeholder="Url de la imagen"
                    />

                    <Text style={styles.label}>Disponible</Text>
                    <Switch
                        value={Available}
                        onValueChange={setAvailable}
                        trackColor={{ false: '#8FA8CC', true: '#14B8A6' }}
                        thumbColor={Available ? '#0E2F44' : '#E6FFFB'}
                    />

                    {/* Opciones de pais: se marca la que coincide con el _id guardado */}
                    <Text style={styles.label}>Pais</Text>
                    <View style={styles.options}>
                        {countries.map((c) => (
                            <Pressable
                                key={c._id}
                                onPress={() => setCountry(c._id)}
                                style={[styles.option, Country === c._id && styles.optionSelected]}>
                                <Text style={[styles.optionText, Country === c._id && styles.optionTextSelected]}>{c.name}</Text>
                            </Pressable>
                        ))}
                    </View>

                    {/* Opciones de categoria */}
                    <Text style={styles.label}>Categoria</Text>
                    <View style={styles.options}>
                        {categories.map((c) => (
                            <Pressable
                                key={c._id}
                                onPress={() => setCategory(c._id)}
                                style={[styles.option, Category === c._id && styles.optionSelected]}>
                                <Text style={[styles.optionText, Category === c._id && styles.optionTextSelected]}>{c.name}</Text>
                            </Pressable>
                        ))}
                    </View>

                    <Pressable
                        onPress={saveData}
                        style={styles.btnSaveData}>
                        <Text style={styles.TextSaveModal}>
                            {editId ? "ACTUALIZAR DATOS" : "GUARDAR DATOS"}
                        </Text>
                    </Pressable>

                </ScrollView>

            </Modal>
        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#A7F0E3'
    },

    // Estilos de la lista de tarjetas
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
        marginBottom: 40,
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
    },

    // Opciones de pais y categoria
    options: {
        flexDirection: 'row',
        flexWrap: 'wrap',   // si no caben en una fila, pasan a la siguiente
        gap: 8,
    },
    option: {
        backgroundColor: '#E6FFFB',
        paddingHorizontal: 14,
        paddingVertical: 9,
        borderRadius: 14,
        borderWidth: 2,
        borderColor: '#38BDF8',
    },
    optionText: {
        color: '#0E2F44',
        fontWeight: '700',
    },
    optionSelected: {
        backgroundColor: '#0E2F44',
        borderColor: '#5EEAD4',
    },
    optionTextSelected: {
        color: '#5EEAD4',
    }

})