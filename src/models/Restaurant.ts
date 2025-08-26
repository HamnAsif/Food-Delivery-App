import mongoose, { Schema, Document, Model } from "mongoose";

export interface IRestaurant extends Document {
  name: string;
  location: string;
  image?: string; // Optional restaurant image
  categories?: string[]; // ["Pizza", "Burgers"]
}

const RestaurantSchema: Schema<IRestaurant> = new Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  image: { type: String },
  categories: [{ type: String }],
});

const Restaurant: Model<IRestaurant> =
  mongoose.models.Restaurant || mongoose.model<IRestaurant>("Restaurant", RestaurantSchema);

export default Restaurant;
