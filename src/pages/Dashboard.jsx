import { Link, Outlet } from "react-router-dom";

function Dashboard() {

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold">
        Dashboard
      </h1>

      <p className="mt-4">
        Welcome Admin
      </p>

      {/* Dashboard Menu */}
<hr />
      <div className="flex gap-4 mt-6">

        <Link
          to="profile"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Profile
        </Link>

        <Link
          to="settings"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Settings
        </Link>

      </div>

      <div className="mt-6">

        <Outlet />

      </div>

    </div>
  );
}

export default Dashboard;