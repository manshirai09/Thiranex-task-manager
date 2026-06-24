import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Pattern from "../components/Pattern";

export default function Dashboard(){

const navigate = useNavigate();


const [tasks,setTasks] = useState([]);
const [title,setTitle] = useState("");
const [description,setDescription] = useState("");



const fetchTasks = useCallback(async()=>{

try{

const res = await API.get("/tasks");

setTasks(res.data);

}
catch(error){

console.log(error);

}

},[]);



useEffect(()=>{

fetchTasks();

},[fetchTasks]);





const handleCreateTask = async(e)=>{

e.preventDefault();


if(!title.trim()){

alert("Task title required");
return;

}


try{

await API.post("/tasks",{

title,
description

});


setTitle("");
setDescription("");

fetchTasks();


}
catch(error){

console.log(error);

}

};





const completeTask = async(task)=>{


try{


const status =
task.status==="completed"
?
"pending"
:
"completed";


await API.put(
`/tasks/${task._id}`,
{
status
}
);


fetchTasks();


}
catch(error){

console.log(error);

}

};





const deleteTask = async(id)=>{


try{

await API.delete(`/tasks/${id}`);

setTasks(
prev=>prev.filter(
task=>task._id!==id
)
);


}
catch(error){

console.log(error);

}

};





const logout = ()=>{

localStorage.removeItem("token");

navigate("/login");

};




const completedTasks = tasks.filter(
task=>task.status==="completed"
).length;


const pendingTasks = tasks.filter(
task=>task.status==="pending"
).length;





return(

<>

<style>{`


.dashboard{
min-height:100vh;
width:100%;
position:relative;
overflow:hidden;
padding:30px;
color:white;
}


.pattern-bg{
position:absolute;
top:0;
left:0;
width:100%;
height:100%;
z-index:0;
}


.content{
position:relative;
z-index:10;
}



.topbar{
display:flex;
justify-content:space-between;
align-items:center;
margin-bottom:30px;
}



.stats{
display:grid;
grid-template-columns:repeat(3,1fr);
gap:20px;
margin-bottom:25px;
}



.stat-card,
.card{

background:rgba(30,41,59,0.75);
backdrop-filter:blur(20px);

padding:25px;
border-radius:18px;

}



input{

width:100%;
padding:12px;
margin:8px 0;

background:rgba(255,255,255,0.1);

border:none;
border-radius:10px;

color:white;

}



button{

background:#7c3aed;
color:white;

border:none;
padding:10px 15px;

border-radius:10px;
cursor:pointer;

}



.task-item{

display:flex;
justify-content:space-between;
align-items:center;

background:rgba(255,255,255,0.1);

padding:15px;
border-radius:12px;

margin-bottom:12px;

}


.done-text{
text-decoration:line-through;
opacity:.5;
}


.status{

background:#fbbf24;
padding:5px 10px;
border-radius:20px;

}

`}</style>





<div className="dashboard">

<Pattern/>

<div className="content">

<div className="topbar">

<h1>⚡ Task Manager</h1>


<button onClick={logout}>
Logout
</button>


</div>





<div className="stats">


<div className="stat-card">

<h2>{tasks.length}</h2>

<p>Total Tasks</p>

</div>



<div className="stat-card">

<h2>{completedTasks}</h2>

<p>Completed</p>

</div>



<div className="stat-card">

<h2>{pendingTasks}</h2>

<p>Pending</p>

</div>


</div>







<div className="card">


<h2>Create Task</h2>


<form onSubmit={handleCreateTask}>


<input

placeholder="Task title"

value={title}

onChange={
e=>setTitle(e.target.value)
}

/>



<input

placeholder="Description"

value={description}

onChange={
e=>setDescription(e.target.value)
}

/>



<button>
Add Task
</button>



</form>


</div>








<div className="card">


<h2>My Tasks</h2>



{
tasks.length===0 ?

<p>No Tasks</p>


:

tasks.map(task=>(


<div className="task-item" key={task._id}>


<div>


<div
className={
task.status==="completed"
?
"task-name done-text"
:
"task-name"
}
>

{task.title}

</div>


<p>{task.description}</p>


<span className="status">
{task.status}
</span>


</div>



<div>


<button
onClick={()=>completeTask(task)}
>

✓

</button>


<button
onClick={()=>deleteTask(task._id)}
style={{
marginLeft:"10px",
background:"#ef4444"
}}
>

Delete

</button>


</div>



</div>


))

}


</div>



</div>   // content

</div>   // dashboard


</>
)

}


