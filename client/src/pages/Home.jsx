import { useEffect, useState } from "react";
import api from "../services/api";
import RecipeCard from "../components/RecipeCard";
import { auth } from "../firebase/firebase";
import { onAuthStateChanged } from "firebase/auth";

function Home() {

  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {

      setUser(currentUser);

      if (currentUser) {
        fetchRecipes(currentUser.uid);
      } else {
        setRecipes([]);
      }

    });

    return () => unsubscribe();

  }, []);

  const fetchRecipes = async (uid) => {

    try {

      const res = await api.get("/recipes");

      const userRecipes = res.data.filter(
        (recipe) => recipe.userId === uid
      );

      setRecipes(userRecipes);

    } catch (error) {
      console.log(error);
    }
  };

  const normalizeText = (text) => {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  };
  
  const filteredRecipes = recipes.filter((recipe) =>
    normalizeText(recipe.title).includes(
      normalizeText(search)
    )
  );

  return (

    <div className="min-h-screen bg-gray-100">

      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-24 text-center rounded-b-[50px] shadow-xl">

        <h1 className="text-6xl font-bold mb-6">
          Bine ai venit la FoodCloud 🍴
        </h1>

        <p className="text-2xl max-w-3xl mx-auto">
          Descoperă, încarcă și gestionează rețetele tale
          preferate într-o aplicație modernă.
        </p>

      </div>

      <div className="max-w-7xl mx-auto p-10">

        {!user && (

          <div className="text-center mt-10">

            <h2 className="text-4xl font-bold text-gray-700 mb-4">
              Conectează-te pentru a vedea rețetele tale 🔐
            </h2>

            <p className="text-gray-500 text-lg">
              Creează un cont și salvează cele mai delicioase rețete!
            </p>

          </div>

        )}

        {user && (

          <div className="max-w-3xl mx-auto mt-10 px-5">

            <input
              type="text"
              placeholder=" Caută rețete..."
              className="w-full p-4 rounded-2xl shadow-lg border outline-none text-lg"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

        )}

        {user && filteredRecipes.length === 0 ? (

          <div className="text-center mt-20">

            <h2 className="text-4xl font-bold text-gray-700 mb-4">
              Nicio rețetă încărcată 🍲
            </h2>

            <p className="text-gray-500 text-lg">
              Adaugă prima ta rețetă!
            </p>

          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">

            {filteredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe._id}
                recipe={recipe}
              />
            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default Home;