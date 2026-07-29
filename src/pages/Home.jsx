import { useEffect, useState } from "react";
import { getCategories } from "../services/api";
import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories().then((res) => {
      setCategories(res.data.categories);
    });
  }, []);

  return (
    <div className="container">
      <h1>Meal Categories</h1>

      <div className="grid">
        {categories.map((cat) => (
          <div className="card" key={cat.idCategory}>
            <img
              src={cat.strCategoryThumb}
              alt={cat.strCategory}
            />

            <div className="card-content">
              <h3>{cat.strCategory}</h3>

              <Link
                className="btn"
                to={`/category/${cat.strCategory}`}
              >
                View Meals
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;