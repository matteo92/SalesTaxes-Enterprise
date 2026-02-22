using System.Collections.Generic;

namespace SalesTaxes.Application.Models
{
    public record ReceiptResponse(string Output, List<string> Logs);
}
