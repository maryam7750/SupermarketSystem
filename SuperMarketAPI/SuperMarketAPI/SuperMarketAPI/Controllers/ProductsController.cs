using SupermarketAPI.Models;
using Microsoft.AspNetCore.Mvc;

namespace SupermarketAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : ControllerBase
    {
        ProductData db = new ProductData();

        [HttpGet]
        public IActionResult Get()
        {
            return Ok(db.GetData());
        }

        [HttpPost]
        public IActionResult Post(Product product)
        {
            return Ok(db.Insert(product));
        }

        [HttpPut]
        public IActionResult Put(Product product)
        {
            return Ok(db.Update(product));
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            return Ok(db.Delete(id));
        }
    }
}