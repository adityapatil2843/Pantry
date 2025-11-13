import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await axios.get(`http://localhost:9000/api/recipes/${id}`);
        setRecipe(res.data);
      } catch (error) {
        console.error("Error fetching recipe", error);
      }
    };
    fetchRecipe();
  }, [id]);

  if (!recipe)
    return <p className="text-center mt-20 text-gray-500">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-6 rounded-xl shadow-md">
      <img
        src={recipe.image}
        alt={recipe.title}
        className="w-full h-64 object-cover rounded"
      />
      <h2 className="text-2xl font-bold mt-4">{recipe.title}</h2>
      <p className="mt-2 text-gray-600">{recipe.description}</p>
      <h4 className="mt-4 font-semibold">Ingredients:</h4>
      <ul className="list-disc ml-5 text-gray-700">
        {recipe.ingredients?.split(",").map((item, idx) => (
          <li key={idx}>{item.trim()}</li>
        ))}
      </ul>
    </div>
  );
};

export default RecipeDetail;
