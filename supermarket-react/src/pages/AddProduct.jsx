import axios from "axios";
import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";


function AddProduct(){


const navigate = useNavigate();


const [product,setProduct]=useState({

productName:"",
category:"",
price:"",
quantity:""

});



function save(e){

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


axios.post(
"https://localhost:7205/api/Products",
product
)


.then(()=>{

alert("Product Saved Successfully");


setProduct({

productName:"",
category:"",
price:"",
quantity:""

});


navigate("/products");


})

.catch(err=>{

console.log(err);

alert("Error Saving Product");

});


}



return(


<div

className="min-h-screen bg-cover bg-center flex items-center justify-center p-10"

>


<div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-8 w-full max-w-lg">



<div className="text-center mb-6">


<div className="bg-blue-100 rounded-full w-24 h-24 mx-auto flex items-center justify-center">


<ShoppingBag
size={55}
className="text-blue-700"
/>


</div>



<h1 className="text-4xl font-bold text-blue-800 mt-4">

Add Product

</h1>


<p className="text-gray-600">

Add new supermarket product

</p>


</div>





<form onSubmit={save}>


<input

className="border-2 border-blue-200 p-3 rounded-xl w-full mb-4 outline-none focus:border-blue-600"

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

className="border-2 border-blue-200 p-3 rounded-xl w-full mb-4 outline-none focus:border-blue-600"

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

className="border-2 border-blue-200 p-3 rounded-xl w-full mb-4 outline-none focus:border-blue-600"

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

className="border-2 border-blue-200 p-3 rounded-xl w-full mb-4 outline-none focus:border-blue-600"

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

Save Product

</button>



</form>



</div>


</div>


)


}


export default AddProduct;