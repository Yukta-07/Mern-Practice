const User = require("../Models/user-model");
const Contact= require("../Models/contact-model");


const getAllUsers = async(req,res,next) => {
try {
    const users = await User.find({},{password:0});
    console.log("admin users:",users)
    if(!users || users.length === 0) {
        return res.status(404).json({message:"No users found"});
    }
    return res.status(200).json(users);
} catch (error) {
    console.log(`error admin ${error}`)
    next(error)
}
}

const getAllContacts = async(req,res,next) => {
try {
    const contacts = await Contact.find();
    console.log(contacts);
    if(!contacts || contacts.length === 0) {
        return res.status(404).json({message:"No contact found"});
    }
    return res.status(200).json(contacts);
} catch (error) {
    console.log(`error admin contacts: ${error}`);
    next(error);
}
}
 const deleteUserById = async(req,res,next) =>{
try {
    const id = req.params.id;
 await  User.deleteOne({_id: id})
 return res.status(200).json({message:"User deleted successfully"})
} catch (error) {
    next(error)
}
 }
 const getUserById = async(req,res,next) =>{
try {
    const id = req.params.id;
const data = await  User.findOne({_id: id},{password:0})
 return res.status(200).json(data);
} catch (error) {
    next(error)
}
 }
 const updateUserById = async(req,res,next) => {
try {
    const id = req.params.id;
const updateUserData = req.body;
const updatedData= await User.updateOne({_id:id},{$set:updateUserData});
 return res.status(200).json(updatedData);
} catch (error) {
    next(error)
}
 }
 const getAllContactsById = async(req,res,next) => {
  try {
    const id = req.params.id;
    const data = await  Contact.findOne({_id:id});
    return res.status(200).json(data);
   
  } catch (error) {
    next(error);
  }

 }
 const deleteContactsById = async(res,req,next) => {
    try {
      
        const id = req.params.id;
        console.log("Request Params:", req.params); 
        await Contact.deleteOne({_id:id})
        if (result.deletedCount === 0) {
            return res.status(404).json({ message: "Contact not found" });
        }

        res.status(200).json({ message: "Contact deleted successfully" });
    } catch (error) {
        next(error);
    }
 }
module.exports = {getAllUsers , getAllContacts, deleteUserById,getUserById,updateUserById ,getAllContactsById, deleteContactsById};