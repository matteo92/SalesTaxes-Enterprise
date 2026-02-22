using SalesTaxes.Domain.Services;
using System;

namespace SalesTaxes.Application.Configuration
{
    public class TaxConfiguration : ITaxConfiguration
    {
        public decimal BasicTaxRate { get; set; }
        public decimal ImportDutyRate { get; set; }
        public string[] ExemptKeywords { get; set; } = Array.Empty<string>();
    }
}
