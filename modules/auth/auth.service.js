import mongoose from "mongoose";
import User from "../../models/User.model.js";
import Hostel from "../../models/Hostel.model.js";

export const signupService = async (payload) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { name, email, phone, password, hostel } = payload;

    // 1. Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new Error("User already exists");
    }

    // 2. Create Hostel
    const createdHostel = await Hostel.create(
      [
        {
          name: hostel.name,
          location: hostel.location,
          address: hostel.address,
        },
      ],
      { session }
    );

    // 3. Create User (HOSTEL_ADMIN)
    const createdUser = await User.create(
      [
        {
          name,
          email,
          phone,
          password,
          role: "HOSTEL_ADMIN",
          hostelId: createdHostel[0]._id,
        },
      ],
      { session }
    );

    await session.commitTransaction();
    session.endSession();

    return {
      userId: createdUser[0]._id,
      hostelId: createdHostel[0]._id,
    };
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    // console.error("Signup Service Error:", error);
    throw error;
    
  }
};
