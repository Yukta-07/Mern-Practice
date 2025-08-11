const mongoose = require("mongoose");
const URI = "mongodb://localhost:27017/mern_admin"
mongoose.connect(URI)

const connectDb = async () => {
    try {
        await mongoose.connect(URI);
        console.log("connection successful to Db")

    } catch (error) {
        console.error("database connection failed");
        process.exit(0)
    }
}
module.exports = connectDb;