import React, { useState, useCallback } from 'react';

import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';

import { router, useFocusEffect } from 'expo-router';

// Importamos el servicio que consulta SQLite
import { listarUsuarios } from '../services/usuariosService';


export default function ConsultaUsuariosScreen() {



  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');


  /*
    CARGAR USUARIOS
    Se comunica con el servicio para obtener todos
    los registros almacenados en SQLite
  */

  const cargarUsuarios = useCallback(async () => {

    setCargando(true);

    setError('');

    try {

      // Solicitamos los usuarios al servicio
      const registros = await listarUsuarios();

      // Guardamos los registros en el estado
      setUsuarios(registros);

    } catch (error) {

      // Guardamos el mensaje de error
      setError(error.message || 'No se pudieron consultar los usuarios.');

    } finally {

      setCargando(false);
    }

  }, []);


  /*
    ACTUALIZAR AUTOMÁTICAMENTE
    useFocusEffect ejecuta esta función cuando
    la pantalla obtiene el foco

    Así volvemos a consultar SQLite al regresar
    a la pestaña de consulta
  */

  useFocusEffect(
      useCallback(() => {

        cargarUsuarios();

      }, [cargarUsuarios])
  );




  const renderTarjeta = ({ item }) => (

      <Pressable
          onPress={() => router.push({
            pathname: '/detalle',
            params: {
              id: String(item.id),
              nombre: item.nombre,
              edad: String(item.edad),
            }
          })}
      >

        <View style={styles.card}>

          <Text style={styles.nombre}>
            {item.nombre}
          </Text>

          <View style={styles.linea} />

          <Text style={styles.info}>
            Edad: {item.edad} años
          </Text>

          <Text style={styles.id}>
            ID: {item.id}
          </Text>

        </View>

      </Pressable>
  );


  return (

      <SafeAreaView style={styles.container}>

        <Text style={styles.titulo}>
          Lista de Usuarios
        </Text>

        {/* MOSTRAMOS UN INDICADOR MIENTRAS CARGA */}
        {cargando && usuarios.length === 0 ? (

            <View style={styles.estado}>
              <ActivityIndicator size="large" color="#2563EB" />

              <Text style={styles.mensaje}>
                Consultando usuarios...
              </Text>
            </View>

        ) : error ? (

            // MOSTRAMOS EL ERROR SI LA CONSULTA FALLA.
            <View style={styles.estado}>

              <Text style={styles.error}>
                {error}
              </Text>

              <Pressable
                  style={styles.boton}
                  onPress={cargarUsuarios}
              >
                <Text style={styles.textoBoton}>
                  Intentar nuevamente
                </Text>
              </Pressable>

            </View>

        ) : (



            <FlatList
                data={usuarios}
                keyExtractor={(item) => String(item.id)}
                renderItem={renderTarjeta}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.lista}

                // Permite deslizar hacia abajo para actualizar
                refreshControl={
                  <RefreshControl
                      refreshing={cargando}
                      onRefresh={cargarUsuarios}
                      colors={['#2563EB']}
                  />
                }

                ListEmptyComponent={
                  <View style={styles.estado}>
                    <Text style={styles.mensaje}>
                      No hay usuarios registrados.
                    </Text>
                  </View>
                }
            />

        )}

      </SafeAreaView>
  );

}



const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1F2937',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 18,
    marginBottom: 15,
    elevation: 4,

    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  nombre: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563EB',
  },

  linea: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 10,
  },

  info: {
    fontSize: 16,
    color: '#4B5563',
  },

  id: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 8,
  },

  estado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  mensaje: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 12,
    textAlign: 'center',
  },

  error: {
    fontSize: 16,
    color: '#DC2626',
    textAlign: 'center',
    marginBottom: 15,
  },

  boton: {
    backgroundColor: '#2563EB',
    padding: 12,
    borderRadius: 10,
  },

  textoBoton: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  lista: {
    flexGrow: 1,
    paddingBottom: 20,
  },

});