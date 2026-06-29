import { BrowserRouter, Routes, Route } from "react-router-dom";


import Navbar from "./components/Navbar";


import Home from "./pages/Home";
import Login from "./pages/Login";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import UpdateProduct from "./pages/UpdateProduct";
import Report from "./pages/Report";
import About from "./pages/About";
import Customers from "./pages/Customers";
import AddCustomer from "./pages/AddCustomer";



function App(){


return(


<BrowserRouter>


<Navbar />


<Routes>


<Route 
path="/" 
element={<Home />} 
/>


<Route 
path="/login" 
element={<Login />} 
/>


<Route 
path="/products" 
element={<Products />} 
/>


<Route 
path="/customers" 
element={<Customers/>}
/>


<Route 
path="/AddCustomer" 
element={<AddCustomer/>}
/>


<Route 
path="/add" 
element={<AddProduct />} 
/>


<Route 
path="/update/:id" 
element={<UpdateProduct />} 
/>


<Route 
path="/report" 
element={<Report />} 
/>


<Route 
path="/about" 
element={<About />} 
/>



</Routes>


</BrowserRouter>


)


}


export default App;