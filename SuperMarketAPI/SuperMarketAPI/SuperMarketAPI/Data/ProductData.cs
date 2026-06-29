using SupermarketAPI.Models;
using Microsoft.Data.SqlClient;
using System.Data;

public class ProductData
{
    string ConnString = @"Data Source=DESKTOP-QP8KV8C\SQLEXPRESS01;
                          Initial Catalog=SupermarketDB;
                          Integrated Security=True;
                          TrustServerCertificate=True";


    // GET ALL DATA
    public List<Product> GetData()
    {
        List<Product> products = new List<Product>();

        SqlConnection cnn = new SqlConnection(ConnString);

        string query = "SELECT * FROM Products";

        SqlDataAdapter da = new SqlDataAdapter(query, cnn);

        DataTable dt = new DataTable();

        da.Fill(dt);


        foreach (DataRow item in dt.Rows)
        {
            products.Add(new Product()
            {
                ProductId = int.Parse(item["ProductId"].ToString()),
                ProductName = item["ProductName"].ToString(),
                Category = item["Category"].ToString(),
                Price = decimal.Parse(item["Price"].ToString()),
                Quantity = int.Parse(item["Quantity"].ToString())
            });
        }


        return products;
    }



    // SEARCH
    public List<Product> Search(string name)
    {
        List<Product> products = new List<Product>();

        SqlConnection cnn = new SqlConnection(ConnString);


        string query =
        "SELECT * FROM Products WHERE ProductName LIKE @name";


        SqlCommand cmd = new SqlCommand(query, cnn);


        cmd.Parameters.AddWithValue("@name", "%" + name + "%");


        SqlDataAdapter da = new SqlDataAdapter(cmd);


        DataTable dt = new DataTable();


        da.Fill(dt);



        foreach (DataRow item in dt.Rows)
        {
            products.Add(new Product()
            {
                ProductId = int.Parse(item["ProductId"].ToString()),
                ProductName = item["ProductName"].ToString(),
                Category = item["Category"].ToString(),
                Price = decimal.Parse(item["Price"].ToString()),
                Quantity = int.Parse(item["Quantity"].ToString())
            });
        }


        return products;
    }





    // INSERT
    public string Insert(Product product)
    {

        SqlConnection cnn = new SqlConnection(ConnString);


        string query =
        @"INSERT INTO Products
        (ProductName,Category,Price,Quantity)
        VALUES
        (@ProductName,@Category,@Price,@Quantity)";



        SqlCommand cmd = new SqlCommand(query, cnn);


        cmd.Parameters.AddWithValue("@ProductName", product.ProductName);
        cmd.Parameters.AddWithValue("@Category", product.Category);
        cmd.Parameters.AddWithValue("@Price", product.Price);
        cmd.Parameters.AddWithValue("@Quantity", product.Quantity);



        cnn.Open();


        cmd.ExecuteNonQuery();


        cnn.Close();


        return "Inserted Successfully";
    }





    // UPDATE
    public string Update(Product product)
    {

        SqlConnection cnn = new SqlConnection(ConnString);



        string query =
        @"UPDATE Products
        SET ProductName=@ProductName,
            Category=@Category,
            Price=@Price,
            Quantity=@Quantity
        WHERE ProductId=@ProductId";



        SqlCommand cmd = new SqlCommand(query, cnn);



        cmd.Parameters.AddWithValue("@ProductId", product.ProductId);
        cmd.Parameters.AddWithValue("@ProductName", product.ProductName);
        cmd.Parameters.AddWithValue("@Category", product.Category);
        cmd.Parameters.AddWithValue("@Price", product.Price);
        cmd.Parameters.AddWithValue("@Quantity", product.Quantity);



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
        "DELETE FROM Products WHERE ProductId=@id";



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
            return "Product Not Found";
        }

    }

}