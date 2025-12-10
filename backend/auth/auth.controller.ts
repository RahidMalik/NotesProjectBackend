import { Request, Response } from "express";
import NoteSchema from "../models/Note.schema";

//* GETTING ALL NOTES FORM DATABASE
export const getnotes = async (req: Request, res: Response) => {
    try {
        const notes = await NoteSchema.find();
        res.json(notes);
    } catch (error) {
        res.status(500).json({ ErrorMessage: "Error fetching Notes" })
    }
};
//* ADD NOTES IN MONGODB
export const addnotes = async (req: Request, res: Response) => {
    try {
        const { title, content } = req.body;
        const newNotes = await NoteSchema.create({
            title, content
        });
        res.json({ SuccessMessage: "Note Succussfully add", newNotes })
    } catch (error) {
        res.status(500).json({ ErrorMessage: "Error adding Notes" })
    }
}
//*UPDATE NOTES
export const UpdateNotes = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;

        const updated = await NoteSchema.findByIdAndUpdate(
            id, { title, content }, { new: true }
        );
        res.json({ SuccessMessage: "Note Succussfully Updated", updated })
    } catch (error) {
        res.status(500).json({ ErrorMessage: "Error updating Notes" })
    }
}
//* NOTES DELETES
export const DeleteNotes = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await NoteSchema.findByIdAndDelete(id)
        res.json({ SuccessMessage: "Note Succussfully Deleted" })
    } catch (error) {
        res.status(500).json({ ErrorMessage: "Error Deleting Notes" })
    }
}