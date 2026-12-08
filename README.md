# Login desde cero en Expo Router (paso a paso)

La idea es que el login no navega a mano: el estado `isSession` decide qué pantallas existen. Si hay sesión se ven las pestañas, y si no, solo el login.

## Paso 0: Requisitos e instalación

Necesitas Expo SDK 53 o superior, porque `Stack.Protected` solo existe en las versiones nuevas de Expo Router.

```bash
npm install axios
npx expo install @react-native-async-storage/async-storage
```

- **axios:** hace la petición `POST` a tu API.
- **AsyncStorage:** guarda la sesión en el dispositivo para que no se pierda al recargar la app.

## Paso 1: Variable de entorno

Crea un archivo `.env` en la raíz del proyecto (junto a `package.json`):

```
EXPO_PUBLIC_URL_API=http://localhost:3001/api
```

- Tiene que empezar por `EXPO_PUBLIC_`, si no, Expo no la expone a la app.
- Después de crear o cambiar el `.env`, reinicia con `npx expo start -c`.
- En un celular físico, `localhost` apunta al celular, no a tu PC. Usa la IP de tu computador, por ejemplo `http://192.168.1.10:3001/api`.

## Paso 2: Estructura de carpetas

```
mi-proyecto/
├── .env
├── context/
│   └── authProvider.js
├── src/
│   └── auth/
│       └── pages/
│           └── login.jsx
└── app/
    ├── _layout.js
    ├── login.js
    └── (tabs)/
        ├── _layout.jsx
        ├── index.js
        └── ...demás pestañas
```

## Paso 3: El contexto de autenticación

**`context/authProvider.js`**

Es el cerebro del login. Guarda quién está logueado y expone tres cosas: `isSession`, `login` y `logout`.

```jsx
import AsyncStorage from "@react-native-async-storage/async-storage"
import { createContext, useContext, useEffect, useState } from "react"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    // null = no hay sesión, objeto = usuario logueado
    const [isSession, setIsSession] = useState(null)

    // Al abrir la app, revisa si había una sesión guardada
    const sessionActiveStorage = async () => {
        try {
            const response = await AsyncStorage.getItem("@session")
            if (response) {
                setIsSession(JSON.parse(response))
            }
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        sessionActiveStorage()
    }, [])

    // Guarda la sesión en memoria y en el almacenamiento
    const login = async (user) => {
        setIsSession(user)
        try {
            await AsyncStorage.setItem("@session", JSON.stringify(user))
        } catch (error) {
            console.error(error)
        }
    }

    // Borra la sesión de memoria y del almacenamiento
    const logout = async () => {
        setIsSession(null)
        try {
            await AsyncStorage.removeItem("@session")
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <AuthContext.Provider value={{ isSession, setIsSession, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

// Hook para usar el contexto en cualquier pantalla
export const AuthSession = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error("AuthSession debe usarse dentro de <AuthProvider>")
    }
    return context
}
```

Puntos clave:

- **`createContext`** crea el "canal" por donde viaja la sesión.
- **`AuthProvider`** envuelve la app. Todo lo que quede dentro puede leer `isSession`.
- **`JSON.stringify` / `JSON.parse`:** AsyncStorage solo guarda texto, así que el objeto del usuario se convierte a texto al guardar y se reconstruye al leer.
- **`AuthSession`** es un atajo para no escribir `useContext(AuthContext)` en cada archivo. Lanza un error claro si se usa fuera del provider.

## Paso 4: El layout raíz (el "guardia")

**`app/_layout.js`**

Aquí se decide qué pantallas se ven según la sesión.

```jsx
import { Stack } from "expo-router"
import { StyleSheet } from "react-native"
import { AuthProvider, AuthSession } from "../context/authProvider"

// Este es el layout real: envuelve todo con el provider
export default function Layout() {
    return (
        <AuthProvider>
            <RootLayout />
        </AuthProvider>
    )
}

// Va separado porque AuthSession() solo funciona DENTRO del provider
function RootLayout() {
    const { isSession } = AuthSession()

    return (
        <Stack>
            <Stack.Protected guard={!!isSession}>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            </Stack.Protected>
            <Stack.Protected guard={!isSession}>
                <Stack.Screen
                    name="login"
                    options={{
                        title: "Iniciar sesión",
                        // Header
                        headerStyle: styles.header,
                        headerTintColor: "#5EEAD4",
                        headerTitleStyle: styles.headerTitle,
                    }}
                />
            </Stack.Protected>
        </Stack>
    )
}

const styles = StyleSheet.create({
    // Header
    header: {
        backgroundColor: "#0E2F44",
        borderBottomWidth: 3,
        borderBottomColor: "#38BDF8",
    },
    headerTitle: {
        fontWeight: "800",
        fontSize: 18,
        letterSpacing: 1,
        textTransform: "uppercase",
    },
})
```

Cómo funciona `Stack.Protected`:

- `guard={!!isSession}`: `!!` convierte el usuario en `true` y `null` en `false`. Con sesión, `(tabs)` existe. Sin sesión, desaparece.
- `guard={!isSession}`: lo contrario para `login`.
- Cuando `isSession` cambia, Expo Router redirige solo. Por eso no necesitas `router.push` ni `router.replace`.
- **Por qué dos componentes (`Layout` y `RootLayout`):** si pusieras `AuthSession()` en el mismo componente que crea el `AuthProvider`, el contexto sería `null`. Es el error `Cannot destructure property 'isSession'` que viste antes.

## Paso 5: La ruta del login

**`app/login.js`**

`Stack.Screen name="login"` busca un archivo llamado `login` dentro de `app/`. Este archivo solo conecta con tu pantalla real:

```jsx
import LoginUserModul from "../src/auth/pages/login"

export default LoginUserModul
```

Si el nombre no coincide exactamente (`login` en minúscula), sale el warning `No route named "Login" exists`.

## Paso 6: La pantalla del login

**`src/auth/pages/login.jsx`**

```jsx
import axios from "axios"
import { useState } from "react"
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native"
import { AuthSession } from "../../../context/authProvider"

export default function LoginUserModul() {
    // Lo que escribe el usuario
    const [username, setUserName] = useState("")
    const [passwordName, setPasswordName] = useState("")

    const urlApi = process.env.EXPO_PUBLIC_URL_API

    const { login } = AuthSession()

    const accesUser = async () => {
        // No envía nada si falta algún campo
        if (!username || !passwordName) return

        try {
            const response = await axios.post(urlApi + "/auth/login", {
                email: username,
                password: passwordName,
            })

            // Si la API acepta, se guarda la sesión y el guardia cambia solo
            if (response.data.success) {
                await login(response.data.data.user)
            }
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.label}>Usuario</Text>
                <TextInput
                    style={styles.inputs}
                    value={username}
                    onChangeText={setUserName}
                    placeholder="Usuario"
                    autoCapitalize="none"
                />
                <Text style={styles.label}>Contraseña</Text>
                <TextInput
                    style={styles.inputs}
                    value={passwordName}
                    onChangeText={setPasswordName}
                    placeholder="Contraseña"
                    secureTextEntry
                />

                <Pressable onPress={accesUser} style={styles.btn}>
                    <Text style={styles.btnText}>ACCEDER</Text>
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#A7F0E3",
    },
    card: {
        width: "88%",
        maxWidth: 400,
        padding: 28,
        borderRadius: 30,
        backgroundColor: "#0E2F44",
        borderWidth: 3,
        borderColor: "#38BDF8",
    },
    label: {
        fontSize: 12,
        fontWeight: "800",
        color: "#5EEAD4",
        letterSpacing: 2,
        textTransform: "uppercase",
        marginBottom: 6,
        marginTop: 12,
    },
    inputs: {
        height: 48,
        width: "100%",
        borderRadius: 14,
        paddingHorizontal: 14,
        color: "#E6FFFB",
        backgroundColor: "#16405A",
        borderWidth: 1.5,
        borderColor: "#5EEAD4",
    },
    btn: {
        marginTop: 28,
        height: 50,
        width: "100%",
        borderRadius: 14,
        backgroundColor: "#5EEAD4",
        justifyContent: "center",
        alignItems: "center",
    },
    btnText: {
        color: "#0E2F44",
        fontWeight: "900",
        letterSpacing: 3,
        fontSize: 15,
    },
})
```

Cómo funciona:

- **Estados `username` y `passwordName`:** cada tecla actualiza el estado con `onChangeText`, y `value` lo muestra. Así React controla el campo.
- **`secureTextEntry`:** oculta la contraseña con puntos.
- **`autoCapitalize="none"`:** evita que el teclado ponga mayúscula en el correo.
- **El body del `POST`:** `{ email, password }` debe coincidir con lo que espera tu API. Si tu backend usa otros nombres de campo, cámbialos aquí.
- **`response.data.success` y `response.data.data.user`:** dependen de cómo responda tu API. Revisa en Swagger o con un `console.log(response.data)` (bórralo después, porque imprime el token).
- **Sin navegación:** `login(user)` cambia `isSession` y el `Stack.Protected` hace el resto.

## Paso 7: Las pestañas con header, navbar y cerrar sesión

**`app/(tabs)/_layout.jsx`**

```jsx
import { Tabs } from "expo-router"
import { Pressable, StyleSheet, Text } from "react-native"
import { IconProducts, IconCategory, IconCountries, IconHome, IconUsers } from "../../components/icon"
import { AuthSession } from "../../context/authProvider"

export default function TabsLayout() {
    const { logout } = AuthSession()

    return (
        <Tabs
            screenOptions={{
                // Header
                headerStyle: styles.header,
                headerTintColor: "#5EEAD4",
                headerTitleStyle: styles.headerTitle,
                headerRight: () => (
                    <Pressable
                        onPress={logout}
                        style={({ pressed }) => [styles.btnLogout, pressed && styles.btnPressed]}
                    >
                        <Text style={styles.btnLogoutText}>Cerrar sesión</Text>
                    </Pressable>
                ),

                // Navbar (barra de pestañas)
                tabBarStyle: styles.tabBar,
                tabBarActiveTintColor: "#5EEAD4",
                tabBarInactiveTintColor: "#8FA8CC",
                tabBarLabelStyle: styles.tabLabel,
            }}
        >
            <Tabs.Screen
                name="index"
                options={{ title: "Inicio", tabBarIcon: () => <IconHome /> }}
            />
            <Tabs.Screen
                name="users"
                options={{ title: "Usuarios", tabBarIcon: () => <IconUsers /> }}
            />
            <Tabs.Screen
                name="category"
                options={{ title: "Categorias", tabBarIcon: () => <IconCategory /> }}
            />
            <Tabs.Screen
                name="countries"
                options={{ title: "Paises", tabBarIcon: () => <IconCountries /> }}
            />
            <Tabs.Screen
                name="products"
                options={{ title: "Productos", tabBarIcon: () => <IconProducts /> }}
            />
        </Tabs>
    )
}

const styles = StyleSheet.create({
    // Header
    header: {
        backgroundColor: "#0E2F44",
        borderBottomWidth: 3,
        borderBottomColor: "#38BDF8",
    },
    headerTitle: {
        fontWeight: "800",
        fontSize: 18,
        letterSpacing: 1,
        textTransform: "uppercase",
    },

    // Botón cerrar sesión
    btnLogout: {
        marginRight: 15,
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: "#EF4444",
        backgroundColor: "#FFFFFF",
    },
    btnPressed: {
        opacity: 0.8,
    },
    btnLogoutText: {
        color: "#EF4444",
        fontWeight: "900",
        fontSize: 11,
        letterSpacing: 2,
        textTransform: "uppercase",
    },

    // Navbar
    tabBar: {
        backgroundColor: "#0E2F44",
        borderTopWidth: 3,
        borderTopColor: "#38BDF8",
        height: 64,
        paddingBottom: 8,
        paddingTop: 6,
    },
    tabLabel: {
        fontSize: 10,
        fontWeight: "800",
        letterSpacing: 1,
        textTransform: "uppercase",
    },
})
```

Cada `Tabs.Screen name="..."` debe tener un archivo con ese nombre dentro de `app/(tabs)/`. Para cerrar sesión basta llamar a `logout`: pone `isSession` en `null`, el guardia oculta `(tabs)` y muestra el login.

## Resumen: dónde va cada CSS

| Qué quieres estilizar | Archivo | Dónde |
|---|---|---|
| Header de las pestañas | `app/(tabs)/_layout.jsx` | `styles.header` y `styles.headerTitle` |
| Botón "Cerrar sesión" | `app/(tabs)/_layout.jsx` | `styles.btnLogout`, `btnPressed`, `btnLogoutText` |
| Navbar de abajo | `app/(tabs)/_layout.jsx` | `styles.tabBar` y `styles.tabLabel` |
| Colores activo/inactivo de las pestañas | `app/(tabs)/_layout.jsx` | `tabBarActiveTintColor` y `tabBarInactiveTintColor` (van en `screenOptions`, no en el `StyleSheet`) |
| Header del login | `app/_layout.js` | `options` del `Stack.Screen name="login"` |
| Tarjeta, campos y botón del login | `src/auth/pages/login.jsx` | su `StyleSheet.create` |

## Orden recomendado para construirlo

1. Instala las dependencias y crea el `.env`.
2. Escribe `authProvider.js`.
3. Escribe `app/_layout.js`.
4. Crea `app/login.js` y `login.jsx`.
5. Crea `app/(tabs)/_layout.jsx` con al menos la pestaña `index`.
6. Prueba: entra, recarga la app (debe mantenerte dentro) y toca cerrar sesión.
7. Cuando todo funcione, aplica los estilos.

## Errores comunes

| Error | Causa | Solución |
|---|---|---|
| `Cannot destructure property 'isSession' ... as it is null` | `AuthSession()` usado fuera del `AuthProvider` | Separa `Layout` y `RootLayout` como en el paso 4 |
| `No route named "Login" exists` | El nombre del `Stack.Screen` no coincide con el archivo | Usa `login` en minúscula |
| `Network Error` en el celular | `localhost` apunta al celular | Usa la IP de tu PC en el `.env` |
| `urlApi` sale `undefined` | Falta el prefijo o no reiniciaste | `EXPO_PUBLIC_` + `npx expo start -c` |
| El botón de cerrar sesión no hace nada | `logout` no está en el `value` del contexto | Revisa el `Provider` en `authProvider.js` |
| Aparece "(tabs)" como header | El header del `Stack` no está oculto | `options={{ headerShown: false }}` en `(tabs)` |

Si quieres, te explico también cómo mandar el token en las siguientes peticiones (por ejemplo, en un `Authorization: Bearer`), porque ahora solo guardas el usuario y no el token.