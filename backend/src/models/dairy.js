import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const dairySchema = new mongoose.Schema({
  dairyName: { type: String, required: true },
  ownerName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String, required: true },
  address: {
    village: { type: String, required: true },
    post: { type: String, required: true },
    pin: { type: Number, required: true },
    block: { type: String, required: true },
    district: { type: String, required: true },
    state: { type: String, required: true },
    country: { type: String, required: true },
  },
  profilePic: { type: String, default: "" },
}, { timestamps: true });


// 🔐 Hash password before save (FIXED)
dairySchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});


// 🔑 Compare password
dairySchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model("Dairy", dairySchema);