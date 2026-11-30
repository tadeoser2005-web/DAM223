import React, { useState, useCallback } from 'react';
import { SafeAreaView,View,Text,StyleSheet,Pressable,Modal,Alert, ActivityIndicator} from 'react-native';
import {useLocalSearchParams,router, useFocusEffect} from "expo-router";
import { buscarUsuario, borrarUsuario } from "../services/usuariosService";

export default function DetalleUsuarioScreen() {

const {id} = useLocalSearchParams();
//vacia todos los parametros en este objeto

    //es para asegurarnos de tener el id en string
    const idUsuario = Array.isArray(id) ? id[0] : id;

     const [usuario,setUsuario] = useState(null);
    const [cargando,setCargando] = useState(true);
    const [eliminando,setEliminando] = useState(false);
    const [error,setError] = useState('');





    const cargarDetalle = useCallback(async () => {
        setCargando(true);
        setError('');

        try {
            const resultado = await buscarUsuario(idUsuario);
            if (!resultado) {
                setUsuario(null);
                setError('No se encontro al usuario');
                return;
            }
            setUsuario(resultado);
        } catch (error) {
            setError(error.message || 'No se puede cargar l usuario')
        } finally {
            setCargando(false);
        }
    }, [idUsuario]);

    useFocusEffect(
        useCallback(() => {
            cargarDetalle();
        },[cargarDetalle])
    );

    function irAActualizar() {
        if (!usuario) return;

        router.push({
            pathname: '/actualiza',
            params: {
                id: String(usuario.id),
                nombre: usuario.nombre,
                edad: String(usuario.edad),
            },
        });
    }

    function confirmarEliminacion() {
        if (!usuario || eliminando) return;
        Alert.alert(
            'Eliminar usuario',
            `Estas seguro de eliminar este usuario?`,
            [
                {
                    text: 'Cancelarr',
                    style: 'cancel'
                },
                {
                    text: 'Eliminar',
                    style: 'destructive',

                    onPress: async () => {

                        try {
                            setEliminando(true);
                            console.log('Intentando eliminar id')

                            await borrarUsuario(usuario.id);
                            Alert.alert(
                                'Usuario eliminado',
                                'El registro se elimino correctamente'
                            );
                            router.back();
                        } catch (error) {
                            Alert.alert(
                                'Error',
                                error.message || 'No se pudo eliminar al usuario'
                            );
                        } finally {
                            setEliminando(false);
                        }
                    },
                },
            ]
        );
    }

    if (cargando) {
        return (
            <SafeAreaView style={styles.container}>
                <ActivityIndicator size="large" color="#2563EB" />
                <Text style={styles.mensaje}>
                    Cargando informacion
                </Text>
            </SafeAreaView>
        );
    }
    if (error || !usuario) {
        return (
            <SafeAreaView style={styles.container}>
                <Text style={styles.error}>
                    {error || 'Usuario no encontrado'}
                </Text>
                <Pressable
                    style={styles.botonSecundario}
                    onPress={() => router.back()}
                >
                    <Text style={styles.textoBoton}>
                        Regresar
                    </Text>
                </Pressable>
            </SafeAreaView>
        );
    }
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.titulo}>
                    Detalle del Usuario
                </Text>

                <View style={styles.dato}>
                    <Text style={styles.etiqueta}>
                        Nombre
                    </Text>
                    <Text style={styles.valor}>
                        {usuario.nombre}
                    </Text>
                </View>
                <View style={styles.dato}>
                    <Text style={styles.etiqueta}>
                        Edad
                    </Text>
                    <Text style={styles.valor}>
                        {usuario.edad} años
                    </Text>
                </View>
                {/* BOTÓN PARA ACTUALIZAR */}
                <Pressable
                    style={styles.botonActualizar}
                    onPress={irAActualizar}
                >
                    <Text style={styles.textoBoton}>
                        Actualizar usuario
                    </Text>
                </Pressable>
                {/* BOTÓN PARA ELIMINAR */}
                <Pressable
                    style={[
                        styles.botonEliminar,
                        eliminando && styles.botonDesactivado,
                    ]}
                    onPress={confirmarEliminacion}
                    disabled={eliminando}
                >
                    <Text style={styles.textoBoton}>
                        {eliminando ? 'Eliminando' : 'Eliminar usuario'}
                    </Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
        justifyContent: 'center',
        padding: 20,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        padding: 25,
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: 8,
        shadowOffset: {
            width: 0,
            height: 3,
        },
    },
    titulo: {
        fontSize: 25,
        fontWeight: 'bold',
        color: '#1F2937',
        textAlign: 'center',
        marginBottom: 25,
    },
    dato: {
        marginBottom: 20,
    },
    etiqueta: {
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 5,
    },

    valor: {
        fontSize: 19,
        fontWeight: '600',
        color: '#1F2937',
    },
    botonActualizar: {
        backgroundColor: '#ebcd25',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10,
    },
    botonEliminar: {
        backgroundColor: '#DC2626',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 12,
    },

    botonSecundario: {
        backgroundColor: '#2563EB',
        padding: 14,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 15,
    },

    textoBoton: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    botonDesactivado: {
        opacity: 0.6,
    },
    mensaje: {
        textAlign: 'center',
        color: '#6B7280',
        marginTop: 12,
    },
    error: {
        textAlign: 'center',
        color: '#DC2626',
        fontSize: 16,
    },
});