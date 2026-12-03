"use client";
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function BlogDetail() {
  const params = useParams();
  const slug = params?.slug;
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch(`/api/blogs/${slug}`);
        if (!response.ok) {
          throw new Error('Blog not found');
        }
        const data = await response.json();
        setBlog(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchBlog();
    }
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading article...</p>
      </main>
    );
  }

  if (error || !blog) {
    return (
      <main className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Article Not Found</h1>
          <p className="text-gray-500 mb-6">The article you're looking for doesn't exist.</p>
          <Link href="/blog" className="text-btn-color font-semibold hover:text-btn-color/80">
            ← Back to Blog
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-50">
      {/* Hero Section */}
      <section className="w-full py-16 bg-white px-6 lg:px-0">
        <div className="max-w-5xl mx-auto">
          {/* Back Button */}
          <div className="mb-8">
            <Link
              href="/blog"
              className="text-[#64748B] hover:text-btn-color transition-colors inline-flex items-center text-sm"
            >
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Blog
            </Link>
          </div>

          {/* Category Badge */}
          <div className="mb-6">
            <span className="bg-btn-color text-white px-4 py-2 rounded-full text-sm font-semibold">
              {blog.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0F172A] leading-tight mb-6">
            {blog.title}
          </h1>

          {/* Meta */}
          <div className="flex items-center text-sm text-[#64748B] mb-8">
            <span className="font-medium">{blog.author}</span>
            <span className="mx-2">•</span>
            <span>{new Date(blog.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</span>
            <span className="mx-2">•</span>
            <span>{blog.readTime}</span>
          </div>

          {/* Excerpt */}
          <p className="text-xl text-[#64748B] max-w-3xl leading-relaxed">
            {blog.excerpt}
          </p>
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-8 bg-white px-6 lg:px-0">
        <div className="max-w-5xl mx-auto">
          <div className="aspect-video bg-gray-100 rounded-2xl overflow-hidden shadow-lg">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <article className="prose prose-lg max-w-none">
            <div className="text-[#0F172A] leading-relaxed text-lg space-y-6 whitespace-pre-line">
              {blog.content}
            </div>
          </article>

          {/* Tags */}
          {blog.tags && blog.tags.length > 0 && (
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-[#0F172A] mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {blog.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 text-[#64748B] px-4 py-2 rounded-full text-sm hover:bg-gray-200 transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Author Section */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-btn-color rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {blog.author.charAt(0)}
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-[#0F172A]">{blog.author}</h3>
                <p className="text-[#64748B] text-sm">Author</p>
              </div>
            </div>
          </div>

          {/* Back to Blog Button */}
          <div className="mt-12 pt-8 border-t border-gray-200 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center bg-btn-color text-white px-6 py-3 rounded-lg font-semibold hover:bg-btn-color/90 transition-colors"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to All Articles
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}