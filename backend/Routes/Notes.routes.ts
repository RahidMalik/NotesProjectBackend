import express from "express";
import { getnotes, addnotes, UpdateNotes, DeleteNotes } from "../auth/auth.controller"
// USING ROUTER FOR PAGES
const router = express.Router();
// ROUTE URL
router.get("/", getnotes);
router.post("/", addnotes);
router.put("/:id", UpdateNotes);
router.patch("/:id", UpdateNotes);
router.delete("/:id", DeleteNotes);

export default router;