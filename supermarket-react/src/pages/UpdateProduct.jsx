import axios from "axios";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Edit3 } from "lucide-react";

function UpdateProduct(){

const { id } = useParams();

const navigate = useNavigate();

const [product,setProduct]=useState({

productId:id,
productName:"",
category:"",
price:"",
quantity:""

});

useEffect(()=>{

axios.get(

`https://localhost:7205/api/Products/${id}`

)

.then(res=>{

setProduct(res.data);

})

.catch(()=>{

alert("Product Not Found");

});

},[id]);

function update(e){

e.preventDefault();

if(

!product.productName ||
!product.category ||
!product.price ||
!product.quantity

){

alert("Please Fill All Fields");

return;

}

axios.put(

"https://localhost:7205/api/Products",

product

)

.then(()=>{

alert("Product Updated Successfully");

navigate("/products");

})

.catch(()=>{

alert("Update Failed");

});

}

return(

<div

className="min-h-screen bg-cover bg-center flex items-center justify-center p-10"

style={{

backgroundImage:
"url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d')"

}}

>

<form

onSubmit={update}

className="bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-10 w-full max-w-lg"

>

<div className="text-center mb-6">

<div className="bg-blue-100 rounded-full w-24 h-24 mx-auto flex items-center justify-center">

<Edit3
size={55}
className="text-blue-700"
/>

</div>

<h1 className="text-4xl font-bold text-blue-800 mt-4">

Update Product

</h1>

<p className="text-gray-600">

Edit existing product information

</p>

</div>

<input

className="border-2 border-blue-200 rounded-xl p-3 w-full mb-4 outline-none focus:border-blue-600"

placeholder="Product Name"

value={product.productName}

onChange={e=>

setProduct({

...product,

productName:e.target.value

})

}

/>

<input

className="border-2 border-blue-200 rounded-xl p-3 w-full mb-4 outline-none focus:border-blue-600"

placeholder="Category"

value={product.category}

onChange={e=>

setProduct({

...product,

category:e.target.value

})

}

/>

<input

type="number"

className="border-2 border-blue-200 rounded-xl p-3 w-full mb-4 outline-none focus:border-blue-600"

placeholder="Price"

value={product.price}

onChange={e=>

setProduct({

...product,

price:e.target.value

})

}

/>

<input

type="number"

className="border-2 border-blue-200 rounded-xl p-3 w-full mb-6 outline-none focus:border-blue-600"

placeholder="Quantity"

value={product.quantity}

onChange={e=>

setProduct({

...product,

quantity:e.target.value

})

}

/>

<button

className="w-full bg-gradient-to-r from-blue-700 to-purple-700 text-white p-3 rounded-xl font-bold hover:scale-105 transition"

>

Update Product

</button>

</form>

</div>

)

}

export default UpdateProduct;