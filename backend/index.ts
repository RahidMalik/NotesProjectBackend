import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()
import cors from "cors"
import notesRoutes from "./Routes/Notes.routes"
//MIDDLEWERE
const app = express();
app.use(express.json());
const corsOptions = {
    origin: [
        "http://localhost:5173",
        "http://localhost:5000"
    ]
};

app.use(cors(corsOptions));

//GETTING PORT AND MONGODB FROM ENV
const PORT = process.env.PORT
const MONGODB_URI = process.env.MONGO_DB

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log("mongodb connected")
    }).catch((error) => {
        console.error("mongodb connection failed:" + error.message)
    });

// ROUTES
app.use("/notes", notesRoutes);

app.listen(PORT, () => {
    console.log(`SERVER IS RUNING on  http://localhost:${PORT}`)
})