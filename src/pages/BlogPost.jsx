import { Link, Outlet, useParams } from "react-router-dom";

function BlogPost() {

  const { postId } = useParams();

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold">
        Blog Post {postId}
      </h1>

      <p className="mt-4">
        This is blog content for post {postId}.
      </p>

      <div className="flex gap-6 mt-6">

        <Link
          to="comments"
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Comments
        </Link>

        <Link
          to="related"
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          Related
        </Link>

      </div>

      <div className="mt-6 border-t pt-4">

        <Outlet />

      </div>

    </div>
  );
}

export default BlogPost;