import {useState} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";
import Pattern from "../components/Pattern";


export default function Login(){


const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const navigate=useNavigate();



const loginUser=async(e)=>{

e.preventDefault();


try{


const res=await axios.post(
"http://localhost:5000/api/auth/login",
{
email,
password
}
);


localStorage.setItem(
"token",
res.data.token
);


navigate("/dashboard");


}
catch(err){

alert("Login Failed");

}


}



return(

<div className="page">


<Pattern/>


<div className="card">


<h1>Welcome Back ⚡</h1>

<p>Login to manage your tasks</p>



<form onSubmit={loginUser}>


<input
placeholder="Email"
value={email}
onChange={e=>setEmail(e.target.value)}
/>



<input
type="password"
placeholder="Password"
value={password}
onChange={e=>setPassword(e.target.value)}
/>



<button>
Login
</button>



</form>



<span onClick={()=>navigate("/register")}>
Create account
</span>


</div>



<style>{`

*{
box-sizing:border-box;
}


.page{

height:100vh;
width:100%;
display:flex;
align-items:center;
justify-content:center;
position:relative;
overflow:hidden;
color:white;
background:#020617;

}


.card{

position:relative;
z-index:5;

width:380px;

padding:35px;

border-radius:25px;

background:#ffffff15;

backdrop-filter:blur(20px);

box-shadow:0 20px 60px #0008;


}



h1{
text-align:center;
}


p{

text-align:center;
color:#cbd5e1;

}



input{

width:100%;
padding:14px;
margin:10px 0;

border:none;
outline:none;

border-radius:12px;

background:#ffffff20;

color:white;

}



button{

width:100%;
padding:14px;

border:none;
border-radius:12px;

background:#7c3aed;

color:white;

cursor:pointer;

}



span{

display:block;
text-align:center;
margin-top:20px;

color:#a78bfa;

cursor:pointer;

}



`}</style>


</div>


)

}