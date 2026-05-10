import { useState, useEffect } from "react";
import api from "../services/api";
import { auth } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
function AddRecipe() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [steps, setSteps] = useState("");
  const [image, setImage] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (!auth.currentUser) {
      navigate("/login");
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);
    formData.append("steps", steps);
    formData.append("image", image);
    formData.append("userId", auth.currentUser.uid);

    try {
      await api.post("/recipes", formData);

      toast.success("Rețeta a fost încărcată cu succes!");

      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-10">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-2xl flex flex-col gap-5"
      >
        <h1 className="text-4xl font-bold text-center text-orange-500">
          Adaugă rețetă
        </h1>

        <input
          type="text"
          placeholder="Recipe title"
          className="border p-3 rounded-lg"
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          className="border p-3 rounded-lg h-28"
          onChange={(e) => setDescription(e.target.value)}
        />

        <textarea
          placeholder="Cooking steps"
          className="border p-3 rounded-lg h-40"
          onChange={(e) => setSteps(e.target.value)}
        />

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-lg text-lg">
          Adaugă rețetă
        </button>
      </form>
    </div>
  );
}

export default AddRecipe;