//library
import express from "express";
import dotEnv from "dotenv";
import session from "express-session";
import mongoStore from "connect-mongo";

dotEnv.config();

//FILE IMPORT
import connectDB from "./configs/db.js";
import userRoute from "./routes/userRoutes.js";

//app

const PORT = process.env.PORT;
const app = express();

//MIDDLEWARE
app.use(express.json());
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            maxAge: 1000 * 60 * 60, //1hr
        },
        rolling: true,
        store: mongoStore.create({
            mongoUrl: process.env.MONGO_URI,
        }),
    }),
);

//routes
app.use("/api/auth", userRoute);



//database connection - TRANSFERED TO CONFIGS
connectDB();

app.listen(PORT, ()=> {
    console.log(`App is running at http://localhost:${PORT}`);
})


