using System;
using SalesTaxes.Domain.Models;

namespace SalesTaxes.Domain.Services
{
    public interface ITaxConfiguration
    {
        decimal BasicTaxRate { get; }
        decimal ImportDutyRate { get; }
        string[] ExemptKeywords { get; }
    }

    public class TaxCalculator
    {
        private readonly ITaxConfiguration _config;
        private const decimal RoundingStep = 0.05m;

        public TaxCalculator(ITaxConfiguration config)
        {
            _config = config;
        }

        public decimal CalculateTax(ReceiptItem item)
        {
            decimal taxRate = 0m;
            
            if (!item.IsExempt) taxRate += _config.BasicTaxRate;
            if (item.IsImported) taxRate += _config.ImportDutyRate;

            if (taxRate == 0) return 0m;

            // Calcolo tassa unitaria e arrotondamento allo 0.05 superiore
            decimal rawUnitTax = item.UnitPrice * taxRate;
            decimal roundedUnitTax = Math.Ceiling(rawUnitTax / RoundingStep) * RoundingStep;

            return roundedUnitTax * item.Quantity;
        }
    }
}
