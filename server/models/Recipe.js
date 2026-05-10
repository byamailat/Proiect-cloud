import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema(
  {
    userId: String,
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    steps: {
      type: String,
      required: true,
    },
    favorites: {
      type: [String],
      default: [],
    },

    imageUrl: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Recipe", recipeSchema);