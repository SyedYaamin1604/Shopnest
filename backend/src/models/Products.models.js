import mongoose, {Schema} from "mongoose";

const productSchema = new Schema(
  {
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Category Reference is Required!"],
      index: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Creator Reference is Required!"],
    },
    name: {
      type: String,
      required: [true, "Product name is Required!"],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, "Slug is Required!"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price is Required!"],
      min: [0, "Price cannot be negative"],
    },
    discountPrice: {
      type: Number,
      min: [0, "Discounted Price in negative"],
      default: null,
    },
    stock: {
      type: Number,
      required: true,
      min: [0, "Stock cannot be negative"],
      default: 0,
    },
    brand: {
      type: String,
      trim: true,
    },
    images: [
      {
        url: {
          type: String, //Cloudinary Url
          required: [true, "Image URL is required"],
          trim: true,
        },
        isPrimary: {
          type: Boolean,
          default: false,
        },
      },
    ],
  },
  { timestamps: true },
);

export const Product = mongoose.model("Product", productSchema);
