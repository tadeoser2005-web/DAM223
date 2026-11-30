//importamos sqlite
import * as SQLite from 'expo-sqlite';

//nombre del archivo donde se almacenara la bd
const DATABASE_NAME = 'usuarios.db';

//variable q conserva la promesa de conexion
//es para evitar abrir multiples conexiones
let dbPromise = null;

//funcion pra conectar cn la bd
export async function connectDB() {
    //Si aun no existe una conexion la abrimos
    if (!dbPromise) {
        dbPromise = SQLite.openDatabaseAsync(DATABASE_NAME);
    }
    //eseramos a q la conexion este disponible
    return await dbPromise;
}

//funcion para inicializar la bd
export async function inicializarDB() {

    //obtener la conexion cn SQLite
    const db = await connectDB();

    //creamos la tabla
    await db.execAsync(`
    CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        edad INTEGER NOT NULL
    );
    `);
    //devolvemos la conexion para poder usarla en otras funciones
    return db;
}