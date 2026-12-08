import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function CardProduct({ id, name, description, price, image, available, country, category, FunctionDelete, FunctionEdit }) {

    // Si la imagen no carga, también se muestra el aviso
    const [imgError, setImgError] = useState(false)

    // Enviamos los datos del producto al padre para llenar el formulario
    // country y category llegan como objetos, por eso se guarda el _id de cada uno
    const editProduct = () => {
        FunctionEdit({
            id,
            name,
            description,
            price,
            image,
            available,
            country: country?._id,
            category: category?._id
        })
    }

    return (
        <View style={styles.card}>
            <View style={styles.imgBox}>
                {image && !imgError ? (
                    <Image
                        style={styles.img}
                        source={{ uri: image }}
                        resizeMode="cover"
                        onError={() => setImgError(true)}
                    />
                ) : (
                    <Text style={styles.imgEmpty}>Imagen no disponible</Text>
                )}
            </View>

            <View style={styles.info}>
                {/* Nombre */}
                <Text style={styles.label}>Producto:</Text>
                <Text style={styles.value}>{name}</Text>

                <View style={styles.divider} />

                {/* Precio y disponibilidad */}
                <View style={styles.rowBetween}>
                    <View style={styles.col}>
                        <Text style={styles.label}>Precio:</Text>
                        <Text style={styles.valuePrice}>{price}</Text>
                    </View>
                    <View style={styles.colEnd}>
                        <Text style={styles.label}>Disponible:</Text>
                        <Text style={[styles.pill, available ? styles.pillYes : styles.pillNo]}>
                            {available ? "Si" : "No"}
                        </Text>
                    </View>
                </View>

                <View style={styles.divider} />

                {/* Descripcion */}
                <Text style={styles.label}>Descripcion:</Text>
                <Text style={styles.valueSmall}>{description}</Text>

                <View style={styles.divider} />

                {/* Pais y categoria */}
                <View style={styles.rowBetween}>
                    <View style={styles.col}>
                        <Text style={styles.label}>Pais:</Text>
                        <Text style={styles.valueSmall}>{country?.name}</Text>
                    </View>
                    <View style={styles.col}>
                        <Text style={styles.label}>Categoria:</Text>
                        <Text style={styles.valueSmall}>{category?.name}</Text>
                    </View>
                </View>

                {/* Botones */}
                <View style={styles.actions}>
                    <Pressable style={styles.btnDeleteWrap} onPress={() => FunctionDelete(id)}>
                        <Text style={styles.btnDelete}>Eliminar</Text>
                    </Pressable>
                    <Pressable style={styles.btnEditWrap} onPress={editProduct}>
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
    imgBox: {
        width: 120,
        minHeight: 240,
        borderRadius: 14,
        borderWidth: 3,
        borderColor: '#38BDF8',
        backgroundColor: '#A7F0E3',
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center'
    },
    img: {
        ...StyleSheet.absoluteFillObject
    },
    imgEmpty: {
        paddingHorizontal: 8,
        textAlign: 'center',
        fontSize: 11,
        fontWeight: '800',
        letterSpacing: 1,
        textTransform: 'uppercase',
        color: '#16405A'
    },
    info: {
        flex: 1
    },
    divider: {
        height: 1.5,
        backgroundColor: '#A7F0E3',
        marginVertical: 8
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: 12
    },
    col: {
        flex: 1
    },
    colEnd: {
        alignItems: 'flex-end'
    },
    label: {
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 2,
        textTransform: 'uppercase',
        color: '#14B8A6',
        marginBottom: 2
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
    valuePrice: {
        fontSize: 20,
        fontWeight: '900',
        color: '#0E7490'
    },
    pill: {
        paddingVertical: 3,
        paddingHorizontal: 14,
        borderRadius: 12,
        overflow: 'hidden',
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 1,
        textTransform: 'uppercase'
    },
    pillYes: {
        backgroundColor: '#0E2F44',
        color: '#5EEAD4'
    },
    pillNo: {
        backgroundColor: '#FEE2E2',
        color: '#EF4444'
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