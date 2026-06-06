const express = require("express");
// const fs = require("fs");
// const mongoose = require("mongoose");
const userRouter = require("./routes/user");
const {connectMongoDb} = require("./connection");
const {logReqRes} = require("./middlewares")


const app = express();
const PORT = 8000;

// ++++++++++++++++++
// // MongoDB Connection
// mongoose.connect("mongodb://127.0.0.1:27017/something-app").then(() => console.log("MongoDB Connected")).catch((err) => console.log("Mongo Error", err));
// ++++++++++++++++++++++++++
connectMongoDb("mongodb://127.0.0.1:27017/something-app");

// ++++++++++++++++++++++++++++++

// // Schema
// const userSchema = new mongoose.Schema({
//     firstName: {
//         type: String,
//         required: true
//     },
//     lastName: {
//         type: String,
//     },
//     email: {
//         type: String,
//         required: true,
//         unique: true
//     },
//     jobTitle: {
//         type: String
//     },
//     gender: {
//         type: String
//     }
// },{timestamps: true});

// const User = new mongoose.model("user", userSchema);

// +++++++++++++++++++++++++++++=


// Middleware - Plugin
app.use(express.urlencoded({extended: false})); //   // It run first 
app.use(logReqRes("log.txt"));

// +++++++++++++++++++++
// app.use((req, res, next) => {                     // It run 2nd
//     // req.myUserName = "GodEverything";

//     // +++++++++++++++++++++++++++++
//     // fs.appendFile("log.txt", `/n ${Date.now()}: ${req.ip}: ${req.method}: ${req.path}`, (err, data) => {
//     //     next();
//     // });
//     // +++++++++++++++++++++++++
// });
// +++++++++++++++++++++++++++++



// app.use((req, res, next) => {                     
//     console.log("This is Middleware 2");
//     next();
// });

// ++++++++++++++++++++++++++++++

// app.get("/users", async (req, res) => {
//     // Vdo-16
//     const allDbUsers = await User.find({});
//     // finished here vdo-16
//     const html = `
//         <ul>
//             ${allDbUsers.map((user) => `<li>${user.firstName} - ${user.email}</li>`).join("")}
//         </ul>
//     `;
//     return res.send(html);
// });

// // Routes
// app.get("/api/users", async (req, res) => {
//     // Vdo-16
//     const allDbUsers = await User.find({});
//     // finished here vdo-16

//     // res.setHeader("X-MyName", "God Everything"); // Custom Header  // Always add X to custom headers

//     return res.json(allDbUsers);
// });


// // vdo -: 10-15
// // app.get("/api/users/:userId", (req, res) => {
// //     const id = Number(req.params.userId);
// //     const user = users.find((user) => user.id === id);
// //     if(!user) return res.status(404).json({ error : "user not found" });
// //     return res.json(user);
// // });

// // vdo-16
// app.get("/api/users/:userId", async (req, res) => {
//     const user = await User.findById(req.params.userId);
//     if(!user) return res.status(404).json({ error : "user not found" });
//     return res.json(user);
// });

// app.post("/api/users", async (req, res) => {
//     const body = req.body;
//     if(!body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.Job_title) {
//         return res.status(400).json({msg : "All fields are required"});
//     }

//     // Vdo -: 10-15
//     // users.push({id: users.length + 1 ,...body});
//     // fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
//     //     return res.status(201).json({status: "success", id: users.length});
//     // })

//     // Vdo -: 16
//     const result = await User.create({
//         firstName: body.first_name,
//         lastName: body.last_name,
//         email: body.email,
//         gender: body.gender,
//         jobTitle: body.Job_title
//     });
//     console.log("Result", result);
//     return res.status(201).json({msg: "Successfully Created"});
// });

// // Merge way
// app
//     .route("/api/users/:id")
//     // .get((req, res) => {
//     //     const id = Number(req.params.userId);
//     //     const user = users.find((user) => user.id === id);
//     // if(!user) return res.status(404).json({ error : "user not found" });
//     //     return res.json(user);
//     // })
//     .patch(async(req, res) => {
//         // TODO : Edit the user with id
//         // vdo-16
//         await User.findByIdAndUpdate(req.params.userId, {lastName: "Happy"});
//         return res.json({status: "Success"});
//     })
//     .delete(async(req, res) => {
//         // TODO : Delete the user with id
//         // vd0-16
//         await User.findByIdAndDelete(req.params.userId);
//         return res.json({status: "Success"});
//     })


// // app.patch("/api/users/:id", (req, res) => {
// //     // TODO : Edit the user with id
// //     return res.json({status: "pending"});
// // });

// // app.delete("/api/users/:id", (req, res) => {
// //     // TODO : Delete the user with id
// //     return res.json({status: "pending"});
// // });
// ++++++++++++++++++++++++++++++

app.use("/api/users", userRouter);

app.listen(PORT, () => console.log(`Server started at port ${PORT}`));