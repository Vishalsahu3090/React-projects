import { useEffect } from "react"
import axios from 'axios'
import { useState } from "react";
import RecipeCard from './RecipeCard';
import './Recipes.css';

function Recipes(){

    const [data, setData] = useState([]);

    const getDataFromApi = async ()=>{
         try {
            const res = await axios.get('https://dummyjson.com/recipes');
            setData(res.data.recipes);

         }catch(error){
            console.log(error);
         }
        }
    
    
    useEffect(()=>{
        getDataFromApi();
    },[])

    
    return(
        <div className="recipe-main-container">
            {
                data.map((cur)=>{
                    return(
                        <RecipeCard recipe={cur} key={cur.id}/>
                    )
                })
            }
        </div>
    )
}

export default Recipes;