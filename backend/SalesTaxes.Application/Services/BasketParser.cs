using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.RegularExpressions;
using SalesTaxes.Domain.Models;

namespace SalesTaxes.Application.Services
{
    // DTO per trasportare i dati grezzi dal parser al servizio
    public record RawBasketItem(int Quantity, string Name, decimal UnitPrice);

    public partial class BasketParser
    {
        [GeneratedRegex(@"^(\d+)\s+((?:(?!\s+at\s+\d).)+)\s+at\s+(\d+(\.\d{1,2})?)$", RegexOptions.IgnoreCase | RegexOptions.Compiled)]
        private static partial Regex BasketItemRegex();

        public static RawBasketItem ParseLine(string line)
        {
            var trimmedLine = line.Trim();
            if (string.IsNullOrWhiteSpace(trimmedLine)) return null;

            var match = BasketItemRegex().Match(trimmedLine);
            
            if (!match.Success)
            {
                throw new ArgumentException($"ERRORE FORMATO: '{trimmedLine}'. Deve essere: [Quantità] [Descrizione] at [Prezzo]. Esempio: 1 chocolate bar at 0.85");
            }

            int quantity = int.Parse(match.Groups[1].Value);
            string name = match.Groups[2].Value.Trim();
            decimal unitPrice = decimal.Parse(match.Groups[3].Value, System.Globalization.CultureInfo.InvariantCulture);

            return new RawBasketItem(quantity, name, unitPrice);
        }
    }
}
