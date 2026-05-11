"use client";

import { useSearchParams } from "next/navigation";
import posts from "../../data/posts";
import PostLink from "../../components/PostLink";

export default function ProductsPage() {
  const searchParams = useSearchParams();

  const search = searchParams.get("search") || "";

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>All Products</h1>

      <form style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="search"
          placeholder="Search product..."
          defaultValue={search}
          style={{
            padding: "10px",
            width: "250px",
            marginRight: "10px"
          }}
        />

        <button
          type="submit"
          style={{
            padding: "10px",
            cursor: "pointer"
          }}
        >
          Filter
        </button>
      </form>

      {filteredPosts.length > 0 ? (
        filteredPosts.map((post) => (
          <PostLink key={post.id} post={post} />
        ))
      ) : (
        <p>No products found.</p>
      )}
    </div>
  );
}