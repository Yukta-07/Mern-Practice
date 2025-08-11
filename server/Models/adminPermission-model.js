const mongoose = require("mongoose")
// const bcrypt = require("bcryptjs")
// const jwt = require("jsonwebtoken")
require('dotenv').config(); // Add this line at the top of your entry file (e.g., server.js)


const permissionSchema = new mongoose.Schema({
 permission_name:{
        type:String,
        require:true,
        ref:"User"
    },
 permissions:[{
          permission_name: String,
          permission_value:[Number]
 }],
     

   
})
module.exports = mongoose.model("Permission",permissionSchema)