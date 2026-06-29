import axios from "axios";
import {useEffect,useState} from "react";
import {ShoppingCart} from "lucide-react";


function Sales(){


const [sales,setSales]=useState([]);



useEffect(()=>{


axios.get(
"https://localhost:7205/api/Sales"
)

.then(res=>{

setSales(res.data);

})


},[]);





return(


<div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-blue-100 p-10">


<div className="bg-white shadow-2xl rounded-3xl p-8">



<div className="flex items-center gap-3 mb-6">


<ShoppingCart 
size={45}
className="text-green-700"
/>


<h1 className="text-4xl font-bold text-green-800">

Sales Management

</h1>


</div>





<table className="w-full">


<thead>


<tr className="bg-green-700 text-white">


<th className="p-3">
Sale ID
</th>


<th className="p-3">
Customer ID
</th>


<th className="p-3">
Date
</th>


<th className="p-3">
Total
</th>


</tr>


</thead>




<tbody>


{

sales.map(s=>(


<tr

key={s.saleId}

className="hover:bg-green-50"

>


<td className="border p-3">

{s.saleId}

</td>


<td className="border p-3">

{s.customerId}

</td>


<td className="border p-3">

{s.saleDate}

</td>


<td className="border p-3">

${s.totalAmount}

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


export default Sales;