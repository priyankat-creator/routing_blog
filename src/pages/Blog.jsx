import { Link } from "react-router-dom";

function Blog() {

  const posts = [
    {
      id: 1,
      title: "React is Fun"
    },

    {
      id: 2,
      title: "Learn Routing"
    },

    {
      id: 3,
      title: "Tailwind Basics"
    }
  ];

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-6">
        Blog Posts
      </h1>

      <div className="flex gap-4 flex-wrap">

        {posts.map((post) => (

          <div
            key={post.id}
            className="border p-4 rounded w-60 shadow bg-white"
          >

            <h2 className="text-xl font-semibold">
              {post.title}
            </h2>
{/* dynamic links */}
            <Link
              to={`/blog/${post.id}`}
              className="text-blue-600 mt-3 inline-block"
            >
              Read More
            </Link>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Blog;