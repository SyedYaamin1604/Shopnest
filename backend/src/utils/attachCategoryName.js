import { Category } from "../models/Category.models.js";

const findCategory = (categories, id) => {
  for (const category of categories) {
    if (category._id.toString() === id) return category;

    const found = findCategory(category.subCategories || [], id);
    if (found) return found;
  }
  return null;
};

const attachCategoryName = async (products) => {
  const categories = await Category.find().lean();

  return products.map((product) => ({
    ...product,
    category: findCategory(categories, String(product.category))?.name ?? null,
  }));
};

export default attachCategoryName;