import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-800 via-purple-700 to-indigo-800 text-white shadow-lg">

      <div className="container mx-auto flex justify-between items-center px-6 py-4">


        <h1 className="text-2xl font-bold tracking-wide hover:text-yellow-300 transition">
          SuperMarket System
        </h1>



        <div className="flex gap-6 font-medium">


          <Link
            to="/"
            className="hover:text-yellow-300 hover:scale-110 transition"
          >
            Home
          </Link>



          <Link
            to="/login"
            className="hover:text-yellow-300 hover:scale-110 transition"
          >
            Login
          </Link>




          <Link
            to="/products"
            className="hover:text-yellow-300 hover:scale-110 transition"
          >
            Products
          </Link>




          <Link
            to="/add"
            className="hover:text-yellow-300 hover:scale-110 transition"
          >
            Add Product
          </Link>





          <Link
            to="/update/1"
            className="hover:text-yellow-300 hover:scale-110 transition"
          >
            Update Product
          </Link>





          <Link
            to="/customers"
            className="hover:text-yellow-300 hover:scale-110 transition"
          >
            Customers
          </Link>


          <Link
            to="/AddCustomer"
            className="hover:text-yellow-300 hover:scale-110 transition"
          >
            Add Customer
          </Link>





          <Link
            to="/about"
            className="hover:text-yellow-300 hover:scale-110 transition"
          >
            About / Contact
          </Link>





          <Link
            to="/report"
            className="hover:text-yellow-300 hover:scale-110 transition"
          >
            Report
          </Link>


        </div>


      </div>

    </nav>
  );
}


export default Navbar;