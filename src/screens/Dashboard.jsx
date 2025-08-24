import { useEffect, useState } from "react";
import {
  FiMenu,
  FiX,
  FiUsers,
  FiDollarSign,
  FiShoppingCart,
  FiTrendingUp,
  FiLogOut,
  FiUser,
} from "react-icons/fi";
import { supabase } from "../helper/supabaseClient";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  useEffect(() => {
    // Fetch logged-in user
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
    };

    getUser();
  }, []);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-lg transform 
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
        transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:inset-0`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold text-indigo-600">My Dashboard</h2>
          <button
            className="md:hidden text-gray-600"
            onClick={() => setSidebarOpen(false)}
          >
            <FiX size={20} />
          </button>
        </div>
        <nav className="p-4 space-y-2">
          <a
            href="#"
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-indigo-50 text-gray-700"
          >
            📊 Overview
          </a>
          <a
            href="#"
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-indigo-50 text-gray-700"
          >
            🧾 Reports
          </a>
          <a
            href="#"
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-indigo-50 text-gray-700"
          >
            📦 Products
          </a>
          <a
            href="#"
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-indigo-50 text-gray-700"
          >
            ⚙️ Settings
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Header */}
        <header className="relative flex items-center justify-between p-4 bg-white shadow">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden text-gray-600"
              onClick={() => setSidebarOpen(true)}
            >
              <FiMenu size={22} />
            </button>
            <h1 className="text-lg font-semibold text-gray-800">
              Welcome Back 👋
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Search..."
              className="hidden sm:block px-3 py-1.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {/* Profile Dropdown */}
            <div className="relative">
              <button
                className="flex items-center gap-2"
                onClick={() => setProfileOpen(!profileOpen)}
              >
                <span className="text-sm font-medium text-gray-700">
                  {user?.user_metadata?.full_name || user?.email || "Guest"}
                </span>
                <img
                  src={
                    user?.user_metadata?.avatar_url ||
                    "https://placehold.co/100x100?text=User" 
                  }
                  alt="Profile"
                  className="w-8 h-8 rounded-full border"
                />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-50">
                  <a
                    href="#profile"
                    className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-gray-700"
                  >
                    <FiUser /> Profile
                  </a>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-gray-700"
                  >
                    <FiLogOut /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="p-5 bg-white rounded-xl shadow hover:shadow-lg transition">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-medium text-gray-500">
                    Total Users
                  </h2>
                  <p className="mt-2 text-2xl font-bold">1,245</p>
                </div>
                <FiUsers className="text-indigo-600 text-3xl" />
              </div>
            </div>

            <div className="p-5 bg-white rounded-xl shadow hover:shadow-lg transition">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-medium text-gray-500">Revenue</h2>
                  <p className="mt-2 text-2xl font-bold">$12,340</p>
                </div>
                <FiDollarSign className="text-green-500 text-3xl" />
              </div>
            </div>

            <div className="p-5 bg-white rounded-xl shadow hover:shadow-lg transition">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-medium text-gray-500">
                    New Orders
                  </h2>
                  <p className="mt-2 text-2xl font-bold">84</p>
                </div>
                <FiShoppingCart className="text-pink-500 text-3xl" />
              </div>
            </div>

            <div className="p-5 bg-white rounded-xl shadow hover:shadow-lg transition">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-medium text-gray-500">Growth</h2>
                  <p className="mt-2 text-2xl font-bold">+23%</p>
                </div>
                <FiTrendingUp className="text-purple-500 text-3xl" />
              </div>
            </div>
          </div>

          {/* Projects Section */}
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Recent Projects
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
                "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
                "https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=900&q=80",
                "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
                "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
                "https://images.unsplash.com/photo-1521747116042-5a810fda9664?auto=format&fit=crop&w=900&q=80",
                "https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=900&q=80",
                "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
                "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=900&q=80",
              ].map((url, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow hover:shadow-lg overflow-hidden transition"
                >
                  <img
                    src={url}
                    alt={`Project ${idx + 1}`}
                    className="w-full h-40 object-cover"
                    loading="lazy"
                    onError={(e) =>
                      (e.currentTarget.src =
                        "https://placehold.co/900x320?text=Project+Image")
                    }
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-800">
                      Project {idx + 1}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Dummy description for project {idx + 1}. Work in
                      progress...
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
