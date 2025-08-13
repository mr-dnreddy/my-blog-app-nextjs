import { prisma } from "../../lib/prisma";
import BlogCard from "../../components/BlogCard";

export default async function CategoryPage({ params }: { params: { id: string } }) {
  const blogs = await prisma.blog.findMany({
    where: { categoryId: parseInt(params.id) },
    include: { author: true },
    orderBy: { createdAt: "desc" }
  });

  if (!blogs.length) {
    return <div className="p-6">No blogs found in this category</div>;
  }

  return (
    <main className="p-6 grid gap-6 grid-cols-1 md:grid-cols-3">
      {blogs.map(blog => <BlogCard key={blog.id} blog={blog} />)}
    </main>
  );
}
