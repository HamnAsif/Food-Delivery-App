import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  console.log(token)
  console.log("----------------")

  if (!token) return NextResponse.redirect(new URL("/login", req.url));

  try {
    console.log(process.env.JWT_SECRET)
    console.log("------------")
    jwt.verify(token, process.env.JWT_SECRET as string);
    return NextResponse.next();
  } catch (error) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

export const config = {
  matcher: ["/dashboard/:path*"], 
};
