import mongoose from "mongoose";

const planSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Plan name is required"],
    trim: true,
    maxlength: [50, "Plan name cannot exceed 50 characters"]
  },
  price: {
    type: Number,
    required: [true, "Plan price is required"],
    min: [0, "Price cannot be negative"]
  },
  features: {
    type: [String],
    default: [],
    validate: {
      validator: function(features) {
        return Array.isArray(features) && features.length > 0;
      },
      message: "Plan must have at least one feature"
    }
  },
  duration: {
    type: Number,
    required: [true, "Plan duration is required"],
    min: [1, "Duration must be at least 1 day"]
  }
}, {
  timestamps: true // Adds createdAt and updatedAt automatically
});

export default mongoose.model("Plan", planSchema);