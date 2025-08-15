using Microsoft.AspNetCore.Mvc;
using OrderManagement.Domain.Entities;
using OrderManagement.Domain.Interfaces;
using OrderManagement.Infrastructure.Messaging;

namespace OrderManagement.Api.Controllers;

[ApiController]
[Route("orders")]
public class OrdersController : ControllerBase
{
    private readonly IOrderRepository _repo;
    private readonly ServiceBusPublisher _bus;

    public OrdersController(IOrderRepository repo, ServiceBusPublisher bus)
    {
        _repo = repo;
        _bus = bus;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var orders = await _repo.GetAllAsync();
        return Ok(orders);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var order = await _repo.GetByIdAsync(id);
        return order == null ? NotFound() : Ok(order);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] Order order)
    {
        await _repo.AddAsync(order);
        await _repo.SaveChangesAsync();

        await _bus.SendMessageAsync(order);
        return CreatedAtAction(nameof(GetById), new { id = order.Id }, order);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(Guid id, [FromBody] Order updatedOrder)
    {
        if (id != updatedOrder.Id)
            return BadRequest("O ID da URL não corresponde ao ID do corpo da requisição.");

        var existingOrder = await _repo.GetByIdAsync(id);
        if (existingOrder == null)
            return NotFound();

        existingOrder.Cliente = updatedOrder.Cliente;
        existingOrder.Produto = updatedOrder.Produto;
        existingOrder.Valor = updatedOrder.Valor;

        _repo.Update(existingOrder);
        await _repo.SaveChangesAsync();

        return NoContent(); // 204
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var existingOrder = await _repo.GetByIdAsync(id);
        if (existingOrder == null)
            return NotFound();

        _repo.Delete(existingOrder);
        await _repo.SaveChangesAsync();

        return NoContent();
    }
}
