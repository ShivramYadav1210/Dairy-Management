import mongoose from "mongoose";

const AnimalSchema = new mongoose.Schema(
  {
    dairy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Dairy",
      required: true,
    },
    tagId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    species: { type: String, required: true },
    breed: { type: String },
    age: { type: Number, required: true },
    weight: { type: Number },
    status: { type: String, enum: ["milking", "non-milking"], required: true },

    // Feeding
    feedMorning: { type: String, default: "" },
    feedEvening: { type: String, default: "" },

    // Milk
    milkMorning: { type: Number, default: 0 },
    milkEvening: { type: Number, default: 0 },
    milkRate: { type: Number, default: 0 },
    milkRevenue: { type: Number, default: 0 },

    // Expenses
    feedCost: { type: Number, default: 0 },
    vetCost: { type: Number, default: 0 },
    otherExpenses: { type: Number, default: 0 },
    totalExpenses: { type: Number, default: 0 },
    profit: { type: Number, default: 0 },

    // Health & Management
    healthNotes: { type: String, default: "" },
    vaccinationStatus: { type: String, default: "" },
    lastCheckupDate: { type: Date },
    pregnancyStatus: { type: String, default: "" },
    lastCalvingDate: { type: Date },
    shelter: { type: String, default: "" },
    profilePic: { type: String, default: "" },
  },
  { timestamps: true }
);

// Modern async pre-save middleware (no next() → no risk of "next is not a function")
AnimalSchema.pre("save", async function () {
  this.milkRevenue = (this.milkMorning + this.milkEvening) * this.milkRate;
  this.totalExpenses = this.feedCost + this.vetCost + this.otherExpenses;
  this.profit = this.milkRevenue - this.totalExpenses;
});

const Animal = mongoose.model("Animal", AnimalSchema);

export default Animal;