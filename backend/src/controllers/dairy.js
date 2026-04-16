import generateToken from "../utils/generateToken.js";
import Dairy from "../models/dairy.js";

// 🔐 Signup
export const registerDairy = async (req, res) => {
  try {
    const { dairyName, ownerName, email, password, phone, address, profilePic } = req.body;

    if (!dairyName || !ownerName || !email || !password) {
      return res.status(400).json({ message: "All required fields missing" });
    }

    const existingDairy = await Dairy.findOne({ email });
    if (existingDairy) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const dairy = await Dairy.create({
      dairyName,
      ownerName,
      email,
      password, // 🔥 bcrypt will hash automatically
      phone,
      address,
      profilePic,
    });

    res.status(201).json({
      message: "Signup successful",
      token: generateToken(dairy._id),
      dairy: {
        id: dairy._id,
        dairyName: dairy.dairyName,
        email: dairy.email,
      },
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🔐 Login
export const loginDairy = async (req, res) => {
  try {
    const { email, password } = req.body;

    const dairy = await Dairy.findOne({ email });

    if (!dairy || !(await dairy.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    res.status(200).json({
      message: "Login successful",
      token: generateToken(dairy._id),
      dairy: {
        id: dairy._id,
        dairyName: dairy.dairyName,
        email: dairy.email,
      },
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const getDairyProfileById = async (req, res) => {
  try {
    const { id } = req.params;

    // Ensure the logged-in dairy is allowed to access this profile
    // Optional: allow only the owner to access their profile
    if (req.dairy._id.toString() !== id) {
      return res.status(403).json({ message: "Access denied" });
    }

    const dairy = await Dairy.findById(id).select("-password");

    if (!dairy) {
      return res.status(404).json({ message: "Dairy not found" });
    }

    res.status(200).json(dairy);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateDairyProfile = async (req, res) => {
  try {
    const dairy = await Dairy.findById(req.dairy._id);
    if (!dairy) {
      return res.status(404).json({ message: "Dairy not found" });
    }
    const { dairyName, ownerName, phone, address, profilePic } = req.body;
    dairy.dairyName = dairyName || dairy.dairyName;
    dairy.ownerName = ownerName || dairy.ownerName;
    dairy.phone = phone || dairy.phone;
    dairy.address = address || dairy.address;
    dairy.profilePic = profilePic || dairy.profilePic;
    await dairy.save();
    res.status(200).json({ message: "Profile updated", dairy });
  } catch (err) {
    res.status(500).json({ message: err.message });   
  }
};

export const changeDairyPassword = async (req, res) => {
  try {
    const dairy = await Dairy.findById(req.dairy._id);
    if (!dairy) {
      return res.status(404).json({ message: "Dairy not found" });
    }
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "Current and new password required" });
    }
    if (!(await dairy.matchPassword(currentPassword))) {
      return res.status(401).json({ message: "Current password is incorrect" });
    }
    dairy.password = newPassword; // bcrypt will hash automatically
    await dairy.save();
    res.status(200).json({ message: "Password changed successfully" });
  }

    catch (err) {
    res.status(500).json({ message: err.message });
    }
  };

export const deleteDairyAccount = async (req, res) => {
  try {
    const dairy = await Dairy.findById(req.dairy._id);
    if (!dairy) {
      return res.status(404).json({ message: "Dairy not found" });
    }
    await dairy.remove();
    res.status(200).json({ message: "Dairy account deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

