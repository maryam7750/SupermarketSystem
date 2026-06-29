import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


function AddCustomer(){

const API="https://localhost:7205/api/Customers";

const navigate = useNavigate();


const [name,setName]=useState("");
const [phone,setPhone]=useState("");
const [address,setAddress]=useState("");



function SaveCustomer(){


const customer={

fullName:name,
phone:phone,
address:address

};



axios.post(API,customer)

.then(()=>{

alert("Customer Added");


navigate("/customers");


})


}



return(


<div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-10">


<div className="bg-white rounded-3xl shadow-xl p-8">


<h1 className="text-3xl font-bold mb-6 text-blue-700">

Add Customer

</h1>



<input

className="border p-3 rounded-xl w-full mb-4"

placeholder="Full Name"

onChange={e=>setName(e.target.value)}

/>



<input

className="border p-3 rounded-xl w-full mb-4"

placeholder="Phone"

onChange={e=>setPhone(e.target.value)}

/>



<input

className="border p-3 rounded-xl w-full mb-4"

placeholder="Address"

onChange={e=>setAddress(e.target.value)}

/>



<button

onClick={SaveCustomer}

className="bg-green-600 text-white px-6 py-3 rounded-xl"

>

Add Customer

</button>



</div>


</div>


)

}


export default AddCustomer;