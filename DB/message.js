const mongoose = require('mongoose')

mongoose.connect(process.env.MONGODB_URL)

const UserMEssage = new mongoose.Schema({
    name:String,
    email:String,
    subject:String,
    message:String
})

module.exports = mongoose.model("Messages",UserMEssage)

