const express = require('express')
const PORT = 5000
const cors = require('cors')
const mongoose = require("mongoose");
const bcrypt = require('bcrypt')
const nodemailer = require("nodemailer");
const otpGenerator = require("otp-generator");
const dotenv = require('dotenv')

dotenv.config()
const app = express()

app.use(express.json())
app.use(cors())

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL,
        pass: process.env.PASS
    }
});

mongoose
  .connect("mongodb://127.0.0.1:27017/stupidauth")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));


const UserSchema = new mongoose.Schema({
    email: String,
    username: {
        type: String,
        unique: true
    },
    password: String,
})

const User = mongoose.model("User", UserSchema)


const otpStore = {}
app.post("/send-otp", async(req, res)=>{
    try{
        const {email} = req.body

        const otp = otpGenerator.generate(6, {
            upperCaseAlphabets: false,
            specialChars: false,
            lowerCaseAlphabets: false
        })

        otpStore[email] = otp

        await transporter.sendMail({
            from: process.env.EMAIL,
            to: email,
            subject: "OTP Verification",
            text: `Your OTP is ${otp}`
        })

        return res.json({
            status: 1,
            message:"OTP sent."
        })

    }catch(err){
        res.status(500).json({
            status: 1,
            error: err.message
        })
    }
})

app.post("/verify-otp", (req, res)=>{
    const {userOTP, email} = req.body

    if(otpStore[email] === userOTP) {

        delete otpStore[email]

        return res.json({
        status: 1,
        message: "Verified."
    })
}


    return res.json({
        status: 0,
        message: "Incorrect OTP!"
    })
})

app.post("/signup", async(req, res)=>{
    try{
        const {email, username, password} = req.body

        const user = await User.findOne({username})
        if(user) return res.json({
            message: "username already exists!"
        })

        const hashedPassword = await bcrypt.hash(password, 10);


        const newUser = new User({
            email,
            username, 
            password: hashedPassword
        })

        await newUser.save()

        res.json({
            status: 1,
            message:"Account created."
        })


    }catch(err){
        res.status(500).json({
            status: 0,
            error: err.message
        })
    }
})


app.post("/login", async (req, res)=>{
    try{
        const {username, password} = req.body

        const user = await User.findOne({username})

        if(!user) return res.json({
            message: "username not found!"
        })

        const isMatch = await bcrypt.compare(
            password,
            user.password
        )

        if(isMatch) return res.json({
            message: "Login successful"
        })

        return res.json({
            status: 1,
            message: "incorrect password!"
        })

    }catch(err){
        res.status(500).json({
            status: 0,
            error: err.message
        })
    }
})

app.get("/", (req, res)=>{
    res.send("hello")
})

app.listen(PORT, (req, res)=>{
    console.log("http://localhost:"+PORT)
})