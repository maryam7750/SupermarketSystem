using SupermarketAPI.Models;
using Microsoft.Data.SqlClient;
using System.Data;

public class SaleDetailData
{
    string ConnString = @"Data Source=DESKTOP-QP8KV8C\SQLEXPRESS01;
                          Initial Catalog=SupermarketDB;
                          Integrated Security=True;
                          TrustServerCertificate=True";

    public List<SaleDetail> GetData()
    {
        List<SaleDetail> details = new List<SaleDetail>();

        SqlConnection cnn = new SqlConnection(ConnString);

        string query = "SELECT * FROM SaleDetails";

        SqlDataAdapter da = new SqlDataAdapter(query, cnn);

        DataTable dt = new DataTable();

        da.Fill(dt);

        foreach (DataRow item in dt.Rows)
        {
            details.Add(new SaleDetail()
            {
                SaleDetailId = int.Parse(item["SaleDetailId"].ToString()),
                SaleId = int.Parse(item["SaleId"].ToString()),
                ProductId = int.Parse(item["ProductId"].ToString()),
                Quantity = int.Parse(item["Quantity"].ToString()),
                Price = int.Parse(item["Price"].ToString())
            });
        }

        return details;
    }

    // INSERT
    public string Insert(SaleDetail detail)
    {
        SqlConnection cnn = new SqlConnection(ConnString);

        string query =
        @"INSERT INTO SaleDetails
    (SaleId,ProductId,Quantity,Price)
    VALUES
    (@SaleId,@ProductId,@Quantity,@Price)";

        SqlCommand cmd = new SqlCommand(query, cnn);

        cmd.Parameters.AddWithValue("@SaleId", detail.SaleId);
        cmd.Parameters.AddWithValue("@ProductId", detail.ProductId);
        cmd.Parameters.AddWithValue("@Quantity", detail.Quantity);
        cmd.Parameters.AddWithValue("@Price", detail.Price);

        cnn.Open();

        cmd.ExecuteNonQuery();   

        cnn.Close();

        return "Inserted Successfully";
    }

    public string Update(SaleDetail detail)
    {
        SqlConnection cnn = new SqlConnection(ConnString);

        string query =
        @"UPDATE SaleDetails
          SET SaleId=@SaleId,
              ProductId=@ProductId,
              Quantity=@Quantity,
              Price=@Price
          WHERE SaleDetailId=@SaleDetailId";

        SqlCommand cmd = new SqlCommand(query, cnn);

        cmd.Parameters.AddWithValue("@SaleDetailId", detail.SaleDetailId);
        cmd.Parameters.AddWithValue("@SaleId", detail.SaleId);
        cmd.Parameters.AddWithValue("@ProductId", detail.ProductId);
        cmd.Parameters.AddWithValue("@Quantity", detail.Quantity);
        cmd.Parameters.AddWithValue("@Price", detail.Price);

        cnn.Open();
        cmd.ExecuteNonQuery();
        cnn.Close();

        return "Updated Successfully";
    }

    public string Delete(int id)
    {
        SqlConnection cnn = new SqlConnection(ConnString);

        string query = "DELETE FROM SaleDetails WHERE SaleDetailId=@id";

        SqlCommand cmd = new SqlCommand(query, cnn);

        cmd.Parameters.AddWithValue("@id", id);

        cnn.Open();

        int rows = cmd.ExecuteNonQuery();

        cnn.Close();

        if (rows == 1)
            return "Delete Success";
        else
            return "SaleDetail Not Found";
    }
}