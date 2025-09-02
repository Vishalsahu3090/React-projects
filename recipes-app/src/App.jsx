import Recipes from './Component/Recipes';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SingleCard from './Component/SingleCard';


function App() {
  return (
    <>
    <BrowserRouter>
     <Routes>
     <Route path='/' element={<Recipes/>}></Route>

      <Route path='/singlerecipe/:id' element={<SingleCard/>} ></Route>
     </Routes>
    </BrowserRouter>
     
    </>
  )
}

export default App
