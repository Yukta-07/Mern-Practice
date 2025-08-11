const mongoose = require("mongoose")
// const bcrypt = require("bcryptjs")
// const jwt = require("jsonwebtoken")
require('dotenv').config(); // Add this line at the top of your entry file (e.g., server.js)


const commentSchema = new mongoose.Schema({
 user_id:{
        type:mongoose.Schema.Types.ObjectId,
        require:true,
        ref:"User"
    },
 post_id:{
        type:mongoose.Schema.Types.ObjectId,
        require:true,
        ref:"Post"
    },
   comment:{
    type:String,
    require:true,
   }    

   
})
module.exports = mongoose.model("Comment",commentSchema)