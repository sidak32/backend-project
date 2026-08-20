const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  price: {
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      enum: ["USD", "INR"],
      default: "INR",
    },
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId, // Will get from logged in user id from auth service. We will store the seller's id here.
    required: true, // Not giving reference to user model because we want to keep product service independent of auth service. We will just store the seller's id here. Different databases for different services. We will just store the seller's id here.
  },
  images: [
    {
      url: String,
      thumbnail: String,
      id: String,
    },
  ],
  stock: {
    type: Number,
    default: 0,
  },
});

// Fast query on index;
productSchema.index({ title: "text", description: "text" }); // Adding a text index on title and description fields to enable text search functionality. This allows for efficient searching of products based on keywords in the title and description.

module.exports = mongoose.model("product", productSchema);
