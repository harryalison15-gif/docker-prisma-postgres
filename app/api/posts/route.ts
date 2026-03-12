import { prisma } from '@/app/lib/prisma';

// GET all posts
export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return Response.json(posts);
  } catch (error) {
    console.error('GET error:', error);
    return Response.json({ error: 'Failed to fetch posts' }, { status: 500 });
  }
}

// POST create new post
export async function POST(req: Request) {
  try {
    const { title, content } = await req.json();

    if (!title) {
      return Response.json({ error: 'Title is required' }, { status: 400 });
    }

    const post = await prisma.post.create({
      data: {
        title,
        content: content || null,
      },
    });

    return Response.json(post, { status: 201 });
  } catch (error) {
    console.error('POST error:', error);
    return Response.json({ error: 'Failed to create post' }, { status: 500 });
  }
}
