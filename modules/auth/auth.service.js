import mongoose from "mongoose";
import User from "../../models/User.model.js";
import Hostel from "../../models/Hostel.model.js";
import { generateAccessToken, generateRefreshToken } from "../../utils/jwt.js";
// import ApiError from "../../utils/ApiError.js";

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

export const loginService = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  if (!user.isActive) {
    throw new ApiError(403, "User account is disabled");
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, "Invalid email or password");
  }

  const payload = {
    userId: user._id,
    role: user.role,
    hostelId: user.hostelId,
  };

  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  return {
    accessToken,
    refreshToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      hostelId: user.hostelId,
    },
  };
};
