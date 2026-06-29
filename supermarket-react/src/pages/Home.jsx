import { Package, FileText, Users, Lock } from "lucide-react";
import { Link } from "react-router-dom";


function Home(){

return(

<div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100">


<div className="text-center py-20 px-5">


<h1 className="text-5xl font-extrabold text-blue-800 mb-6">

Supermarket Management System

</h1>


<p className="text-xl text-gray-600">

Manage Products, Reports and System Information Easily

</p>


</div>





<div className="grid md:grid-cols-4 gap-6 px-10 pb-16">





<Link to="/products">

<div className="bg-white shadow-xl rounded-xl p-6 text-center hover:scale-105 transition cursor-pointer">


<Package 
size={50}
className="mx-auto text-blue-600 mb-3"
/>


<h2 className="text-3xl font-bold text-blue-700">

120

</h2>


<p className="text-gray-600 text-xl">

Products

</p>


</div>

</Link>







<Link to="/report">


<div className="bg-white shadow-xl rounded-xl p-6 text-center hover:scale-105 transition cursor-pointer">


<FileText
size={50}
className="mx-auto text-purple-600 mb-3"
/>


<h2 className="text-3xl font-bold text-purple-700">

15

</h2>


<p className="text-gray-600 text-xl">

Report

</p>


</div>


</Link>







<Link to="/about">


<div className="bg-white shadow-xl rounded-xl p-6 text-center hover:scale-105 transition cursor-pointer">


<Users
size={50}
className="mx-auto text-green-600 mb-3"
/>


<h2 className="text-3xl font-bold text-green-700">

1

</h2>


<p className="text-gray-600 text-xl">

About

</p>


</div>


</Link>







<Link to="/login">


<div className="bg-white shadow-xl rounded-xl p-6 text-center hover:scale-105 transition cursor-pointer">


<Lock
size={50}
className="mx-auto text-red-600 mb-3"
/>


<h2 className="text-3xl font-bold text-red-700">

Login

</h2>


<p className="text-gray-600 text-xl">

Account

</p>


</div>


</Link>






</div>






<div className="px-10 pb-20">


<div className="bg-white shadow-xl rounded-2xl p-10 text-center">


<h2 className="text-3xl font-bold text-gray-800">

Welcome Dashboard

</h2>


<p className="text-gray-600 mt-3">

Supermarket system for managing products and reports.

</p>


</div>


</div>



</div>

)

}


export default Home;