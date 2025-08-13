import { prisma } from "../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const comment = await prisma.comment.create({
      data: {
        content: body.content,
        blogId: parseInt(body.blogId),
        authorId: parseInt(body.authorId),
      }
    });
    return NextResponse.json(comment, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to add comment" }, { status: 500 });
  }
}
