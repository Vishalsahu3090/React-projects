import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0);

  const handleNext=()=>{
    setCount(count+1);
  }
  const handlePrevious=()=>{
    if(count!=0){
    setCount(count-1);
    }
  }

  return (
    <>
      <div className="main-progress-container">
        
        <div className="number-container">
        <p className={count>=1?"number-active":'number'}>1</p>
        <div className={count>=1?"horizontal-active":'horizontal'}></div>
        <p className={count>=2?"number-active":'number'}>2</p>
        <div className={count>=2?"horizontal-active":'horizontal'}></div>
        <p className={count>=3?"number-active":'number'}>3</p>
        <div className={count>=3?"horizontal-active":'horizontal'}></div>
        <p className={count>=4?"number-active":'number'}>4</p>
        </div>
        
        <div className="button-container">
          <button className='btn' onClick={handlePrevious}>Prev</button>
          <button className='btn' onClick={handleNext}>Next</button>
        </div>

      </div>
        
    </>
  )
}

export default App
