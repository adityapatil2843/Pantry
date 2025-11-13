// src/pages/Profile.jsx
import React from "react";
import { assets } from "../assets/assets";

const Profile = () => {
  return (
    <div className="max-w-md mx-auto mt-10 bg-white rounded-lg shadow-md p-6 text-center">
      <img
        src={assets.profile_image}
        alt="Profile"
        className="w-24 h-24 rounded-full mx-auto border-4 border-green-500"
      />
      <h2 className="text-xl font-semibold mt-4">Adi Patil</h2>
      <p className="text-gray-500">Student • Food Lover</p>

      <button className="mt-6 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
        Edit Profile
      </button>
    </div>
  );
};

export default Profile;
