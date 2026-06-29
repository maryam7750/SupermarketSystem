using Microsoft.AspNetCore.Mvc;
using SupermarketAPI.Models;


namespace SupermarketAPI.Controllers
{

    [ApiController]
    [Route("api/[controller]")]
    public class CustomersController : ControllerBase
    {

        CustomerData db = new CustomerData();


        [HttpGet]
        public IActionResult Get()
        {
            return Ok(db.GetData());
        }



        [HttpPost]
        public IActionResult Post(Customer customer)
        {
            return Ok(db.Insert(customer));
        }



        [HttpPut]
        public IActionResult Put(Customer customer)
        {
            return Ok(db.Update(customer));
        }



        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            return Ok(db.Delete(id));
        }


    }

}