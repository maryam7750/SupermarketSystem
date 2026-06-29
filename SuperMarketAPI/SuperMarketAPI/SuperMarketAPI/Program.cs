var builder = WebApplication.CreateBuilder(args);


// ADD SERVICES
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();


// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact",
        policy =>
        {
            policy.AllowAnyOrigin()
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});


var app = builder.Build();


// ENABLE SWAGGER
app.UseSwagger();
app.UseSwaggerUI();

app.UseHttpsRedirection();


// CORS waa inuu ka horeeyaa Controllers
app.UseCors("AllowReact");


app.UseAuthorization();

app.MapControllers();


app.Run();