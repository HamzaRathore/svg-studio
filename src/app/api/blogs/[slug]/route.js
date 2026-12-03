import { NextResponse } from 'next/server';
import Blog from '../../../../models/Blog';
import Mongo_Connect from '../../../../lib/db';

export async function GET(request, { params }) {
  try {
    await Mongo_Connect();
    const { slug } = await params;
    
    const blog = await Blog.findOne({ slug, published: true });
    
    if (!blog) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }
    
    return NextResponse.json(blog);
  } catch (error) {
    console.error('Error fetching blog:', error);
    return NextResponse.json({ error: 'Failed to fetch blog' }, { status: 500 });
  }
}