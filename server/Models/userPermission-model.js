const mongoose = require("mongoose")
// const bcrypt = require("bcryptjs")
// const jwt = require("jsonwebtoken")
require('dotenv').config(); // Add this line at the top of your entry file (e.g., server.js)


const userPermissionSchema = new mongoose.Schema({
 user_id:{
        type:mongoose.Schema.Types.ObjectId,
        require:true,
        ref:"User"
    },
 permissions:[{
          permission_name: String,
          permission_value:[Number]
 }],
     

   
})
module.exports = mongoose.model("UserPermission",userPermissionSchema)