const fs = require("fs");
const os = require("os");

// Write file  (In this, these 2 sync and async overwrite's the file data)
// Synchronous  
// fs.writeFileSync("./test.txt","Hey everyone this is something you all like it...");

// Asynchronous
// fs.writeFile("./test.txt","Hey everyone this is something you want at every moment...",(err) => {});

// Read file
// Synchronous  - In this it returns the result
// const result = fs.readFileSync("./contacts.txt","utf-8");
// console.log(result);

// Asynchronous - In this it expect a callback function inside this it gives error or results if present and it doesn't return result
// fs.readFile("./contacts.txt","utf-8",(err, result) => {
//     if (err) {
//         console.log("Error",err);
//     } else {
//         console.log(result);
//     }
// });

// Append file
// Synchronous
// fs.appendFileSync("./test.txt",new Date().getDate().toLocaleString());
// fs.appendFileSync("./test.txt",`${Date.now()}Hey who is she\n`);

// Copy file
// fs.cpSync("./test.txt","./copy.txt");

// Delete file
// fs.unlinkSync("./copy.txt");

// Status of file
// console.log(fs.statSync("./test.txt"));
// console.log(fs.statSync("./test.txt").isFile());

// Make directory(folder)
// fs.mkdirSync("Home");
// fs.mkdirSync("Home/a/b",{recursive : true});



// Nodejs Architecture

// Write file  (In this, these 2 sync and async overwrite's the file data)
// Synchronous  (It's a Blocking request)
// fs.writeFileSync("./test.txt","Hey everyone this is something you all like it...");

// Asynchronous (It's a Non-Blocking request)
// fs.writeFile("./test.txt","Hey everyone this is something you want at every moment...",(err) => {});

// Blocking... req
// console.log("1");
// const result = fs.readFileSync("./contacts.txt","utf-8");
// console.log(result);

// console.log("2");

// Non-Blocking... req
// console.log("1");
// fs.readFile("./contacts.txt","utf-8",(err,result) => {
//     console.log(result);
// });

// console.log("2");
// console.log("3");
// console.log("4");
// console.log("5");

console.log(os.cpus().length);

// Q1. What is the architecture of node.js
// Q2. What is blocking and non-blocking code