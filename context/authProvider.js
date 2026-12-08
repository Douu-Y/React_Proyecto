import AsyncStorage from "@react-native-async-storage/async-storage"
import { createContext, useContext, useEffect, useState } from "react"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [isSession, setIsSession] = useState(null)

    // Carga la sesión guardada al abrir la app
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

export const AuthSession = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error("AuthSession debe usarse dentro de <AuthProvider>")
    }
    return context
}