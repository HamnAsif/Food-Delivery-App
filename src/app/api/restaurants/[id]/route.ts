
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Restaurant from "@/models/Restaurant";


export async function GET(_: Request, { params }: { params: { id: string } }) {
  await connectDB();
  const restaurant = await Restaurant.findById(params.id);
  return NextResponse.json(restaurant, { status: 200 });
}


export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const body = await req.json();
  await connectDB();
  const restaurant = await Restaurant.findByIdAndUpdate(params.id, body, { new: true });
  return NextResponse.json(restaurant, { status: 200 });
}


export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await connectDB();
  await Restaurant.findByIdAndDelete(params.id);
  return NextResponse.json({ message: "Deleted" }, { status: 200 });
}
