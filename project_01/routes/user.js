// const express = require("express");

// const router = express.Router();

// // router.get("/users", async (req, res) => {
// //     // Vdo-16
// //     const allDbUsers = await User.find({});
// //     // finished here vdo-16
// //     const html = `
// //         <ul>
// //             ${allDbUsers.map((user) => `<li>${user.firstName} - ${user.email}</li>`).join("")}
// //         </ul>
// //     `;
// //     return res.send(html);
// // });

// // Routes
// router.get("/", async (req, res) => {
//     // Vdo-16
//     // const allDbUsers = await User.find({});
//     // return res.json(allDbUsers);
// });


// // vdo -: 10-15
// // router.get("/api/users/:userId", (req, res) => {
// //     const id = Number(req.params.userId);
// //     const user = users.find((user) => user.id === id);
// //     if(!user) return res.status(404).json({ error : "user not found" });
// //     return res.json(user);
// // });

// // vdo-16
// router.get("/:userId", async (req, res) => {
//     const user = await User.findById(req.params.userId);
//     if(!user) return res.status(404).json({ error : "user not found" });
//     return res.json(user);
// });

// router.post("/", async (req, res) => {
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
// router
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


// module.exports = router;



const express = require("express");
const router = express.Router();
const {handleGetAllUsers,handleGetUserById,handleUpdateUserById,handleDeleteUserById,handleCreateNewUser} = require("../controllers/user")

// Routes
router.get("/", handleGetAllUsers);



// vdo-16
router.get("/:userId", handleGetUserById);

router.post("/", handleCreateNewUser);

// Merge way
router
    .route("/:userId")
    .patch(handleUpdateUserById)
    .delete(handleDeleteUserById)


// app.patch("/api/users/:id", (req, res) => {
//     // TODO : Edit the user with id
//     return res.json({status: "pending"});
// });

// app.delete("/api/users/:id", (req, res) => {
//     // TODO : Delete the user with id
//     return res.json({status: "pending"});
// });


module.exports = router;