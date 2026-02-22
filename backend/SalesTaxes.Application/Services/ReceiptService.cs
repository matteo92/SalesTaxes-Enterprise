using System.Text;
using SalesTaxes.Application.Interfaces;
using SalesTaxes.Application.Models;
using SalesTaxes.Domain.Models;
using SalesTaxes.Domain.Services;

namespace SalesTaxes.Application.Services
{
    public class ReceiptService : IReceiptService
    {
        private readonly TaxCalculator _taxCalculator;
        private readonly ITaxConfiguration _taxConfig;

        public ReceiptService(TaxCalculator taxCalculator, ITaxConfiguration taxConfig)
        {
            _taxCalculator = taxCalculator;
            _taxConfig = taxConfig;
        }

        public ReceiptResponse ProcessBasket(string rawInput)
        {
            if (string.IsNullOrWhiteSpace(rawInput)) 
                throw new ArgumentException("Il carrello non può essere vuoto.");

            var lines = rawInput.Split(new[] { "\n", "\r" }, StringSplitOptions.RemoveEmptyEntries);
            var logs = new List<string> { 
                "[CORE] Inizializzazione Pipeline Clean Architecture...",
                $"[CORE] Processing {lines.Length} items con regole dinamiche." 
            };

            var processedItems = lines
                .Select(line => {
                    try {
                        var raw = BasketParser.ParseLine(line);
                        
                        // CONFIGURAZIONE DINAMICA: Uso delle parole chiave dal JSON
                        bool isImported = raw.Name.Contains("imported", StringComparison.OrdinalIgnoreCase);
                        bool isExempt = _taxConfig.ExemptKeywords.Any(k => raw.Name.Contains(k, StringComparison.OrdinalIgnoreCase));
                        
                        var item = new ReceiptItem(raw.Quantity, raw.Name, raw.UnitPrice, isExempt, isImported);
                        var tax = _taxCalculator.CalculateTax(item);
                        
                        logs.Add($"[STRATEGY] {item.Quantity}x '{item.DisplayName}' -> Tax: {tax:F2}");
                        return new { Item = item, Tax = tax };
                    }
                    catch (Exception ex) {
                        logs.Add($"[ERROR] Fallimento riga: '{line}'. Dettaglio: {ex.Message}");
                        throw new InvalidOperationException($"Errore: {ex.Message}");
                    }
                })
                .ToList();

            var outputBuilder = new StringBuilder();
            
            foreach (var p in processedItems)
            {
                outputBuilder.AppendLine($"{p.Item.Quantity} {p.Item.DisplayName}: {(p.Item.TotalPrice + p.Tax):F2}");
            }

            decimal totalTaxes = processedItems.Sum(p => p.Tax);
            decimal totalCost = processedItems.Sum(p => p.Item.TotalPrice) + totalTaxes;

            outputBuilder.AppendLine($"Sales Taxes: {totalTaxes:F2}");
            outputBuilder.Append($"Total: {totalCost:F2}");

            logs.Add($"[FINAL] Summation Complete. Rules loaded from appsettings.json.");

            return new ReceiptResponse(outputBuilder.ToString(), logs);
        }
    }
}
