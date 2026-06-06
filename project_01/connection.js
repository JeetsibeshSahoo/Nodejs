const mongoose = require("mongoose");

async function connectMongoDb(url) {
    return mongoose.connect(url).then(() => console.log("Mongodb connected!"))   // MongoDB Connection
}

module.exports = {
    connectMongoDb
}