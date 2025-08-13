import Link from "next/link";

export default function BlogCard({ blog }: any) {
  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition p-4">
      {blog.imageUrl && (
        <img src={blog.imageUrl} alt={blog.title} className="rounded w-full h-48 object-cover" />
      )}
      <h2 className="text-xl font-bold mt-2">{blog.title}</h2>
      <p className="text-gray-500">{blog.description}</p>
      <div className="flex justify-between mt-2 text-sm text-gray-600">
        <span>By {blog.author.name}</span>
        <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
      </div>
      <div className="flex justify-between mt-2">
        <span>👁 {blog.reads}</span>
        <span>👍 {blog.likes} | 👎 {blog.dislikes}</span>
      </div>
      <Link href={`/blogs/${blog.id}`} className="text-blue-500 hover:underline mt-2 block">Read More</Link>
    </div>
  );
}
