import User from "../models/User.js";

//  controller has the logic and (req, res) thing

// createUser

export const createUser = async (req, res) => {
  try {
    const { username, email } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(409).json({ message: "User already exists" });
    const user = new User({ username, email });
    const savedUser = await user.save();

    res.status(201).json({ message: "User successfully created", savedUser });
  } catch (error) {
    if (error.code === 11000)
      return res.status(409).json({ message: "User already exists" });
    res.status(500).json({ message: "Error creating user", error });
  }
};

// getUser

export const getUser = async (req, res) => {
  try {
    const retrievedUser = await User.findById(req.params.id);

    if (!retrievedUser)
      return res.status(404).json({ message: "User not found" });
    res
      .status(200)
      .json({ message: "User retrieved successfully", retrievedUser });
  } catch (error) {
    res.status(500).json({ message: "Error getting user", error });
  }
};

// updateUser
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, email } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { username, email },
      { new: true }
    );

    if (!updatedUser)
      return res.status(404).json({ message: "User does not exist" });
    res.status(200).json({ message: "User successfully updated", updatedUser });
  } catch (error) {
    res.status(500).json({ message: "Error getting user", error });
  }
};

// deleteUser

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser)
      return res.status(404).json({ message: "User does not exist" });
    res.status(200).json({ message: "User successfully deleted", deletedUser });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user", error });
  }
};
