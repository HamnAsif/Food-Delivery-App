import mongoose, { Schema, Document, Model } from "mongoose";

export interface IFoodItem extends Document {
  name: string;
  price: number;
  restaurant: mongoose.Types.ObjectId; // reference to Restaurant
  category?: string;
  description?: string;
  image?: string;
}

const FoodItemSchema: Schema<IFoodItem> = new Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  restaurant: { type: Schema.Types.ObjectId, ref: "Restaurant", required: true },
  category: { type: String },
  description: { type: String },
  image: { type: String },
});

const FoodItem: Model<IFoodItem> =
  mongoose.models.FoodItem || mongoose.model<IFoodItem>("FoodItem", FoodItemSchema);

export default FoodItem;
