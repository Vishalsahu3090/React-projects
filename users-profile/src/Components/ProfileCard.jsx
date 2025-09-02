import { useEffect, useState } from "react";
import axios from 'axios';
import UserCard from "./UserCard";
import './ProfileCard.css';

function ProfileCard(){

    const [data,setData] = useState([]);
    const API = 'https://dummyjson.com/users';

    const getUsersData= async () =>{
        try {
            const response = await axios.get(API);
            setData(response.data.users);         
        } catch (error) {
            console.log(error);
        }
    };

    
    useEffect(()=>{
        getUsersData();
    },[])
    
    
    return(
    <div className='profile-section'>
        {data.map((cur)=>{
            return(
            <UserCard user={cur} key={cur.id} />
            )
})}
        </div>      
    )
};

export default ProfileCard;
// {return(<userdata/>)}
// ()
// function return