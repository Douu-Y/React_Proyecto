// import { useState } from 'react';
// import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
// import { StatusBar } from 'expo-status-bar';
// import ModalClientes from './components/clientes';
// import ModalUsuarios from './components/usuarios';

// export default function App() {
//   const [verClientes, setVerClientes] = useState(false);
//   const [verUsuarios, setVerUsuarios] = useState(false);

//   return (
//     <View style={styles.container}>
//       <StatusBar style="dark" />

//       <View style={styles.header}>
//         <Image source={require('./assets/Ijichi Nijika icon.jpg')} style={styles.logo} />
//         <Text style={styles.titulo}>Panel de control</Text>
//       </View>

//       <View style={styles.botones}>
//         <Pressable
//           style={[styles.boton, { backgroundColor: '#E0FFFF' }]}
//           onPress={() => setVerClientes(true)}
//         >
//           <Text style={styles.textoBoton}>Clientes</Text>
//         </Pressable>

//         <Pressable
//           style={[styles.boton, { backgroundColor: '#E0FFFF' }]}
//           onPress={() => setVerUsuarios(true)}
//         >
//           <Text style={styles.textoBoton}>Usuarios</Text>
//         </Pressable>
//       </View>

//       <ModalClientes visible={verClientes} onClose={() => setVerClientes(false)} />
//       <ModalUsuarios visible={verUsuarios} onClose={() => setVerUsuarios(false)} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F8FAFC',
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     height: 90,
//     paddingHorizontal: 30,
//     backgroundColor: '#7FFFD4',
//   },
//   logo: {
//     width: 70,
//     height: 70,
//     borderRadius: 35,
//   },
//   titulo: {
//     fontSize: 30,
//     fontWeight: 'bold',
//     marginLeft: 15,
//   },
//   botones: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 10,
//     gap: 10,
//   },
//   boton: {
//     flex: 1,
//     height: 200,
//     borderRadius: 20,
//     borderWidth: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   textoBoton: {
//     fontSize: 26,
//     fontWeight: 'bold',
//   },
// });