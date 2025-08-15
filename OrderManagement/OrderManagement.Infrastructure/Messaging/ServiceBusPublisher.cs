using Azure.Messaging.ServiceBus;
using System.Text.Json;
using OrderManagement.Domain.Entities;

namespace OrderManagement.Infrastructure.Messaging;

public class ServiceBusPublisher
{
    private readonly string _connectionString;
    private readonly string _queueName;

    public ServiceBusPublisher(string connectionString, string queueName)
    {
        _connectionString = connectionString;
        _queueName = queueName;
    }

    public async Task SendMessageAsync(Order order)
    {
        var client = new ServiceBusClient(_connectionString);
        var sender = client.CreateSender(_queueName);

        var message = new ServiceBusMessage(JsonSerializer.Serialize(order));
        await sender.SendMessageAsync(message);
    }
}
