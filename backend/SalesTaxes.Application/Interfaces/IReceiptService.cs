using SalesTaxes.Application.Models;

namespace SalesTaxes.Application.Interfaces
{
    public interface IReceiptService
    {
        ReceiptResponse ProcessBasket(string rawInput);
    }
}
