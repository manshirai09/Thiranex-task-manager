import {useState, useContext} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";
import {ThemeContext} from "../context/ThemeContext";
import Pattern from "../components/Pattern";

function Register(){

const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const {dark,toggleTheme}=useContext(ThemeContext);

const navigate=useNavigate();



const registerUser=async(e)=>{

e.preventDefault();


try{

await axios.post(
"http://localhost:5000/api/auth/register",
{
name,
email,
password
}
);


alert("Register Successful");

navigate("/login");


}
catch(error){

alert(
error.response?.data?.message ||
"Registration Failed"
);

}

}

<div className="auth-page">

<Pattern/>

<div className="auth-content">

<AuthCard>
...
</AuthCard>

</div>

</div>

return(

<>

<style>{`

// .page{

// min-height:100vh;
// background:#0f172a;

// display:flex;
// justify-content:center;
// align-items:center;

// color:white;

// }

.auth-page{
height:100vh;
position:relative;
overflow:hidden;
}


.auth-content{
position:relative;
z-index:10;
display:flex;
justify-content:center;
align-items:center;
height:100%;
}

.page.light{

background:#f8fafc;
color:#111827;

}



.auth-card{

width:400px;
padding:35px;

background:#1e293b;

border-radius:20px;

box-shadow:0 20px 50px #0005;

}



.page.light .auth-card{

background:white;

}



input{

width:100%;
padding:12px;

margin:10px 0;

background:#334155;

border:none;

border-radius:10px;

color:white;

}



.page.light input{

background:#e2e8f0;
color:#111;

}



button{

cursor:pointer;

}



.theme-btn{

padding:8px 15px;

background:#7c3aed;

color:white;

border:none;

border-radius:10px;

margin-bottom:20px;

}



.submit-btn{

width:100%;

padding:12px;

background:#7c3aed;

color:white;

border:none;

border-radius:10px;

margin-top:10px;

}



`}</style>



<div className={dark ? "page" : "page light"}>


<div className="auth-card">



<button
type="button"
className="theme-btn"
onClick={toggleTheme}
>

{dark ? " Light":"🌙 Dark"}

</button>



<h1>
Create Account 
</h1>



<form onSubmit={registerUser}>


<input

placeholder="Name"

value={name}

onChange={(e)=>setName(e.target.value)}

/>



<input

placeholder="Email"

type="email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>



<input

placeholder="Password"

type="password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>



<button
className="submit-btn"
type="submit"
>

Register

</button>


</form>



<p>

Already have account?

<span

onClick={()=>navigate("/login")}

style={{
color:"#a78bfa",
cursor:"pointer",
marginLeft:"5px"
}}

>

Login

</span>

</p>



</div>


</div>


</>

)

}


export default Register;