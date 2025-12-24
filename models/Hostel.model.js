import mongoose from "mongoose";

const hostelSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    location: { type: String, required: true },
    address: String,
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Hostel = mongoose.model("Hostel", hostelSchema);

export default Hostel;