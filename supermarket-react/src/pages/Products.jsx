import axios from "axios";
import { useEffect, useState } from "react";
import { Trash2, Edit, Search } from "lucide-react";
import { Link } from "react-router-dom";

function Products() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const API = "https://localhost:7205/api/Products";

  function getProducts() {

    axios.get(API)

      .then((res) => {
        setProducts(res.data);
      })

      .catch((err) => {
        console.log(err);
        alert("Failed to load products.");
      });

  }

  useEffect(() => {
    getProducts();
  }, []);

  function Delete(id) {

    if (!window.confirm("Delete this product?")) {
      return;
    }

    axios.delete(`${API}/${id}`)

      .then(() => {

        alert("Product Deleted Successfully");

        getProducts();

      })

      .catch((err) => {
        console.log(err);
        alert("Delete Failed");
      });

  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 p-10">

      <div className="bg-white shadow-xl rounded-2xl p-8">

        <h1 className="text-4xl font-bold text-blue-800 mb-6">
          Product Management
        </h1>

        <div className="flex items-center gap-3 mb-6 border rounded-lg p-3">

          <Search className="text-blue-600" />

          <input
            className="outline-none w-full"
            placeholder="Search Product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        <table className="w-full border-collapse">

          <thead>

            <tr className="bg-blue-700 text-white">

              <th className="p-3">Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Quantity</th>
              <th className="p-3">Action</th>

            </tr>

          </thead>

          <tbody>

            {products
              .filter((p) =>
                p.productName
                  ?.toLowerCase()
                  .includes(search.toLowerCase())
              )
              .map((p) => (

                <tr
                  key={p.productId}
                  className="hover:bg-blue-50 transition"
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

                  <td className="border p-3 flex gap-3">

                    <Link
                      to={`/update/${p.productId}`}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-800 flex gap-2 items-center"
                    >

                      <Edit size={18} />

                      Update

                    </Link>

                    <button
                      onClick={() => Delete(p.productId)}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-800 flex gap-2 items-center"
                    >

                      <Trash2 size={18} />

                      Delete

                    </button>

                  </td>

                </tr>

              ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default Products;