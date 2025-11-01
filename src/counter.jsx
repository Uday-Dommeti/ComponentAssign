import { useState } from 'react';
import './Counter.css'
function Counter(){
    var [count,setCountfn]=useState(0);
    function IncCount(){
        setCountfn(count+1);
    }
    function DecCount(){
        setCountfn(count-1);
    }
    return (
      <div className='outer'>
        <div className='countdiv'>
          <h2>Counter:{count}</h2>
          <div>
            <button onClick={()=>{IncCount()}}>Increment</button>
            <button onClick={()=>{DecCount()}}>Decrement</button>
          </div>
        </div>
      </div>
    )
}
export default Counter;