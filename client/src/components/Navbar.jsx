import { Link, useNavigate } from "react-router-dom";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

function Navbar() {
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);

    toast.success("Te-ai delogat cu succes!");

    navigate("/");
  };

  return (
    <nav className="bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link
          to="/"
          className="text-3xl font-bold tracking-wide"
        >
          FoodCloud
        </Link>

        <div className="flex gap-6 text-lg items-center">
          <Link className="hover:text-yellow-200" to="/">
            Home
          </Link>

          {user && (
            <Link className="hover:text-yellow-200" to="/add">
              Adaugă rețeta
            </Link>
          )}

          {!user && (
            <>
              <Link className="hover:text-yellow-200" to="/login">
                Login
              </Link>

              <Link className="hover:text-yellow-200" to="/register">
                Inregistrează-te
              </Link>
            </>
          )}

          {user && (
            <>
              <span className="text-sm">
                {user.email}
              </span>

              <button
                onClick={handleLogout}
                className="bg-white text-orange-500 px-4 py-2 rounded-lg hover:bg-gray-100"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;