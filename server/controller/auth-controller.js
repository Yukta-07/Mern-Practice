const User = require("../Models/user-model")
const bcrypt= require("bcryptjs")
const home = async(req,res) => {
try {
   
        res.status(200).send("Hello yukta, Welcome to home page")

} catch (error) {
    console.log(error);
    
}
}

const register = async(req,res) => {
   
    try {
const {username , email , phone , password, gender,role} = req.body;
console.log("Received user data:", { username, email, phone, password, gender, role });
        const userExist = await User.findOne({email:email});
        if(userExist) {
        
            return res.status(400).json({message:"email already exists"});
 
        }
        console.log(req.body); 

      const userCreated=  await User.create({username , email , phone , password, gender, role } )
        res.status(200).json({message: userCreated , token: await userCreated.generateToken(), userId: userCreated._id.toString(),})
    } catch (error) {
res.status(500).json("internal server error")
    }
   
}
const login = async (req,res) => {
    try {
        const { email , password} = req.body;

    const userExists = await User.findOne({email});
    if(!userExists) {
        return res.status(400).json({message:"Invalid Credentials hello"})
    }
    const user = await bcrypt.compare(password, userExists.password)
if(user) {
    res.status(200).json({
        message:"Login Successful" ,
         token: await userExists.generateToken(), 
         userId: userExists._id.toString(),})
} else {
    res.status(401).json({message:"Invalid email or password"})
}
} catch (error) {
    console.log(error); 
        res.status(500).json("internal server error")
    }

}

const user = async (req, res) => {
    try {
        const userData = req.user;
        console.log("User data from request:", userData);

        // Ensure userData is defined
        if (!userData) {
            return res.status(404).json({ message: "User not found" });
        }

        // Send the user data back to the client
        return res.status(200).json({ userData }); // Send userData instead of message
    } catch (error) {
        console.error(`Error from user route: ${error}`);
        return res.status(500).json({ message: "Internal server error" });
    }
};

module.exports = { home, register, login, user };
