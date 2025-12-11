import {neon} from "@neondatabase/serverless";

import "dotenv/config";

// Creates a SQL client or pool using the provided database URL
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is not defined. Please check your .env file.");
}
export const sql = neon(process.env.DATABASE_URL);

export async function initDB(){
    try{
        await sql`CREATE TABLE IF NOT EXISTS transactions(
        id SERIAL PRIMARY KEY,
        user_id VARCHAR(255) NOT NULL,
        title VARCHAR(255) NOT NULL, 
        amount DECIMAL(10,2) NOT NULL, 
        category VARCHAR(255) NOT NULL, 
        created_at DATE NOT NULL DEFAULT CURRENT_DATE
        )`;

        console.log("Database initialized successfully");
    }catch(error){
        console.log("Error initializing DB", error);
        process.exit(1); // status code 1 means failure, 0 success
    }
}