import { 
FileText,
Package,
ShoppingCart,
Users,
TrendingUp,
Boxes
} from "lucide-react";

import axios from "axios";
import {useEffect,useState} from "react";


function Report(){


const [products,setProducts]=useState([]);

const [search,setSearch]=useState("");

const [category,setCategory]=useState("");




function getProducts(){


axios.get(
"https://localhost:7205/api/Products"
)

.then(res=>{

setProducts(res.data)

})

.catch(err=>{

console.log(err);

alert("Failed to load report");

})

}





useEffect(()=>{

getProducts();

},[])





const filteredProducts = products.filter(p=>

p.productName
.toLowerCase()
.includes(search.toLowerCase())

&&

(category==="" || p.category===category)

);






const totalStock = products.reduce(

(total,p)=> total + Number(p.quantity),

0

);





return(


<div


className="min-h-screen bg-cover bg-center p-10"


style={{

backgroundImage:
"url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d')"

}}


>



<div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-10">





<h1 className="text-5xl font-extrabold text-center text-blue-800">

Supermarket Report

</h1>



<p className="text-center text-gray-600 mt-3 mb-10">

Complete Products and Sales Information

</p>







<div className="grid md:grid-cols-5 gap-5 mb-10">






<div className="bg-blue-600 text-white p-6 rounded-2xl hover:scale-105 transition">

<Package size={40}/>

<h2 className="text-3xl font-bold">

{products.length}

</h2>

<p>
Products
</p>

</div>








<div className="bg-green-600 text-white p-6 rounded-2xl hover:scale-105 transition">


<Boxes size={40}/>


<h2 className="text-3xl font-bold">

{totalStock}

</h2>


<p>

Total Stock

</p>


</div>










<div className="bg-orange-600 text-white p-6 rounded-2xl hover:scale-105 transition">


<ShoppingCart size={40}/>


<h2 className="text-3xl font-bold">

90

</h2>


<p>

Sales

</p>


</div>










<div className="bg-purple-600 text-white p-6 rounded-2xl hover:scale-105 transition">


<FileText size={40}/>


<h2 className="text-3xl font-bold">

15

</h2>


<p>

Reports

</p>


</div>










<div className="bg-red-600 text-white p-6 rounded-2xl hover:scale-105 transition">


<Users size={40}/>


<h2 className="text-3xl font-bold">

50

</h2>


<p>

Customers

</p>


</div>





</div>






<div className="bg-white rounded-2xl shadow p-8">





<div className="flex flex-wrap justify-between gap-4 mb-6">





<h2 className="text-3xl font-bold">

Product Report

</h2>







<input

className="border-2 rounded-xl p-3"

placeholder="Search Product"

onChange={e=>

setSearch(e.target.value)

}

/>







<select

className="border-2 rounded-xl p-3"

onChange={e=>

setCategory(e.target.value)

}

>


<option value="">

All Category

</option>


{

[...new Set(products.map(p=>p.category))]

.map(c=>(

<option key={c}>

{c}

</option>

))

}


</select>





</div>







<table className="w-full border-collapse">



<thead>


<tr className="bg-blue-700 text-white">


<th className="border p-3">

Name

</th>


<th className="border p-3">

Category

</th>


<th className="border p-3">

Price

</th>


<th className="border p-3">

Quantity

</th>


</tr>


</thead>







<tbody>


{

filteredProducts.map(p=>(


<tr

key={p.productId}

className="hover:bg-blue-100 transition"


>


<td className="border p-3">

{p.productName}

</td>



<td className="border p-3">

{p.category}

</td>



<td className="border p-3">

${p.price}

</td>



<td className="border p-3">

{p.quantity}

</td>



</tr>


))


}



</tbody>




</table>






</div>










<div className="mt-8 bg-white rounded-2xl shadow p-6">



<div className="flex gap-3 items-center">


<TrendingUp className="text-green-600"/>


<h2 className="text-2xl font-bold">

Report Summary

</h2>


</div>




<ul className="mt-4 space-y-2 text-gray-600">


<li>✔ Product management completed</li>

<li>✔ Search filtering active</li>

<li>✔ Inventory tracking available</li>

<li>✔ Database records connected</li>


</ul>



</div>







</div>



</div>


)

}


export default Report;