import mysql from 'mysql2/promise'; 
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

async function createConnection() {
    const host = process.env.DB_HOST
    const user = process.env.DB_USER
    const password = process.env.DB_PASSWORD
    const con = await mysql.createConnection({
        host: host,
        user: user,
        password: password
    });
    try {
        await con.query("CREATE DATABASE IF NOT EXISTS olamaadpasot");
        await con.changeUser({ database: 'olamaadpasot' });
        
    }
    catch (err) {
        console.error(err);
        throw err;
    }

    return con;
};
const con = await createConnection(); 
export default con;