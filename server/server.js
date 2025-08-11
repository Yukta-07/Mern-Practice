const express = require("express");
const app = express();
const cors = require("cors")
const router = require("./router/auth-router");
const ContactRoute = require("./router/contact-router");
const connectDb = require("../server/utils/database");
const serviceRoute = require("./router/service-router");
const adminRoute = require("./router/admin-router");
const errorMiddleware = require("./middlewares/error-middleware");

const corsOptions = {
    origin:"http://localhost:5173",
    methods:"GET, POST , PUT , DELETE , PATCH , HEAD",
    credentials:true,
};
app.use(cors(corsOptions));
app.use(express.json());
app.use("/api/auth" , router);
app.use("/api/form", ContactRoute);
app.use("/api/data", serviceRoute);
app.use("/api/admin",adminRoute);
app.use(errorMiddleware)
const PORT = 5000;

connectDb().then(() => {
app.listen(PORT , () =>{
    console.log(
        `server is running at ${PORT}`
    )
});

});