const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
require('dotenv').config(); // Add this line at the top of your entry file (e.g., server.js)


const postSchema = new mongoose.Schema({
  title:{
        type:String,
        require:true,
    },
   description:{
        type:String,
        require:true,
    },
    categories:{
        type:Array,
        require:false,
    },
  
})
module.exports = mongoose.model("Post",postSchema)