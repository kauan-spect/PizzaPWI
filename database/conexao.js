import mysql from 'mysql2/promise'; 
import dotenv from 'dotenv';        
dotenv.config(); 

const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
};

export async function conectarBanco() {
    try{
        const connection = await mysql.createConnection(dbConfig);
        console.log('Conectado ao MySQL!');
        return connection;
    } catch (error) {
        console.error('Erro ao conectar:', error.massage);
        throw error;
    }
}
export default conectarBanco;
