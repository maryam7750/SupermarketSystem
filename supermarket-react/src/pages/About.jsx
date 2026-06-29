import { Store, Database, Code, ShieldCheck } from "lucide-react";

function About() {

  return (

    <div
      className="min-h-screen bg-cover bg-center p-10"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8')"
      }}
    >

      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-10">

        <h1 className="text-5xl font-bold text-center text-blue-800 mb-5">
          About System
        </h1>

        <p className="text-center text-gray-600 text-lg mb-10">
          Supermarket Management System
          <br />
          React + ASP.NET Core Web API + SQL Server
        </p>

        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-blue-100 p-6 rounded-2xl shadow-lg hover:scale-105 transition">

            <Store
              size={55}
              className="mx-auto text-blue-700"
            />

            <h2 className="text-xl font-bold text-center mt-4">
              Supermarket
            </h2>

            <p className="text-center text-gray-600">
              Manage products easily
            </p>

          </div>

          <div className="bg-green-100 p-6 rounded-2xl shadow-lg hover:scale-105 transition">

            <Database
              size={55}
              className="mx-auto text-green-700"
            />

            <h2 className="text-xl font-bold text-center mt-4">
              Database
            </h2>

            <p className="text-center text-gray-600">
              SQL Server Management
            </p>

          </div>

          <div className="bg-purple-100 p-6 rounded-2xl shadow-lg hover:scale-105 transition">

            <Code
              size={55}
              className="mx-auto text-purple-700"
            />

            <h2 className="text-xl font-bold text-center mt-4">
              Technology
            </h2>

            <p className="text-center text-gray-600">
              React & ASP.NET Core Web API
            </p>

          </div>

          <div className="bg-orange-100 p-6 rounded-2xl shadow-lg hover:scale-105 transition">

            <ShieldCheck
              size={55}
              className="mx-auto text-orange-700"
            />

            <h2 className="text-xl font-bold text-center mt-4">
              Security
            </h2>

            <p className="text-center text-gray-600">
              Safe System Access
            </p>

          </div>

        </div>

        <div className="mt-10 bg-white rounded-2xl shadow p-8">

          <h2 className="text-3xl font-bold text-blue-800 mb-3">
            System Information
          </h2>

          <p className="text-gray-600 text-lg leading-8">
            This Supermarket Management System helps store owners manage
            products, customers, sales and reports. The system provides
            complete CRUD operations, searching, validation and API
            integration using React, ASP.NET Core Web API and SQL Server.
          </p>

        </div>

        <div className="mt-8 bg-blue-50 rounded-2xl shadow p-8">

          <h2 className="text-3xl font-bold text-blue-800 mb-4">
            Contact Information
          </h2>

          <p className="text-gray-600 mb-4">
            For more information about this project:
          </p>

          <div className="space-y-3 text-lg text-gray-700">

            <p>📧 Email: supermarket@gmail.com</p>

            <p>📞 Phone: +252 61 0000000</p>

            <p>📍 Location: Mogadishu, Somalia</p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default About;