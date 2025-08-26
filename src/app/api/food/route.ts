import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import FoodItem from "@/models/FoodItem";

export async function POST(req: Request) {
  const { name, price, restaurant, category, description, image } = await req.json();
  await connectDB();
  const foodItem = await FoodItem.create({ name, price, restaurant, category, description, image });
  return NextResponse.json({ message: "Food item added", foodItem }, { status: 201 });
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  await connectDB();

  const filter: any = {};
  if (searchParams.has("restaurantId")) filter.restaurant = searchParams.get("restaurantId");
  if (searchParams.has("category")) filter.category = searchParams.get("category");
  if (searchParams.has("search")) filter.name = { $regex: searchParams.get("search"), $options: "i" };

  const items = await FoodItem.find(filter).populate("restaurant");
  return NextResponse.json({ items }, { status: 200 });
}
