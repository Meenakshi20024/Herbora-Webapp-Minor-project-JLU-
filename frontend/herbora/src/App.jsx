import React, { useEffect, useState } from 'react';
import './App.css';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './pages/Home';
import MainNavigation from './components/MainNavigation';
import axios from 'axios';
import AddFoodRecipe from './pages/AddFoodRecipe';
import EditRecipe from './pages/EditRecipe';
import RecipeDetails from './pages/RecipeDetails';
import Candease from './pages/candease';
import DIY from './pages/diy';
import Products from './product';
import Together from './pages/together';
import Home1 from './pages/home1';
import ChatbotApp from './components/ChatbotApp';

// Loader Component Inline
const Loader = () => {
  return (
    <div className="loader-wrapper">
      <div className="balls">
        <div></div>
        <div></div>
        <div></div>
      </div>
    </div>
  );
};

// Data Loaders
const getAllRecipes = async () => {
  let allRecipes = [];
  await axios.get('http://localhost:5000/recipe').then(res => {
    allRecipes = res.data;
  });
  return allRecipes;
};

const getMyRecipes = async () => {
  let user = JSON.parse(localStorage.getItem("user"));
  let allRecipes = await getAllRecipes();
  return allRecipes.filter(item => item.createdBy === user._id);
};

const getFavRecipes = () => {
  return JSON.parse(localStorage.getItem("fav"));
};

const getRecipe = async ({ params }) => {
  let recipe;
  await axios.get(`http://localhost:5000/recipe/${params.id}`)
    .then(res => recipe = res.data);

  await axios.get(`http://localhost:5000/user/${recipe.createdBy}`)
    .then(res => {
      recipe = { ...recipe, email: res.data.email };
    });

  return recipe;
};

// Router
const router = createBrowserRouter([
  {
    path: "/", element: <MainNavigation />, children: [
      { path: "/", element: <Home />, loader: getAllRecipes },
      { path: "/myRecipe", element: <Home />, loader: getMyRecipes },
      { path: "/favRecipe", element: <Home />, loader: getFavRecipes },
      { path: "/addRecipe", element: <AddFoodRecipe /> },
      { path: "/editRecipe/:id", element: <EditRecipe /> },
      { path: "/recipe/:id", element: <RecipeDetails />, loader: getRecipe },
      { path: "/candease", element: <Candease /> },
      { path: "/diy", element: <DIY /> },
      { path: "/products", element: <Products /> },
      { path: "/together", element: <Home1 /> },
      { path: "*", element: <h2>Page Not Found</h2> }
    ]
  }
]);

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Show loader for 3 seconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? <Loader /> : (
        <>
          <RouterProvider router={router} />
          <ChatbotApp />
        </>
      )}
    </>
  );
}
