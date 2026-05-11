import Link from "next/link";

export default function PostLink({ post }) {
  return (
    <div className="border p-4 mb-4 rounded">
      <h2 className="text-xl font-bold">{post.title}</h2>
      <p>{post.category}</p>
      <p>{post.price}</p>

      <Link href={`/posts/${post.id}`} className="text-blue-600">
        View Product
      </Link>
    </div>
  );
}
