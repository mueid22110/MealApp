import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMealDetails } from "../services/api";
import "../App.css";

function MealDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    getMealDetails(id).then((res) => {
      setMeal(res.data.meals?.[0]);
    });
  }, [id]);

  if (!meal) {
    return <h2 className="loading">Loading...</h2>;
  }

  return (
    <div className="container">
      <div className="details-grid">
        <div>
          <img
            className="details-image"
            src={meal.strMealThumb}
            alt={meal.strMeal}
          />
        </div>

        <div className="details-content">
          <h1>{meal.strMeal}</h1>

          <p>
            <strong>Category:</strong> {meal.strCategory}
          </p>

          <p>
            <strong>Area:</strong> {meal.strArea}
          </p>

          <h2>Instructions</h2>

          <p>{meal.strInstructions}</p>
        </div>
      </div>
    </div>
  );
}

export default MealDetails;