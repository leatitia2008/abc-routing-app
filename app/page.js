import Link from "next/link";
import posts from "../data/posts";
import PostLink from "../components/PostLink";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">
        ABC Company E-Commerce Website
      </h1>

      <p className="text-gray-700 mb-6">
        Welcome to ABC Company located in Kimihurura, Kigali City.
      </p>

      <Link href="/posts">
        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
          View All Products
        </button>
      </Link>

      <h2 className="text-2xl font-semibold mt-10 mb-5">
        Featured Products
      </h2>

      {posts.map((post) => (
        <PostLink key={post.id} post={post} />
      ))}
    </div>
  );
}
