
import { useEffect, useState } from 'react';
import './App.css'
import image1 from './images/City-On-Winter.avif';
import image2 from './images/explore-the-world.avif';
import image3 from './images/Mountain-Clouds.avif';
import image4 from './images/Sunny-Beach.avif';
import image5 from './images/Wild-Forest.avif';

function App() {
  const [activeindex,setActiveIndex] = useState(0);
  const [images , setImages] = useState([{id:1,image:image1,isActive:false} ,
                                        {id:2,image:image2,isActive:false},
                                        {id:3,image:image3,isActive:false},
                                        {id:4,image:image4,isActive:false},
                                        {id:5,image:image5,isActive:false}]);

  const handleClick = (id) => {
    
    images.map((cur)=>{
      // console.log(cur.id,cur.isActive)
      if(cur.isActive){
        cur.isActive =false
      }
    })
    images[id-1].isActive=true;
    setActiveIndex(id-1);
    const temp = [...images];
    setImages(temp);
    console.log(temp)
  }

  return (
    <div className='main-container'>
      {images.map((image) => {
        return(
        <div  key={image.id} className={image.isActive?"image-activate":"image"} style={{backgroundImage:`url(${image.image})`}} onClick={() => handleClick(image.id)}>
      <h1 className={image.isActive?'heading':'noHeading'}>City On Winter</h1>
    </div>
        )
      })}
    {/* <div className={active1?"image-activate":"image"} style={{backgroundImage:`url(${image1})`}} onClick={handleClick1}>
      <h1 className={active1?'heading':'noHeading'}>City On Winter</h1>
    </div>

    <div className={active2?"image-activate":"image"} style={{backgroundImage:`url(${image2})`}} onClick={handleClick2}>
      <h1 className={active2?'heading':'noHeading'}>Explore The World</h1>
    </div>

    <div className={active3?"image-activate":"image"} style={{backgroundImage:`url(${image3})`}} onClick={handleClick3}>
      <h1 className={active3?'heading':'noHeading'}>Mountain Clouds</h1>
    </div>

    <div className={active4?"image-activate":"image"} style={{backgroundImage:`url(${image4})`}} onClick={handleClick4}>
      <h1 className={active4?'heading':'noHeading'}>Sunny Beach</h1>
    </div>

    <div className={active5?"image-activate":"image"} style={{backgroundImage:`url(${image5})`}} onClick={handleClick5}>
      <h1 className={active5?'heading':'noHeading'}>Wild Forest</h1>
    </div> */}
      
    </div>
  )
}

export default App
