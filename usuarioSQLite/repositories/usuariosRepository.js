//=============================================//
// SE ENCARGA DE EJECUTAR LAS INSTRUCCIONES SQL//
//=============================================//


//importamos la funcion q inicializa la bd
//esta funcion nos devuelve la conexion
import { inicializarDB } from "../database/database";

//funcion para registrar usuario

export async function insertarUsuario(nombre,edad) {

    //obtenenos la conexion
    const db = await inicializarDB();

    const resultado = await db.runAsync(
        'INSERT INTO usuarios (nombre , edad) VALUES (?, ?)',
        nombre, //estos son los parametros de la funcion
        edad
    );

    //devolvemos el id generado
    return resultado.lastInsertRowId;
}

//funcion para consultar todos los usuarios
export async function obtenerUsuarios() {

    //obtenemos la conexion a la bd
    const db = await inicializarDB();

    const usuarios = await db.getAllAsync(
        'SELECT * FROM usuarios ORDER BY ID DESC'
    );

    //devolvemos el arreglo cn los usuarios encontrados
    return usuarios;

}

//consultar usuario por id
export async function obtenerUsuarioPorId(id) {

    const db = await inicializarDB();

    const usuario = await db.getFirstAsync(
        'SELECT * FROM usuarios WHERE id = ?',
        id //este es el parametro
    );
    return usuario;
}

//actualizar usuario
export async function actualizarUsuario(id,nombre,edad) {
    const db = await inicializarDB();

    const resultado = await db.runAsync(
        'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?',
        nombre,
        edad,
        id
    );
    //devolvemos cuantos registros fueron camiados
    return resultado.changes;
}

//eliminar usuario
export async function eliminarUsuario(id) {
    const db = await inicializarDB();

    const resultado = await db.runAsync(
        'DELETE FROM usuarios WHERE id = ?',
        id
    );
    return resultado.changes;
}

