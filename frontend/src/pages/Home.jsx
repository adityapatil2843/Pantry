// src/pages/Home.jsx
import React from "react";
import Header from "../components/Header";
import RecipeCard from "../components/RecipeCard";

const Home = () => {
  const sampleRecipes = [
    {
      id: 1,
      title: "Aloo Paratha",
      image:
        "https://www.cookwithnabeela.com/wp-content/uploads/2024/03/AlooParatha.webp",
      desc: "Stuffed with spiced potato and love.",
    },
    {
      id: 2,
      title: "Maggi 2.0",
      image:
        "https://th.bing.com/th/id/OIP.qw4saJIa0eQ5mRjK63yWBAHaHa?w=210&h=211&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.5&pid=1.7&rm=3",
      desc: "The real college survival meal.",
    },
  ];

  return (
    <>
      <Header />
      <div className="p-6 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {sampleRecipes.map((r) => (
          <RecipeCard key={r.id} recipe={r} />
        ))}
      </div>
    </>
  );
};

export default Home;
