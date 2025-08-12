const mongoose = require('mongoose')
mongoose.connect(process.env.MONGODB_URL)

const Userlogin = new mongoose.Schema({
    name:String,
    email:{type:String,unique:true},
    password:String
})


module.exports= mongoose.model("UserLoginData",Userlogin)