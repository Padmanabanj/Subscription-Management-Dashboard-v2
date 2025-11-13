import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
  user_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User",
    required: [true, "User ID is required"]
  },
  plan_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Plan",
    required: [true, "Plan ID is required"]
  },
  start_date: {
    type: Date,
    required: [true, "Start date is required"],
    default: Date.now
  },
  end_date: {
    type: Date,
    required: [true, "End date is required"]
  },
  status: {
    type: String,
    required: true,
    enum: ["active", "expired", "cancelled", "pending"],
    default: "active"
  }
}, {
  timestamps: true
});

// 🔒 CRITICAL: Prevent multiple active subscriptions for same user
subscriptionSchema.index({ user_id: 1, status: 1 }, { 
  unique: true, 
  partialFilterExpression: { status: "active" } 
});

// Virtual for checking if subscription is active
subscriptionSchema.virtual('isActive').get(function() {
  return this.status === 'active' && new Date() < this.end_date;
});

// Method to check if subscription has expired
subscriptionSchema.methods.hasExpired = function() {
  return new Date() > this.end_date;
};

// Auto-update status to expired when end_date passes
subscriptionSchema.pre('save', function(next) {
  if (this.end_date && new Date() > this.end_date && this.status === 'active') {
    this.status = 'expired';
  }
  next();
});

export default mongoose.model("Subscription", subscriptionSchema);