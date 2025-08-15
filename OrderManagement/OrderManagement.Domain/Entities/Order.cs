namespace OrderManagement.Domain.Entities;

public enum OrderStatus
{
    Pendente,
    Processando,
    Finalizado
}

public class Order
{
    public Guid Id { get; set; }
    public string Cliente { get; set; }
    public string Produto { get; set; }
    public decimal Valor { get; set; }
    public OrderStatus Status { get; set; }
    public DateTime DataCriacao { get; set; }

    public Order()
    {
        Id = Guid.NewGuid();
        DataCriacao = DateTime.UtcNow;
        Status = OrderStatus.Pendente;
    }
}