using SalesTaxes.Application.Interfaces;
using SalesTaxes.Application.Services;
using SalesTaxes.Application.Configuration;
using SalesTaxes.Domain.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.OpenApi.Models;

var builder = WebApplication.CreateBuilder(args);

// CONFIGURAZIONE DINAMICA (OCP): Mappiamo il JSON nella classe TaxConfiguration
var taxConfig = new TaxConfiguration();
builder.Configuration.GetSection("TaxRules").Bind(taxConfig);

// Configurazione Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo { Title = "Sales Taxes Enterprise API", Version = "v1" });
});

// DEPENDENCY INJECTION (SOLID): Registriamo i componenti
builder.Services.AddSingleton<ITaxConfiguration>(taxConfig);
builder.Services.AddScoped<TaxCalculator>();
builder.Services.AddScoped<IReceiptService, ReceiptService>();

// CORS: Sviluppo Next.js
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy => policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());
});

var app = builder.Build();

app.UseSwagger();
app.UseSwaggerUI();
app.UseCors("AllowAll");

app.MapPost("/api/receipt/calculate", ([FromBody] string input, [FromServices] IReceiptService receiptService) =>
{
    try
    {
        var response = receiptService.ProcessBasket(input);
        return Results.Ok(response);
    }
    catch (Exception ex)
    {
        return Results.BadRequest(new { error = ex.Message });
    }
});

app.Run();
