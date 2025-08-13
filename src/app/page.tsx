import { prisma } from "./lib/prisma";
import BlogCard from "./components/BlogCard";

export default async function Home() {
  const blogs = await prisma.blog.findMany({
    include: { author: true },
    orderBy: { createdAt: "desc" }
  });

  return (
    <main className="p-6 grid gap-6 grid-cols-1 md:grid-cols-3">
      {blogs.map(blog => <BlogCard key={blog.id} blog={blog} />)}
    </main>
  );
}
