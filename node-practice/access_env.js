// Method 1 -> using package dotenv....
// require("dotenv").config();

//Method 2 -> Using process.loadEnvFile() (Built-in since Node v20.12.0 / v21.7.0), Node.js has a built-in process.loadEnvFile() method that loads .env into process.env without installing dotenv.
// import process from "node:process";
import {fileURLToPath} from "node:url";

// Loads ./.env by default (or pass a custom path like process.loadEnvFile("./.env.local")).
// process.loadEnvFile();

//Method 3 -> pass --env-file=.env directly in package.json file in scripts then in start key when launching Node—meaning the code doesn't even need a file-loading call at all.

const APP_NAME = process.env.APP_NAME;
const SECRET_KEY = process.env.SECRET_KEY; 

console.log("Project Name: ", APP_NAME);
console.log("Secret Key: ", SECRET_KEY);
// console.log("File Name: ", require.main.filename);
console.log("File Name: ", fileURLToPath(import.meta.url));

/* 
In CommonJS (require()), require.main.filename gives the path of the entry script. In ES Modules ("type": "module"), require isn't used—instead we work with module URLs via import.meta.url (and import.meta.main in newer Node releases like v22.18.0+ and v24.2.0+).
*/