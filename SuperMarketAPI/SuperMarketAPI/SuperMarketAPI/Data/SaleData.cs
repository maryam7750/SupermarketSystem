using SupermarketAPI.Models;
using Microsoft.Data.SqlClient;
using System.Data;


public class SaleData
{

    string ConnString = @"Data Source=DESKTOP-QP8KV8C\SQLEXPRESS01;
                          Initial Catalog=SupermarketDB;
                          Integrated Security=True;
                          TrustServerCertificate=True";



    // GET ALL
    public List<Sale> GetData()
    {

        List<Sale> sales = new List<Sale>();


        SqlConnection cnn = new SqlConnection(ConnString);


        string query = "SELECT * FROM Sales";


        SqlDataAdapter da = new SqlDataAdapter(query, cnn);


        DataTable dt = new DataTable();


        da.Fill(dt);



        foreach (DataRow item in dt.Rows)
        {

            sales.Add(new Sale()
            {

                SaleId = int.Parse(item["SaleId"].ToString()),

                CustomerId = int.Parse(item["CustomerId"].ToString()),

                SaleDate = DateTime.Parse(item["SaleDate"].ToString()),

                TotalAmount = decimal.Parse(item["TotalAmount"].ToString())


            });

        }


        return sales;

    }







    // INSERT
    public string Insert(Sale sale)
    {


        SqlConnection cnn = new SqlConnection(ConnString);



        string query =
        @"INSERT INTO Sales
        (CustomerId, SaleDate, TotalAmount)
        VALUES
        (@CustomerId,@SaleDate,@TotalAmount)";



        SqlCommand cmd = new SqlCommand(query, cnn);



        cmd.Parameters.AddWithValue("@CustomerId", sale.CustomerId);


        cmd.Parameters.AddWithValue("@SaleDate", sale.SaleDate);


        cmd.Parameters.AddWithValue("@TotalAmount", sale.TotalAmount);




        cnn.Open();



        int rows = cmd.ExecuteNonQuery();



        cnn.Close();




        if (rows > 0)
        {

            return "Inserted Successfully";

        }
        else
        {

            return "Insert Failed";

        }


    }








    // UPDATE

    public string Update(Sale sale)
    {


        SqlConnection cnn = new SqlConnection(ConnString);



        string query =
        @"UPDATE Sales
        SET CustomerId=@CustomerId,
            SaleDate=@SaleDate,
            TotalAmount=@TotalAmount
        WHERE SaleId=@SaleId";



        SqlCommand cmd = new SqlCommand(query, cnn);



        cmd.Parameters.AddWithValue("@SaleId", sale.SaleId);

        cmd.Parameters.AddWithValue("@CustomerId", sale.CustomerId);

        cmd.Parameters.AddWithValue("@SaleDate", sale.SaleDate);

        cmd.Parameters.AddWithValue("@TotalAmount", sale.TotalAmount);




        cnn.Open();



        int rows = cmd.ExecuteNonQuery();



        cnn.Close();




        if (rows > 0)
        {

            return "Updated Successfully";

        }
        else
        {

            return "Sale Not Found";

        }


    }









    // DELETE

    public string Delete(int id)
    {


        SqlConnection cnn = new SqlConnection(ConnString);



        string query =
        "DELETE FROM Sales WHERE SaleId=@id";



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

            return "Sale Not Found";

        }


    }



}