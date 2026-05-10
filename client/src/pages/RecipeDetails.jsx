import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import toast from "react-hot-toast";

function RecipeDetails() {
  const [recipe, setRecipe] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => { fetchRecipe(); }, []);

  const fetchRecipe = async () => {
    try {
      const res = await api.get(`/recipes/${id}`);
      setRecipe(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Ștergi rețeta?")) return;
    try {
      await api.delete(`/recipes/${id}`);
      toast.success("Rețeta a fost ștearsă!");
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  if (!recipe) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-orange-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-orange-400 border-t-transparent rounded-full animate-spin" />
          <p className="text-orange-400 font-medium tracking-wide">Se încarcă...</p>
        </div>
      </div>
    );
  }

  const cookingSteps = recipe.steps
    ? recipe.steps.split("\n").filter((s) => s.trim())
    : [];

  return (
    <div className="min-h-screen bg-orange-50 py-10 px-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div className="max-w-4xl mx-auto">

        {/* Hero image */}
        <div className="relative rounded-3xl overflow-hidden h-[420px] shadow-2xl">
          <img
            src={recipe.imageUrl}
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{
            background: "linear-gradient(to top, rgba(28,10,0,0.82) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)"
          }} />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <span className="inline-flex items-center gap-1.5 bg-orange-500/80 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full mb-3">
              🔥 Rețetă
            </span>
            <h1 className="text-white font-bold leading-tight" style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)"
            }}>
              {recipe.title}
            </h1>
          </div>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">

          {/* Descriere */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-orange-100"
            style={{ borderTop: "3px solid #f97316" }}>
            <h2 className="text-orange-700 font-bold text-lg mb-3 flex items-center gap-2"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              Descriere
            </h2>
            <div className="h-px bg-gradient-to-r from-transparent via-orange-200 to-transparent mb-4" />
            <p className="text-gray-600 leading-relaxed text-sm">{recipe.description}</p>
          </div>

          {/* Pași */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-orange-100"
            style={{ borderTop: "3px solid #f97316" }}>
            <h2 className="text-orange-700 font-bold text-lg mb-3 flex items-center gap-2"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              Pași de gătire
            </h2>
            <div className="h-px bg-gradient-to-r from-transparent via-orange-200 to-transparent mb-4" />
            {cookingSteps.length > 0 ? (
              <ol className="flex flex-col gap-3">
                {cookingSteps.map((step, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-500 text-white text-xs font-semibold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-gray-600 text-sm leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-gray-500 text-sm whitespace-pre-line">{recipe.steps}</p>
            )}
          </div>
        </div>

        {/* Butoane */}
        <div className="flex gap-3 mt-5">
          <button
            onClick={() => navigate(`/edit/${id}`)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all hover:-translate-y-0.5"
            style={{
              background: "#fff7ed",
              color: "#c2410c",
              border: "1.5px solid #fdba74",
            }}
          >
            ✏️ Editează rețeta
          </button>
          <button
            onClick={handleDelete}
            className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all hover:-translate-y-0.5"
            style={{
              background: "#fff1f2",
              color: "#9f1239",
              border: "1.5px solid #fecdd3",
            }}
          >
            🗑️ Șterge rețeta
          </button>
        </div>

      </div>
    </div>
  );
}

export default RecipeDetails;