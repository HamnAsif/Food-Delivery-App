// app/api/restaurants/route.ts
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Restaurant from "@/models/Restaurant";

// GET all restaurants
export async function GET() {
  await connectDB();
  const restaurants = await Restaurant.find({});
  return NextResponse.json(restaurants, { status: 200 });
}

// CREATE new restaurant
export async function POST(req: Request) {
  const { name, location, image, categories } = await req.json();
  await connectDB();
  const restaurant = await Restaurant.create({ name, location, image, categories });
  return NextResponse.json(restaurant, { status: 201 });
}
