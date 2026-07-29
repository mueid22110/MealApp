import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMealsByCategory } from "../services/api";
import "../App.css";

function Categories() {
  const { name } = useParams();
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    getMealsByCategory(name).then((res) => {
      setMeals(res.data.meals || []);
    });
  }, [name]);

  return (
    <div className="container">
      <h1>{name} Meals</h1>

      <div className="grid">
        {meals.map((meal) => (
          <div className="card" key={meal.idMeal}>
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
            />

            <div className="card-content">
              <h3>{meal.strMeal}</h3>

              <Link
                className="btn"
                to={`/meal/${meal.idMeal}`}
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;