import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function Tarjeta({ datos, onEdit, onDelete }) {
return (
    <View style={styles.card}>
    {datos.map(([etiqueta, valor]) => (
        <Text key={etiqueta} style={styles.texto}>
        {etiqueta}: {valor}
        </Text>
    ))}

    <View style={styles.acciones}>
        <Pressable style={[styles.btn, { backgroundColor: '#7FFFD4' }]} onPress={onEdit}>
        <Text>Editar</Text>
        </Pressable>
        <Pressable style={[styles.btn, { backgroundColor: '#FF9E9E' }]} onPress={onDelete}>
        <Text>Eliminar</Text>
        </Pressable>
    </View>
    </View>
);
}

const styles = StyleSheet.create({
card: {
    backgroundColor: '#E0FFFF',
    gap: 4,
    marginTop: 10,
    borderRadius: 10,
    padding: 15,
    borderWidth: 1,
    borderColor: '#000000',
},
texto: {
    fontSize: 18,
},
acciones: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
},
btn: {
    flex: 1,
    height: 35,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
},
});