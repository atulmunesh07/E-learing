const express = require('express')
const dotenv =require('dotenv/config')

const mongoose = require('mongoose')
const mongooseUser = require('./DB/dataBase')
const User = require('./DB/Admin')
const Messages = require('./DB/message')
const bodyParser = require('body-parser')
const message = require('./DB/message')

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");





const app = express()
app.use(bodyParser.urlencoded({ extended: true }))
app.use(express.static("public"))

app.set('view engine','ejs')

app.get('/',(req,res)=>{
    res.render("index")
})

app.post('/submit', async(req,res)=>{
    const{ name, email, phone, } = req.body;
    const user =  new mongooseUser({
        name,
        email,
        phone,
    })

    await user.save().then(()=>{
        res.render("index")
    }).catch((err)=>{
        console.log(err)
        res.status(500).send("Error saving data")
    })
})

app.get('/about',(req,res)=>{
    res.render("about")
})


app.get('/blog',(req,res)=>{
    res.render("blog")
})
app.get('/post',(req,res)=>{
    res.render("post")
})
app.get('/courses',(req,res)=>{
    res.render("courses")
})
app.get('/contact',(req,res)=>{
    res.render("contact")
})

app.post('/send', async (req,res)=>{

    const {name,email,subject,message} = req.body

    const usermessage = new Messages({
        name,
        email,
        subject,
        message
    })
    await usermessage.save().then(()=>{
        res.render("index")
    }).catch((err)=>{
        console.log(err)
        res.status(500).send("Error saving data")
    })


})

app.get('/adminForm',(req,res)=>{
    res.render("adminForm")
})

app.get('/admin',(req,res)=>{
    res.render("admin")
})
app.post('/auth', async(req,res)=>{
    const {email,password} = req.body

    // login page

    try {
    // 1. Find user
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    // 2. Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // 3. Create JWT token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_PASSWORD, {
      expiresIn: "1h"
    });

    res.render("adminhome",{token})
  } catch (err) {
    res.status(500).json({ error: err.message });
  }



    
})



app.post("/register", async (req,res)=>{
    // register page

     const { name,email, password } = req.body;

  try {
    // 1. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

    // 2. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Create user
    const newUser = new User({ name,email, password: hashedPassword });
    await newUser.save();
    res.render("adminhome")
  } catch (err) {
    res.status(500).res.render("");
  }
    

})


// Admin 

app.use('/course', (req,res)=>{
    res.render('admincourse')
})

app.use('/dashboard',(req,res)=>{
    res.render('adminhome')
})
app.use('/chat', (req,res)=>{
    res.render("adminchat")
})



app.listen(5500,()=>{
    console.log("Server is running on port 5500")
})