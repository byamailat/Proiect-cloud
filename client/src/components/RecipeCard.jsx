import { Link } from "react-router-dom";
import api from "../services/api";
import { auth } from "../firebase/firebase";
import toast from "react-hot-toast";
function RecipeCard({ recipe }) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-lg">
      <img
        src={recipe.imageUrl}
        alt={recipe.title}
        className="w-full h-60 object-cover"
      />

      <div className="p-4">
        <h2 className="text-2xl font-bold">
          {recipe.title}
        </h2>

        <p className="mt-2">
          {recipe.description}
        </p>

        <Link to={`/recipe/${recipe._id}`}>
          <button className="bg-orange-500 text-white px-4 py-2 mt-4 rounded">
            Vizualizează
          </button>
        </Link>
      </div>
    </div>
  );
}

export default RecipeCard;