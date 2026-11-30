/*
  Importamos las funciones del repositorio.
  El servicio las utilizará después de validar los datos.
*/
import {
    insertarUsuario,
    obtenerUsuarios,
    obtenerUsuarioPorId,
    actualizarUsuario,
    eliminarUsuario
} from '../repositories/usuariosRepository';


// validar el nombre del usuario
function validarNombre(nombre) {

    // Comprobamos que el nombre sea un texto
    if (typeof nombre !== 'string') {
        throw new Error('El nombre debe ser un texto.');
    }

    // Eliminamos espacios al inicio y al final
    const nombreLimpio = nombre.trim();

    // Comprobamos que no este vacio
    if (nombreLimpio.length === 0) {
        throw new Error('El nombre es obligatorio.');
    }

    // Devolvemos el nombre limpio
    return nombreLimpio;
}


// validar la edad del usuario
function validarEdad(edad) {

    // Convertimos el valor recibido a num
    const edadNumero = Number(edad);

    // Comprobamos que sea un número entero positivo
    if (!Number.isInteger(edadNumero) || edadNumero <= 0) {
        throw new Error('La edad debe ser un número entero mayor que cero.');
    }

    // devolvemos la edad validada
    return edadNumero;
}


//validar el id de un usuario
function validarId(id) {

    // convertimos el id a número
    const idNumero = Number(id);

    // comprobamos que sea un entero positivo
    if (!Number.isInteger(idNumero) || idNumero <= 0) {
        throw new Error('El ID del usuario no es válido.');
    }

    return idNumero;
}


// registrar un usuario
export async function registrarUsuario(nombre, edad) {

    // Validamos los datos antes de enviarlos a SQLite
    const nombreValidado = validarNombre(nombre);
    const edadValidada = validarEdad(edad);

    // llamamos al repositorio para insertar el registro
    const idGenerado = await insertarUsuario(
        nombreValidado,
        edadValidada
    );

    // devolvemos el id del usuario registrado
    return idGenerado;
}


// obtener todos los usuarios
export async function listarUsuarios() {

    // solicitamos al repositorio todos los registros
    return await obtenerUsuarios();
}


// Buscar un usuario por su id
export async function buscarUsuario(id) {

    // Validamos el identificador
    const idValidado = validarId(id);

    // Consultamos el usuario en el repositorio
    return await obtenerUsuarioPorId(idValidado);
}


//Modificar un usuario
export async function modificarUsuario(id, nombre, edad) {

    // Validamos todos los datos recibidos
    const idValidado = validarId(id);
    const nombreValidado = validarNombre(nombre);
    const edadValidada = validarEdad(edad);

    // Enviamos los datos validados al repositorio
    const cambios = await actualizarUsuario(
        idValidado,
        nombreValidado,
        edadValidada
    );

    // Comprobamos si se encontró el registro
    if (cambios === 0) {
        throw new Error('No se encontró el usuario que deseas actualizar.');
    }

    return cambios;
}


//Eliminar un usuario
export async function borrarUsuario(id) {

    // Validamos el ID antes de eliminar.
    const idValidado = validarId(id);

    // Solicitamos al repositorio eliminar el registro.
    const cambios = await eliminarUsuario(idValidado);

    // omprobamos si realmente se eliminó un registro
    if (cambios === 0) {
        throw new Error('No se encontró el usuario que deseas eliminar.');
    }

    return cambios;
}