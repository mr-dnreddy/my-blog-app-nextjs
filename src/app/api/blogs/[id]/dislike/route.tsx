// src/app/api/blogs/[id]/dislike/route.ts
import { prisma } from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(_: Request, { params }: { params: { id: string } }) {
  try {
    const blog = await prisma.blog.update({
      where: { id: parseInt(params.id) },
      data: { dislikes: { increment: 1 } }
    });
    return NextResponse.json(blog);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to dislike" }, { status: 500 });
  }
}
