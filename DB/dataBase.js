
const mongoose = require('mongoose')

mongoose.connect(process.env.MONGODB_URL).then((
    () => console.log("Connection successful")
)).catch((err) => console.log(err))

const USerModal = new mongoose.Schema({
    name: String,
    email:String,
    phone:Number,

})

module.exports = mongoose.model("USer2",USerModal)

