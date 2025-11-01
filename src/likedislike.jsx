import { useState } from "react"
import './Likedislike.css'
function Likes(){
    var [cl,setcl]=useState(0);
    var [cd,setcd]=useState(0);
    function Likec(){
        setcl(cl+1);
    }
    function Dislike(){
        setcd(cd+1);
    }
    return (
        <div className='dlike'>
            <div>
                <button onClick={()=>{Likec()}}>Like</button>
                <b>{cl}</b>
            </div>
            <div>
                <button onClick={()=>{Dislike()}}>Dislike</button>
                <b>{cd}</b>
            </div>
        </div>
    )
}
export default Likes;