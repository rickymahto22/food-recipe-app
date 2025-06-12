import { useContext } from "react";
import { GlobalContext } from "../../context";
import RecipeItem from "../../components/recipe-item";

export default function Home() {
  const { recipeList, loading } = useContext(GlobalContext);

  if (loading) return <div className="text-2xl font-black text-center">Loading...Please wait!</div>;

  return (
    <div className="py-8 container mx-auto flex flex-wrap justify-center gap-10">
      {recipeList && recipeList.length > 0 ? (
        recipeList.map((item) => <RecipeItem item={item} />)
      ) : (
        <div className="flex flex-col items-center justify-center text-center space-y-6">
          <h2 className="text-3xl lg:text-5xl font-extrabold text-gray-900">
            Welcome to <span className="text-pink-600">Food Mania</span>!!
          </h2>
          <div className="flex justify-center gap-6 flex-wrap mt-6">
          <img
            src="/egg.jpg"
            alt="Shakshuka"
            className="w-60 h-60 object-cover rounded-xl shadow-lg"
          />
          <img
            src="/pizza.jpg"
            alt="Pizza"
            className="w-60 h-60 object-cover rounded-xl shadow-lg"
          />
          <img
            src="/spagheti.jpg"
            alt="Spaghetti"
            className="w-60 h-60 object-cover rounded-xl shadow-lg"
          />
          </div>

          <p className="text-xl lg:text-3xl font-semibold text-gray-700">
           Please search something 🍳
          </p>
        </div>


      )}
    </div>
  );
}