import { useState } from "react";
import { Lock, Mail, LogIn } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Login(){

const navigate = useNavigate();

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");


function login(e){

e.preventDefault();


if(email==="" || password===""){

alert("Please Fill All Fields");
return;

}

else if(!email.includes("@")){

alert("Invalid Email");
return;

}

else{

alert("Login Successfully");

navigate("/products");

}

}


return(

<div

className="min-h-screen bg-cover bg-center flex items-center justify-center p-10"

style={{
backgroundImage:
"url('https://images.unsplash.com/photo-1604719312566-8912e9227c6a')"
}}

>


<form

onSubmit={login}

className="bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-10 w-full max-w-md"

>


<div className="text-center mb-6">


<div className="bg-blue-100 rounded-full w-24 h-24 mx-auto flex items-center justify-center">


<Lock
size={55}
className="text-blue-700"
/>


</div>



<h1 className="text-4xl font-bold text-blue-800 mt-4">

Login

</h1>


<p className="text-gray-600">

Supermarket Management System

</p>


<p className="text-sm text-gray-500 mt-2">

Welcome! Please login to continue.

</p>


</div>





<div className="flex items-center border-2 border-blue-200 rounded-xl p-3 mb-4">


<Mail className="text-blue-600"/>


<input

className="outline-none w-full ml-3"

placeholder="Email"

value={email}

onChange={e=>setEmail(e.target.value)}

/>


</div>







<div className="flex items-center border-2 border-blue-200 rounded-xl p-3 mb-4">


<Lock className="text-blue-600"/>


<input

type="password"

className="outline-none w-full ml-3"

placeholder="Password"

value={password}

onChange={e=>setPassword(e.target.value)}

/>


</div>






<button

className="w-full bg-gradient-to-r from-blue-700 to-purple-700 text-white p-3 rounded-xl font-bold hover:scale-105 transition flex items-center justify-center gap-2"

>


<LogIn size={20}/>

Login


</button>





<div className="text-center mt-6 text-gray-500 text-sm">

© 2026 Supermarket Management System

</div>



</form>


</div>


)

}


export default Login;