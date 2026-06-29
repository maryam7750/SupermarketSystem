using SupermarketAPI.Models;
using Microsoft.AspNetCore.Mvc;

namespace SupermarketAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SaleDetailsController : ControllerBase
    {
        SaleDetailData db = new SaleDetailData();

        [HttpGet]
        public IActionResult Get()
        {
            return Ok(db.GetData());
        }

        [HttpPost]
        public IActionResult Post(SaleDetail detail)
        {
            return Ok(db.Insert(detail));
        }

        [HttpPut]
        public IActionResult Put(SaleDetail detail)
        {
            return Ok(db.Update(detail));
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            return Ok(db.Delete(id));
        }
    }
}