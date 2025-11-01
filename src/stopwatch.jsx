import { useRef, useState } from "react";

function Stopwatch(){
    var [msec,setMsec]=useState(0);
    var [sec,setSec]=useState(0);
    var [min,setMin]=useState(0);
    var watchInterval=useRef();
    function start(){
        watchInterval.current=setInterval(() => {
            console.log('setInterval')
            setMsec((s)=>{
                if(s==99){
                setMsec(0);
                setSec((cv)=>{
                    if(cv==59){
                        setMin((cm)=>{cm+1});
                    }
                    return cv+1});
            }
                return s+1});
        },10);
    }
    function stop(){
        clearInterval(watchInterval.current);
    };
    function reset(){
        clearInterval(watchInterval.current);
        setMsec(0);
        setSec(0);  
        setMin(0);
    }
    
    return(
        <div>
            <h2>Stop Watch</h2>
            <h3>{min}:{sec}:{msec}</h3>
            <button onClick={()=>{start()}}>Start</button>
            <button onClick={()=>{stop()}}>Stop</button>
            <button onClick={()=>{reset()}}>Reset</button>
        </div>
    )
}
export default Stopwatch;