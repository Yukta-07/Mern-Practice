const mongoose = require("mongoose")
// const bcrypt = require("bcryptjs")
// const jwt = require("jsonwebtoken")
require('dotenv').config(); // Add this line at the top of your entry file (e.g., server.js)


const categorySchema = new mongoose.Schema({
  name:{
        type:String,
        require:true,
    }

  
})
module.exports = mongoose.model("Category",categorySchema)