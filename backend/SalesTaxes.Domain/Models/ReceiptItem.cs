using System;

namespace SalesTaxes.Domain.Models
{
    public record ReceiptItem(int Quantity, string Name, decimal UnitPrice, bool IsExempt, bool IsImported)
    {
        // Proprietà calcolata per il nome normalizzato richiesto dal Kata (es. Input 3)
        public string DisplayName => NormalizeName(Name);

        public decimal TotalPrice => Quantity * UnitPrice;

        private string NormalizeName(string name)
        {
            if (name.Contains("of imported", StringComparison.OrdinalIgnoreCase))
            {
                // Converte "box of imported chocolates" in "imported box of chocolates"
                return "imported " + name.Replace("of imported ", "of ", StringComparison.OrdinalIgnoreCase);
            }
            return name;
        }
    }
}
