import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
    UserId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
}, { timestamps: true });

export const Session = mongoose.model("Session", sessionSchema);