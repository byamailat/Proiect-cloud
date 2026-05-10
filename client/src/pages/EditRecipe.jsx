import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import toast from "react-hot-toast";
function EditRecipe() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [steps, setSteps] = useState("");
  const [image, setImage] = useState(null);

  useEffect(() => {
    fetchRecipe();
  }, []);

  const fetchRecipe = async () => {
    try {
      const res = await api.get(`/recipes/${id}`);

      setTitle(res.data.title);
      setDescription(res.data.description);
      setSteps(res.data.steps);
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);
    formData.append("steps", steps);

    if (image) {
      formData.append("image", image);
    }

    try {
      await api.put(`/recipes/${id}`, formData);

      toast.success("Rețeta a fost actualizată!");

      navigate(`/recipe/${id}`);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-10">
      <form
        onSubmit={handleUpdate}
        className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-2xl flex flex-col gap-5"
      >
        <h1 className="text-4xl font-bold text-center text-blue-500">
          Editează rețeta
        </h1>

        <input
          type="text"
          value={title}
          className="border p-3 rounded-lg"
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          value={description}
          className="border p-3 rounded-lg h-28"
          onChange={(e) => setDescription(e.target.value)}
        />

        <textarea
          value={steps}
          className="border p-3 rounded-lg h-40"
          onChange={(e) => setSteps(e.target.value)}
        />

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-lg text-lg">
          Update reteta
        </button>
      </form>
    </div>
  );
}

export default EditRecipe;