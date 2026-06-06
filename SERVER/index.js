// const http = require("http");   // ("http") this is a built in package

// const myServer = http.createServer((req, res) => {
//     console.log(req);
//     // console.log(req.headers);
//     // console.log("New Req Rec.");
//     res.end("Hello from Server");
// });  // Through createServer we can create server 

// myServer.listen(8000, () => console.log("Server Started!"));

// ++++++++++++++++++++++++++++++++

// const http = require("http");
// const fs = require("fs");

// const myServer = http.createServer((req, res) => {
//     const log = `${Date.now()}: ${req.url} New Req Received\n`;
//     fs.appendFile("log.txt",log, (err, data) => {
//         switch(req.url) {
//             case "/" : res.end("Hii this side is very hard");
//             break;
//             case "/about" : res.end("Hello nice to have you");
//             break;
//             default : res.end("404 not found");
//         }
//     })
    
// });

// myServer.listen(8000, () => console.log("Server Started!"));

// +++++++++++++++++++++++++++++++++
// URL

// const http = require("http");
// const fs = require("fs");
// const url =  require("url");

// const myServer = http.createServer((req, res) => {
//     if(req.url === "/favicon.ico") return res.end();
//     const log = `${Date.now()}: ${req.url} New Req Received\n`;
//     const myUrl = url.parse(req.url, true);
//     console.log(myUrl);
//     fs.appendFile("log.txt",log, (err, data) => {
//         switch(myUrl.pathname) {
//             case "/" : res.end("Hii this side is very hard");
//             break;
//             case "/about" : 
//                 const username = myUrl.query.myname;
//                 res.end(`Hi, ${username}`);
//             break;
//             case "/search" :
//                 const search = myUrl.query.search_query;
//                 res.end(`Here are your results for ` + search);
//             break;
//             default : res.end("404 not found");
//         }
//     })
    
// });

// myServer.listen(8000, () => console.log(`Server Started!`));

// +++++++++++++++++++++++++
// http

// const http = require("http");
// const fs = require("fs");
// const url =  require("url");

// const myServer = http.createServer((req, res) => {
//     if(req.url === "/favicon.ico") return res.end();
//     const log = `${Date.now()}: ${req.method} ${req.url} New Req Received\n`;
//     const myUrl = url.parse(req.url, true);   // if i write true then it destructure the query parameters
//     console.log(myUrl);
//     fs.appendFile("log.txt",log, (err, data) => {
//         switch(myUrl.pathname) {
//             case "/" : 
//                 if(req.method === "GET") res.end("Hii this side is very hard")
//             break;
//             case "/about" : 
//                 const username = myUrl.query.myname;
//                 res.end(`Hi, ${username}`);
//             break;
//             case "/search" :
//                 const search = myUrl.query.search_query;
//                 res.end(`Here are your results for ` + search);
//             break;
//             case "/signup" :
//                 if(req.method === "GET") res.end("This is a signup Form");
//                 else if(req.method === "POST") {
//                     // DB Query
//                     res.end("Success");
//                 }
//             default : res.end("404 not found");
//         }
//     });
    
// });

// myServer.listen(8000, () => console.log(`Server Started!`));

// +++++++++++++++++++++++++++++++++++++
// Express  (vdo-10)

// // const http = require("http");
// const express = require("express");

// const app = express();

// app.get("/", (req, res) => {
//     return res.send("Hello from home page")
// });
// app.get("/about", (req, res) => {
//     return res.send(`Hello ${req.query.name}`)
// });

// // const myServer = http.createServer(app);

// // myServer.listen(8000, () => console.log(`Server Started!`));
// app.listen(8000, () => console.log(`Server Started!`));

// Rest api (Vdo-11)
