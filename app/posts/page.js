"use client";

import { useSearchParams } from "next/navigation";
import posts from "../../data/posts";
import PostLink from "../../components/PostLink";

export default function PostsPage() {
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || "";

  const filtered = posts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-5">All Products</h1>

      <form className="mb-5">
        <input
          name="search"
          defaultValue={search}
          placeholder="Search products..."
          className="border p-2"
        />
        <button className="ml-2 bg-blue-600 text-white px-3 py-2">
          Filter
        </button>
      </form>

      {filtered.map((post) => (
        <PostLink key={post.id} post={post} />
      ))}
    </div>
  );
}
