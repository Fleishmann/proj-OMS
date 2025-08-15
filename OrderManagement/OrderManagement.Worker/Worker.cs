using Azure.Messaging.ServiceBus;
using Microsoft.EntityFrameworkCore;
using OrderManagement.Domain.Entities;
using OrderManagement.Infrastructure.Data;
using System.Text.Json;

namespace OrderManagement.Worker
{
    public class Worker : BackgroundService
    {
        private readonly IServiceProvider _provider;
        private readonly IConfiguration _config;

        public Worker(IServiceProvider provider, IConfiguration config)
        {
            _provider = provider;
            _config = config;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            var client = new ServiceBusClient(_config["ServiceBus:ConnectionString"]);
            var processor = client.CreateProcessor(_config["ServiceBus:Queue"], new ServiceBusProcessorOptions
            {
                MaxAutoLockRenewalDuration = TimeSpan.FromMinutes(5)
            });

            processor.ProcessMessageAsync += async args =>
            {
                var json = args.Message.Body.ToString();
                var order = JsonSerializer.Deserialize<Order>(json)!;

                using var scope = _provider.CreateScope();
                var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();

                var existing = await db.Orders.FirstOrDefaultAsync(o => o.Id == order.Id, stoppingToken).ConfigureAwait(false);
                if (existing != null)
                {
                    existing.Status = OrderStatus.Processando;
                    await db.SaveChangesAsync(stoppingToken).ConfigureAwait(false);

                    await Task.Delay(5000, stoppingToken).ConfigureAwait(false); // Simula tempo de processamento

                    existing.Status = OrderStatus.Finalizado;
                    await db.SaveChangesAsync(stoppingToken).ConfigureAwait(false);
                }

                await args.CompleteMessageAsync(args.Message).ConfigureAwait(false);
            };

            processor.ProcessErrorAsync += args =>
            {
                Console.WriteLine($"Erro no processamento da mensagem:");
                Console.WriteLine($"- Exception: {args.Exception}");
                Console.WriteLine($"- Source: {args.Exception.Source}");
                Console.WriteLine($"- StackTrace: {args.Exception.StackTrace}");
                return Task.CompletedTask;
            };

            Console.WriteLine("Iniciando processamento de mensagens...");
            await processor.StartProcessingAsync(stoppingToken).ConfigureAwait(false);

            try
            {
                await Task.Delay(-1, stoppingToken);
            }
            catch (TaskCanceledException)
            {
            }

            Console.WriteLine("Parando processamento de mensagens...");
            await processor.StopProcessingAsync().ConfigureAwait(false);
            await processor.DisposeAsync().ConfigureAwait(false);
            await client.DisposeAsync().ConfigureAwait(false);
        }
    }
}
