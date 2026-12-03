import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import Blog from '../../../models/Blog';
import Mongo_Connect from '../../../lib/db';

export async function GET() {
  try {
    await Mongo_Connect();
    const blogs = await Blog.find({ published: true }).sort({ createdAt: -1 });
    return NextResponse.json(blogs);
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return NextResponse.json({ error: 'Failed to fetch blogs' }, { status: 500 });
  }
}