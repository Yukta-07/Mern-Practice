const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
require('dotenv').config(); // Add this line at the top of your entry file (e.g., server.js)


const userSchema = new mongoose.Schema({
    username:{
        type:String,
        require:true,
    },
    email:{
        type:String,
        require:true,
    },
    phone:{
        type:String,
        require:true,
    },
    password:{
        type:String,
        require:true,
        minlength: 8,
        validate(value) {
          if (!value.match(/\d/) || !value.match(/[a-zA-Z]/)) {
            throw new Error('Password must contain at least one letter and one number');
          }
        },
    },
    gender:{
        type:String,
        require:true,
    },
    role:{
        type:String,
        require:true,
    },
    isAdmin:{
        type:Boolean,
       default:false,
    },
    position:{
        type:String,
       default:0,
    },

})

//secure password with bcrypt
userSchema.pre('save', async function (next) 
{
const user = this;
 if(!user.isModified('password')) {
next();
 }
try {
    const saltRound = await bcrypt.genSalt(10);
    const hash_password = await bcrypt.hash(user.password, saltRound);
    user.password = hash_password;
} catch (error) {
    next(error)
}
})

userSchema.methods.generateToken = async function () {
try {
    return jwt.sign({
        userId:this._id.toString(),
        email:this.email,
        isAdmin:this.isAdmin,
    },
    process.env.JWT_SECRET_KEY,{
        expiresIn :"30d"
    }
)
} catch (error) {
    console.log("Error generating token:", error);
    throw new Error("Token generation failed");
    
}
}
const User = new mongoose.model("User",userSchema);

module.exports = User;