using SupermarketAPI.Models;
using Microsoft.AspNetCore.Mvc;

namespace SupermarketAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SalesController : ControllerBase
    {

        SaleData db = new SaleData();
        

        [HttpGet]
        public IActionResult Get()
        {
            return Ok(db.GetData());
        }


        [HttpPost]
        public IActionResult Post(Sale sale)
        {
            return Ok(db.Insert(sale));
        }


        [HttpPut] 
        public IActionResult Put(Sale sale)
        {
            return Ok(db.Update(sale));
        }


        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            return Ok(db.Delete(id));
        }

    }
}