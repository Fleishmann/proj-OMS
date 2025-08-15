using Microsoft.EntityFrameworkCore;
using OrderManagement.Infrastructure.Data;
using OrderManagement.Worker;

var host = Host.CreateDefaultBuilder(args)
    .ConfigureServices((hostContext, services) =>
    {
        var conn = hostContext.Configuration.GetConnectionString("DefaultConnection");
        Console.WriteLine($"Using connection string: {conn}");

        services.AddDbContext<AppDbContext>(options =>
            options.UseNpgsql(conn));

        services.AddHostedService<Worker>();
    })
    .Build();

await host.RunAsync();