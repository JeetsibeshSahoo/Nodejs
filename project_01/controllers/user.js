const User = require("../models/user");

async function handleGetAllUsers(req, res) {
    const allDbUsers = await User.find({});
    return res.json(allDbUsers);
}
async function handleGetUserById(req, res) {
    const user = await User.findById(req.params.userId);
    if(!user) return res.status(404).json({ error : "user not found" });
    return res.json(user);
}
async function handleUpdateUserById(req, res) {
    await User.findByIdAndUpdate(req.params.userId, {lastName: "Happy"});
    return res.json({status: "Success"});
}
async function handleDeleteUserById(req, res) {
    await User.findByIdAndDelete(req.params.userId);
    return res.json({status: "Success"});
}
async function handleCreateNewUser(req, res) {
    const body = req.body;
        if(!body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.Job_title) {
            return res.status(400).json({msg : "All fields are required"});
        }
        const result = await User.create({
            firstName: body.first_name,
            lastName: body.last_name,
            email: body.email,
            gender: body.gender,
            jobTitle: body.Job_title
        });
        console.log("Result", result);
        return res.status(201).json({msg: "Successfully Created", id: result._id});
}


module.exports = {
    handleGetAllUsers,
    handleGetUserById,
    handleUpdateUserById,
    handleDeleteUserById,
    handleCreateNewUser
}