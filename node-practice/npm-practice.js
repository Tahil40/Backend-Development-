/*
npm is the standard package manager for Node.js, acting as both a library of packages and a command line tool to install/manage code.
installing third party package named uuid using npm.

node_modules contains every installed dependency for project, and package-lock.json records the exact version of every installed dependency (including sub-dependencies and their versions).

node-practice/
├── node_modules/       # All installed packages & their dependencies (don't edit manually)
├── package-lock.json   # Exact locked versions (e.g., express@4.21.1)
├── package.json        # project's declared dependencies
└── index.js

package.json contains descriptive and functional metadata about a project—such as its name, version, and dependencies—and is generated with npm init, Run npm init in project folder to create package.json, then add a custom script (like start) and inspect how dependencies get tracked when the package is installed.
*/
const {v4: uuidv4} = require("uuid");
const LockFile = require("./package-lock.json");

console.log("Project Name: ", LockFile.name); 
console.log("Version: ", LockFile.lockfileVersion); 
if(LockFile.packages && LockFile.packages["node_modules/uuid"]){
    console.log("Exact Installed Version: ", LockFile.packages["node_modules/uuid"].version);
}

const random_uuid = uuidv4(); 
console.log("Generated Random ID: ", random_uuid);