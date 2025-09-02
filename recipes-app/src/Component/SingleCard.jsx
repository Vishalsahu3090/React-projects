import { useEffect } from "react";
import axios from 'axios';
import { useState } from "react";
// `import './Recipes.css';`
import { useParams } from "react-router-dom";

function SingleCard(){

    const [data, setData] = useState([]);

    const { id } = useParams(); 

    const getDataFromApi = async ()=>{
         try {
            const res = await axios.get('https://dummyjson.com/recipes/'+id);
            setData(res.data);

         }catch(error){
            console.log(error);
         }
        }
    
    
    useEffect(()=>{
        getDataFromApi();
    },[])

    
    return(
        <div className="recipe-card">
  <img src={data.image} alt={data.name} className="recipe-image" />
  <div className="recipe-content">
    <h2 className="recipe-title">{data.name}</h2>
    <p className="recipe-meta">
      <strong>Cuisine:</strong> {data.cuisine} | <strong>Difficulty:</strong> {data.difficulty}
    </p>
    <p className="recipe-meta">
      <strong>Prep Time:</strong> {data.prepTimeMinutes} min | <strong>Cook Time:</strong> {data.cookTimeMinutes} min
    </p>
    <p className="recipe-meta">
      <strong>Servings:</strong> {data.servings} | <strong>Calories:</strong> {data.caloriesPerServing} kcal
    </p>
    <p className="recipe-rating">⭐ {data?.rating} ({data?.reviewCount} reviews)</p>
    <p className="recipe-tags">Tags: {data?.tags?.join(", ")} | Meal: {data?.mealType?.join(", ")}</p>
    <p className="recipe-user">Shared by user #{data.userId}</p>

    <h3 className="section-title">Ingredients:</h3>
    <ul className="ingredients-list">
      {data?.ingredients && data?.ingredients.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>

    <h3 className="section-title">Instructions:</h3>
    <ol className="instructions-list">
      {data?.instructions && data?.instructions.map((step, i) => (
        <li key={i}>{step}</li>
      ))}
    </ol>
  </div>
</div>
    
    )
}

export default SingleCard;