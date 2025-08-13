"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateBlogPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    description: "",
    content: "",
    imageUrl: "",
    categoryId: "",
    authorId: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/blogs", {
      method: "POST",
      headers: { "Content-Type": "application/json" }, // <-- Add this line
      body: JSON.stringify(form),
    });
    if (res.ok) {
      router.push("/");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Create Blog</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="title" placeholder="Title" className="w-full border p-2" onChange={handleChange} />
        <input name="description" placeholder="Short description" className="w-full border p-2" onChange={handleChange} />
        <textarea name="content" placeholder="Content" className="w-full border p-2 h-40" onChange={handleChange}></textarea>
        <input name="imageUrl" placeholder="Image URL" className="w-full border p-2" onChange={handleChange} />
        <input name="categoryId" placeholder="Category ID" className="w-full border p-2" onChange={handleChange} />
        <input name="authorId" placeholder="Author ID" className="w-full border p-2" onChange={handleChange} />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2">Create</button>
      </form>
    </div>
  );
}
