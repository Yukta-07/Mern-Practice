const Service = require("../Models/service-models")
const services = async(req, res) =>{
    try {
        const response = await Service.find();
        res.status(200).json({message:response});
        console.log(response);
        if(!response) {
            res.status(404).json({ message : "No service found"})
        }
    } catch (error) {
        console.log(`services ${error}`)
    }
}

module.exports = services;