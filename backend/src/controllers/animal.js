import Animal from "../models/animal.js";

/**
 * @desc   Add a new animal to a specific dairy
 * @route  POST /api/animals
 * @access Public
 */
export const createAnimal = async (req, res) => {
  try {
    const {
      dairy,
      tagId,
      name,
      species,
      breed,
      age,
      weight,
      status,
      feedMorning,
      feedEvening,
      milkMorning,
      milkEvening,
      milkRate,
      feedCost,
      vetCost,
      otherExpenses,
      healthNotes,
      vaccinationStatus,
      lastCheckupDate,
      pregnancyStatus,
      lastCalvingDate,
      shelter,
      profilePic,
    } = req.body;
console.log(req.body)
    // Check if tagId already exists
    const existingAnimal = await Animal.findOne({ tagId });
    if (existingAnimal) {
      return res.status(400).json({ message: "Animal with this tagId already exists" });
    }

    const animal = new Animal({
      dairy,
      tagId,
      name,
      species,
      breed,
      age,
      weight,
      status,
      feedMorning,
      feedEvening,
      milkMorning,
      milkEvening,
      milkRate,
      feedCost,
      vetCost,
      otherExpenses,
      healthNotes,
      vaccinationStatus,
      lastCheckupDate,
      pregnancyStatus,
      lastCalvingDate,
      shelter,
      profilePic,
    });

    await animal.save(); // pre-save middleware calculates revenue, expenses, profit

    res.status(201).json({ message: "Animal created successfully", animal });
  } catch (err) {
    console.error("Create Animal error:", err.message);
    res.status(500).json({ error: "Server error: " + err.message });
  }
};

/**
 * @desc   Get all animals or animals for a specific dairy
 * @route  GET /api/animals
 * @route  GET /api/animals?dairy=<dairyId>
 * @access Public
 */
export const getAnimals = async (req, res) => {
  try {
    const { dairyId } = req.params;

    // Ensure the logged-in dairy is allowed to access this profile
    // Optional: allow only the owner to access their profile
    if (req.dairy._id.toString() !== dairyId) {
      return res.status(403).json({ message: "Access denied" });
    }

    const dairy = await Animal.find({dairy: dairyId});

    if (!dairy) {
      return res.status(404).json({ message: "Dairy not found" });
    }

    res.status(200).json(dairy);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * @desc   Get single animal by ID
 * @route  GET /api/animals/:id
 * @access Public
 */
export const getAnimalById = async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id).populate("dairy", "dairyName ownerName email");
    if (!animal) return res.status(404).json({ message: "Animal not found" });
    res.status(200).json(animal);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * @desc   Update an animal by ID
 * @route  PUT /api/animals/:id
 * @access Public
 */
export const updateAnimal = async (req, res) => {
  try {
    const updates = req.body;

    const updatedAnimal = await Animal.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!updatedAnimal) return res.status(404).json({ message: "Animal not found" });

    // Recalculate revenue, expenses, and profit
    updatedAnimal.milkRevenue = (updatedAnimal.milkMorning + updatedAnimal.milkEvening) * updatedAnimal.milkRate;
    updatedAnimal.totalExpenses = updatedAnimal.feedCost + updatedAnimal.vetCost + updatedAnimal.otherExpenses;
    updatedAnimal.profit = updatedAnimal.milkRevenue - updatedAnimal.totalExpenses;
    await updatedAnimal.save();

    res.status(200).json({ message: "Animal updated successfully", animal: updatedAnimal });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * @desc   Delete an animal by ID
 * @route  DELETE /api/animals/:id
 * @access Public
 */
export const deleteAnimal = async (req, res) => {
  try {
    const deletedAnimal = await Animal.findByIdAndDelete(req.params.id);
    if (!deletedAnimal) return res.status(404).json({ message: "Animal not found" });
    res.status(200).json({ message: "Animal deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};