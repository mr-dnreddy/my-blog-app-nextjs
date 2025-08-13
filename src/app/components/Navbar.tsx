"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between">
      <Link href="/" className="font-bold text-xl">Capstone Blog</Link>
      <div className="space-x-4">
        <Link href="/create">Create</Link>
        <Link href="/categories/1">Tech</Link>
        <Link href="/categories/2">Lifestyle</Link>
        <Link href="/categories/3">Travel</Link>
      </div>
    </nav>
  );
}
