"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

export default function BlogPage() {
  const { id } = useParams();
  const [blog, setBlog] = useState<any>(null);
  const [comment, setComment] = useState("");

  useEffect(() => {
    fetch(`/api/blogs/${id}`)
      .then(res => res.json())
      .then(data => setBlog(data));
  }, [id]);

  const handleLike = async () => {
    await fetch(`/api/blogs/${id}/like`, { method: "POST" });
    setBlog({ ...blog, likes: blog.likes + 1 });
  };

  const handleDislike = async () => {
    await fetch(`/api/blogs/${id}/dislike`, { method: "POST" });
    setBlog({ ...blog, dislikes: blog.dislikes + 1 });
  };

  const handleComment = async () => {
    await fetch(`/api/comments`, {
      method: "POST",
      body: JSON.stringify({
        content: comment,
        blogId: id,
        authorId: 1 // hardcoded until auth is added
      })
    });
    setBlog({
      ...blog,
      comments: [...blog.comments, { content: comment, author: { name: "You" } }]
    });
    setComment("");
  };

  if (!blog) return <div className="p-6">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      {blog.imageUrl && <img src={blog.imageUrl} className="rounded-lg mb-4" />}
      <h1 className="text-3xl font-bold">{blog.title}</h1>
      <p className="text-gray-500">By {blog.author.name} | {new Date(blog.createdAt).toLocaleDateString()}</p>
      <p className="mt-4">{blog.content}</p>

      <div className="flex gap-4 mt-4">
        <button onClick={handleLike} className="px-3 py-1 bg-green-500 text-white rounded">
          👍 {blog.likes}
        </button>
        <button onClick={handleDislike} className="px-3 py-1 bg-red-500 text-white rounded">
          👎 {blog.dislikes}
        </button>
        <button className="px-3 py-1 bg-yellow-500 text-white rounded">
          🔖 Bookmark
        </button>
        <button
          onClick={() => navigator.share?.({ title: blog.title, url: window.location.href })}
          className="px-3 py-1 bg-blue-500 text-white rounded"
        >
          🔗 Share
        </button>
      </div>

      <hr className="my-6" />
      <h2 className="text-xl font-semibold">Comments</h2>
      {blog.comments.map((c: any, idx: number) => (
        <div key={idx} className="border-b py-2">
          <p className="text-sm">{c.content}</p>
          <span className="text-xs text-gray-400">By {c.author.name}</span>
        </div>
      ))}

      <div className="mt-4 flex gap-2">
        <input
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Write a comment..."
          className="flex-1 border p-2"
        />
        <button onClick={handleComment} className="bg-blue-600 text-white px-4">Post</button>
      </div>
    </div>
  );
}
