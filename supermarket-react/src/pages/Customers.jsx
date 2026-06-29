import axios from "axios";
import { useEffect, useState } from "react";
import { Users, Trash2 } from "lucide-react";


function Customers(){


const [customers,setCustomers]=useState([]);

const [search,setSearch]=useState("");



function getCustomers(){

axios.get(
"https://localhost:7205/api/Customers"
)

.then(res=>{

setCustomers(res.data);

})

}



useEffect(()=>{

getCustomers();

},[]);




function Delete(id){


if(!window.confirm("Delete this customer?"))
return;


axios.delete(
`https://localhost:7205/api/Customers/${id}`
)

.then(()=>{

alert("Customer Deleted");

getCustomers();

})

}





return(


<div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 p-10">


<div className="bg-white shadow-2xl rounded-3xl p-8">



<div className="flex items-center gap-3 mb-6">


<Users size={45} className="text-blue-700"/>


<h1 className="text-4xl font-bold text-blue-800">

Customer Management

</h1>


</div>




<input

className="border-2 p-3 rounded-xl w-full mb-6"

placeholder="Search Customer..."

onChange={e=>setSearch(e.target.value)}

/>





<table className="w-full">


<thead>

<tr className="bg-blue-700 text-white">


<th className="p-3">Name</th>

<th className="p-3">Phone</th>

<th className="p-3">Address</th>

<th className="p-3">Action</th>


</tr>

</thead>



<tbody>


{

customers

.filter(c=>

c.fullName
.toLowerCase()
.includes(search.toLowerCase())

)

.map(c=>(


<tr key={c.customerId}

className="hover:bg-blue-50"


>


<td className="border p-3">

{c.fullName}

</td>



<td className="border p-3">

{c.phone}

</td>




<td className="border p-3">

{c.address}

</td>



<td className="border p-3">


<button

onClick={()=>Delete(c.customerId)}

className="bg-red-600 text-white px-4 py-2 rounded-lg"

>

<Trash2 size={18}/>

Delete

</button>


</td>


</tr>


))


}



</tbody>


</table>




</div>


</div>


)


}


export default Customers;