import mongoose from "mongoose";

const Noteschema = new mongoose.Schema({
    title: String,
    content: String
});

export default mongoose.model("Notes", Noteschema)