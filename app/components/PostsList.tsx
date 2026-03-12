'use client';

import { useEffect, useState } from 'react';

interface Post {
  id: number;
  title: string;
  content: string | null;
  createdAt: string;
  updatedAt: string;
}

export default function PostsList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/posts');
      if (res.ok) {
        const data = await res.json();
        setPosts(data);
      }
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return <p className="text-center text-gray-500">Loading posts...</p>;

  return (
    <div className="w-full max-w-2xl">
      <h2 className="text-2xl font-bold mb-4">Posts</h2>

      {posts.length === 0 ? (
        <p className="text-gray-500 text-center">No posts yet. Create one!</p>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="bg-gray-100 p-4 rounded-lg">
              <h3 className="text-lg font-semibold">{post.title}</h3>
              {post.content && <p className="text-gray-700 mt-2">{post.content}</p>}
              <p className="text-sm text-gray-500 mt-2">
                {new Date(post.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
