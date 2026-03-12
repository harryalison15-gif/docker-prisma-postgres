import AddPostForm from './components/AddPostForm';
import PostsList from './components/PostsList';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Blog Posts Manager
          </h1>
          <p className="text-gray-600">
            Create and manage your posts with Next.js + Prisma + PostgreSQL
          </p>
          <p className="text-sm text-indigo-600 mt-4">
            📊 View database in{' '}
            <a
              href="http://localhost:5555"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold hover:underline"
            >
              Prisma Studio
            </a>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Add Post Form */}
          <div className="flex justify-center">
            <AddPostForm />
          </div>

          {/* Posts List */}
          <div>
            <PostsList />
          </div>
        </div>
      </div>
    </div>
  );
}
