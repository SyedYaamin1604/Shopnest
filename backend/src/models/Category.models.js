import mongoose, { Schema } from "mongoose";

const categorySchema = new Schema(
  {
    parent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      default: null,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    categoryImage: {
      type: String, //cloudinary url
      default: null,
      trim: true,
    },
    subCategories: [
      {
        name: {
          type: String,
          required: true,
          trim: true,
        },
        slug: {
          type: String,
          required: true,
          lowercase: true,
          trim: true,
        },
        categoryImage: {
          type: String,
          default: null,
          trim: true,
        },
        subCategories: [
          {
            name: {
              type: String,
              required: true,
              trim: true,
            },
            slug: {
              type: String,
              required: true,
              lowercase: true,
              trim: true,
            },
            categoryImage: {
              type: String,
              default: null,
              trim: true,
            },
          },
        ],
      },
    ],
  },
  { timestamps: true },
);

export const Category = mongoose.model("Category", categorySchema);
