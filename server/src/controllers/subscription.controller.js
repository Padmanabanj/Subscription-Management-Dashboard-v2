import Subscription from "../models/Subscription.js";
import Plan from "../models/Plan.js";

export const subscribeUser = async (req, res) => {
  try {
    const { planId } = req.params;
    const userId = req.user.id;

    // Validate plan ID
    if (!planId) {
      return res.status(400).json({ message: "Plan ID is required" });
    }

    // Check if plan exists
    const plan = await Plan.findById(planId);
    if (!plan) {
      return res.status(404).json({ message: "Plan not found" });
    }

    // 🔒 CRITICAL: Check if user already has an active subscription
    const existingSubscription = await Subscription.findOne({
      user_id: userId,
      status: "active"
    });

    if (existingSubscription) {
      return res.status(409).json({ 
        message: "You already have an active subscription",
        currentSubscription: existingSubscription
      });
    }

    // Calculate dates
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + plan.duration);

    // Create subscription
    const subscription = await Subscription.create({
      user_id: userId,
      plan_id: planId,
      start_date: startDate,
      end_date: endDate,
      status: "active",
    });

    // Populate the response
    const populatedSubscription = await Subscription.findById(subscription._id)
      .populate("plan_id")
      .populate("user_id", "name email");

    res.status(201).json({
      message: "Subscription created successfully",
      subscription: populatedSubscription
    });

  } catch (err) {
    console.error("Subscribe error:", err);
    
    if (err.name === 'CastError') {
      return res.status(400).json({ message: "Invalid plan ID" });
    }
    
    res.status(500).json({ message: "Failed to create subscription" });
  }
};

export const getMySubscription = async (req, res) => {
  try {
    const userId = req.user.id;

    const subscription = await Subscription.findOne({ user_id: userId })
      .populate("plan_id")
      .sort({ created_at: -1 }); // Get the latest subscription

    if (!subscription) {
      return res.status(404).json({ message: "No subscription found" });
    }

    res.json(subscription);

  } catch (err) {
    console.error("Get my subscription error:", err);
    res.status(500).json({ message: "Failed to fetch subscription" });
  }
};

export const getAllSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find()
      .populate("user_id", "name email") // Only include name and email
      .populate("plan_id")
      .sort({ created_at: -1 }); // Latest first

    res.json(subscriptions);

  } catch (err) {
    console.error("Get all subscriptions error:", err);
    res.status(500).json({ message: "Failed to fetch subscriptions" });
  }
};

// Optional: Cancel subscription
export const cancelSubscription = async (req, res) => {
  try {
    const userId = req.user.id;

    const subscription = await Subscription.findOne({
      user_id: userId,
      status: "active"
    });

    if (!subscription) {
      return res.status(404).json({ message: "No active subscription found" });
    }

    subscription.status = "cancelled";
    await subscription.save();

    res.json({ 
      message: "Subscription cancelled successfully",
      subscription 
    });

  } catch (err) {
    console.error("Cancel subscription error:", err);
    res.status(500).json({ message: "Failed to cancel subscription" });
  }
};