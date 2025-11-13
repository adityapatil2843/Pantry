import React from "react";

const RecipeCard = ({ recipe }) => {
  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden hover:scale-[1.02] transition">
      <img
        src={recipe.image}
        alt={recipe.title}
        className="w-full h-40 object-cover"
      />
      <div className="p-3">
        <h3 className="font-semibold text-lg">{recipe.title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">
          {recipe.description}
        </p>
      </div>
    </div>
  );
};

export default RecipeCard;
