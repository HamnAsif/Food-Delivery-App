"use client"
import Link from "next/link";
import { usePathname } from "next/navigation"; // 👈



export default function RootLayout()
{
  
  const pathname = usePathname(); 
  if (pathname === "/login") return null;
  if (pathname === "/register") return null;
  if (pathname === "/dashboard") return null;
  return (   
    <nav className="py-4 px-20 flex justify-between">
    <div className="font-bold text-2xl text-pink-600">Foodpanda</div>
    <div className="space-x-4">
        <Link href="/login" className="px-4 py-2 border rounded-md text-lg">
        Log in
        </Link>
        <Link href="/register" className="px-4 py-2 text-white rounded-md bg-pink-600 text-lg">
        Sign up for free delivery
        </Link>
    </div>
    </nav>
        
  );
}
