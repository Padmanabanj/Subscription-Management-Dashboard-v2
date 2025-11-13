import Plan from "../models/Plan.js";

export const getPlans = async (req, res) => {
  try {
    const plans = await Plan.find().sort({ price: 1 }); // Sort by price ascending
    
    if (!plans || plans.length === 0) {
      return res.status(404).json({ message: "No plans found" });
    }

    res.json(plans);

  } catch (err) {
    console.error("Get plans error:", err);
    res.status(500).json({ message: "Failed to fetch plans" });
  }
};

// Optional: Get single plan by ID
export const getPlanById = async (req, res) => {
  try {
    const { id } = req.params;

    const plan = await Plan.findById(id);
    if (!plan) {
      return res.status(404).json({ message: "Plan not found" });
    }

    res.json(plan);

  } catch (err) {
    console.error("Get plan by ID error:", err);
    
    if (err.name === 'CastError') {
      return res.status(400).json({ message: "Invalid plan ID" });
    }
    
    res.status(500).json({ message: "Failed to fetch plan" });
  }
};