import { use, useState } from "react";
import './todolist.css'
function Todolist(){
    const newTask='';
    const [tasks,setTasks]=useState([]);
    function Ntask(e,newTask){
        if(e.length!=0){
            newTask=document.getElementById('task1').value;
            setTasks([...tasks,newTask]);
            console.log(e.length);
        }
    }
    return (
        <div className='tododiv'>
            <div>
                <input type="text" name="" id="task1" />
                <button onClick={()=>{Ntask(document.getElementById('task1').value,newTask)}}>Add Task</button>
                <ul id='tul'>{
                    tasks.map((task)=>{
                        return <li>{task}</li>
                    })
                }
                </ul>
            </div>
        </div>
    )
}
export default Todolist;