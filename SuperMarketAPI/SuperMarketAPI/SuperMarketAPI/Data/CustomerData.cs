using SupermarketAPI.Models;
using Microsoft.Data.SqlClient;
using System.Data;

public class CustomerData
{
    string ConnString = @"Data Source=DESKTOP-QP8KV8C\SQLEXPRESS01;
                          Initial Catalog=SupermarketDB;
                          Integrated Security=True;
                          TrustServerCertificate=True";

    // GET ALL
    public List<Customer> GetData()
    {
        List<Customer> customers = new List<Customer>();

        SqlConnection cnn = new SqlConnection(ConnString);






        string query = "SELECT * FROM Customers";

        SqlDataAdapter da = new SqlDataAdapter(query, cnn);

        DataTable dt = new DataTable();

        da.Fill(dt);

        foreach (DataRow item in dt.Rows)
        {
            customers.Add(new Customer()
            {
                CustomerId = int.Parse(item["CustomerId"].ToString()),
                FullName = item["FullName"].ToString(),
                Phone = item["Phone"].ToString(),
                Address = item["Address"].ToString()
            });
        }

        return customers;
    }

    // INSERT
    public string Insert(Customer customer)
    {
        SqlConnection cnn = new SqlConnection(ConnString);

        string query =
        @"INSERT INTO Customers
        (FullName,Phone,Address)
        VALUES
        (@FullName,@Phone,@Address)";

        SqlCommand cmd = new SqlCommand(query, cnn);

        cmd.Parameters.AddWithValue("@FullName", customer.FullName);
        cmd.Parameters.AddWithValue("@Phone", customer.Phone);
        cmd.Parameters.AddWithValue("@Address", customer.Address);

        cnn.Open();
        cmd.ExecuteNonQuery();
        cnn.Close();

        return "Inserted Successfully";
    }

    // UPDATE
    public string Update(Customer customer)
    {
        SqlConnection cnn = new SqlConnection(ConnString);

        string query =
        @"UPDATE Customers
          SET FullName=@FullName,
              Phone=@Phone,
              Address=@Address
          WHERE CustomerId=@CustomerId";

        SqlCommand cmd = new SqlCommand(query, cnn);

        cmd.Parameters.AddWithValue("@CustomerId", customer.CustomerId);
        cmd.Parameters.AddWithValue("@FullName", customer.FullName);
        cmd.Parameters.AddWithValue("@Phone", customer.Phone);
        cmd.Parameters.AddWithValue("@Address", customer.Address);

        cnn.Open();
        cmd.ExecuteNonQuery();
        cnn.Close();

        return "Updated Successfully";
    }

    // DELETE
    public string Delete(int id)
    {
        SqlConnection cnn = new SqlConnection(ConnString);

        string query =
        "DELETE FROM Customers WHERE CustomerId=@id";

        SqlCommand cmd = new SqlCommand(query, cnn);

        cmd.Parameters.AddWithValue("@id", id);

        cnn.Open();

        int rows = cmd.ExecuteNonQuery();

        cnn.Close();

        if (rows == 1)
        {
            return "Delete Success";
        }
        else
        {
            return "Customer Not Found";
        }
    }
}