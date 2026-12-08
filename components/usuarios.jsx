import { useState, useEffect } from 'react';
import { Modal, View, Text, FlatList, Pressable, TextInput, Alert, Platform, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Tarjeta from './tarjetas';

const CLAVE = '@usuarios';

export default function ModalUsuarios({ visible, onClose }) {
const [lista, setLista] = useState([]);
const [formVisible, setFormVisible] = useState(false);
const [editandoId, setEditandoId] = useState(null);
const [nombre, setNombre] = useState('');
const [correo, setCorreo] = useState('');
const [edad, setEdad] = useState('');

useEffect(() => {
    const cargar = async () => {
    const guardado = await AsyncStorage.getItem(CLAVE);
    if (guardado) setLista(JSON.parse(guardado));
    };
    cargar();
}, []);

const persistir = async (nuevaLista) => {
    setLista(nuevaLista);
    await AsyncStorage.setItem(CLAVE, JSON.stringify(nuevaLista));
};

const limpiarForm = () => {
    setEditandoId(null);
    setNombre('');
    setCorreo('');
    setEdad('');
};

const abrirNuevo = () => {
    limpiarForm();
    setFormVisible(true);
};

const abrirEditar = (usuario) => {
    setEditandoId(usuario.id);
    setNombre(usuario.nombre);
    setCorreo(usuario.correo);
    setEdad(usuario.edad);
    setFormVisible(true);
};

const guardar = async () => {
    if (!nombre.trim()) return;

    if (editandoId) {
    await persistir(
        lista.map((u) =>
        u.id === editandoId ? { ...u, nombre, correo, edad } : u
        )
    );
    } else {
    await persistir([
        ...lista,
        { id: Date.now().toString(), nombre, correo, edad },
    ]);
    }

    limpiarForm();
    setFormVisible(false);
};

const eliminar = (id) => {
    const borrar = () => persistir(lista.filter((u) => u.id !== id));

    if (Platform.OS === 'web') {
    if (window.confirm('¿Seguro que quieres eliminar este usuario?')) borrar();
    return;
    }

    Alert.alert('Eliminar', '¿Seguro que quieres eliminar este usuario?', [
    { text: 'Cancelar', style: 'cancel' },
    { text: 'Eliminar', style: 'destructive', onPress: borrar },
    ]);
};

return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
    <View style={styles.contenedor}>
        <View style={styles.header}>
        <Text style={styles.titulo}>Usuarios</Text>
        <Pressable style={styles.btnCerrar} onPress={onClose}>
            <Text style={styles.textoCerrar}>-</Text>
        </Pressable>
        </View>

        <View style={styles.lista}>
        <FlatList
            data={lista}
            keyExtractor={(item) => item.id}
            ListEmptyComponent={<Text style={styles.vacio}>No hay usuarios todavía</Text>}
            renderItem={({ item }) => (
            <Tarjeta
                datos={[
                ['Nombre', item.nombre],
                ['Correo', item.correo],
                ['Edad', item.edad],
                ]}
                onEdit={() => abrirEditar(item)}
                onDelete={() => eliminar(item.id)}
            />
            )}
        />
        </View>

        <Pressable style={styles.btnFlotante} onPress={abrirNuevo}>
        <Text style={styles.textoFlotante}>+</Text>
        </Pressable>

        <Modal
        visible={formVisible}
        animationType="slide"
        onRequestClose={() => setFormVisible(false)}
        >
        <View style={styles.contenedor}>
            <View style={styles.header}>
            <Text style={styles.titulo}>{editandoId ? 'Editar' : 'Registro'}</Text>
            <Pressable style={styles.btnCerrar} onPress={() => setFormVisible(false)}>
                <Text style={styles.textoCerrar}>-</Text>
            </Pressable>
            </View>

            <View style={styles.form}>
            <View style={styles.campo}>
                <Text>Nombre:</Text>
                <TextInput
                style={styles.input}
                placeholder="Nombre"
                value={nombre}
                onChangeText={setNombre}
                />
            </View>

            <View style={styles.campo}>
                <Text>Edad:</Text>
                <TextInput
                style={styles.input}
                placeholder="Edad"
                keyboardType="numeric"
                value={edad}
                onChangeText={setEdad}
                />
            </View>

            <View style={styles.campo}>
                <Text>Correo:</Text>
                <TextInput
                style={styles.input}
                placeholder="Correo"
                keyboardType="email-address"
                autoCapitalize="none"
                value={correo}
                onChangeText={setCorreo}
                />
            </View>

            <Pressable style={styles.btnGuardar} onPress={guardar}>
                <Text>GUARDAR DATOS</Text>
            </Pressable>
            </View>
        </View>
        </Modal>
    </View>
    </Modal>
);
}

const styles = StyleSheet.create({
contenedor: {
    flex: 1,
    backgroundColor: '#F8FAFC',
},
header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 90,
    paddingHorizontal: 25,
    backgroundColor: '#7FFFD4',
},
titulo: {
    fontSize: 30,
    fontWeight: 'bold',
},
btnCerrar: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
},
textoCerrar: {
    fontSize: 28,
},
lista: {
    flex: 1,
    padding: 10,
},
vacio: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 18,
},
btnFlotante: {
    position: 'absolute',
    bottom: '3%',
    right: 15,
    width: 70,
    height: 70,
    borderRadius: 40,
    backgroundColor: '#7FFFD4',
    justifyContent: 'center',
    alignItems: 'center',
},
textoFlotante: {
    fontSize: 40,
},
form: {
    flex: 1,
    padding: 24,
},
campo: {
    marginTop: 24,
},
input: {
    height: 40,
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 8,
    paddingLeft: 8,
},
btnGuardar: {
    position: 'absolute',
    bottom: 25,
    alignSelf: 'center',
    width: '45%',
    height: 40,
    borderRadius: 40,
    backgroundColor: '#7FFFD4',
    justifyContent: 'center',
    alignItems: 'center',
},
});