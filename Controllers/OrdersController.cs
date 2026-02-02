using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using shoes.Models;

namespace shoes.Controllers
{
    public class OrdersController : Controller
    {
        private readonly AppDbContext _context;

        public OrdersController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        [HttpPost]
        public IActionResult PlaceOrder(
    string firstName,
    string lastName,
    string email,
    string phone,
    string address,
    string city,
    string state,
    string zip)
        {
            int? userId = HttpContext.Session.GetInt32("UserId");

            if (userId == null)
                return RedirectToAction("Login", "Account");

            var cartItems = _context.Carts
                .Include(c => c.Shoe)
                .Where(c => c.UserId == userId.Value)
                .ToList();

            if (!cartItems.Any())
                return RedirectToAction("Index", "Cart");

            // 1️⃣ Calculations
            decimal subtotal = cartItems.Sum(i => i.Shoe.Price * i.Quantity.GetValueOrDefault());
            decimal shipping = 9.99m;
            decimal tax = subtotal * 0.05m;
            decimal total = subtotal + shipping + tax;

            // 2️⃣ Create Order
            var order = new Order
            {
                UserId = userId.Value,
                OrderNumber = "ORD-" + DateTime.Now.Ticks,
                CustomerName = $"{firstName} {lastName}",
                CustomerEmail = email,
                CustomerPhone = phone,
                ShippingAddress = $"{address}, {city}, {state}, {zip}",
                Subtotal = subtotal,
                ShippingCost = shipping,
                Tax = tax,
                Total = total,
                Status = "Pending",
                PaymentStatus = "Paid",
                OrderDate = DateTime.Now
            };

            _context.Orders.Add(order);
            _context.SaveChanges(); // 🔴 Needed to get OrderId

            // 3️⃣ Create OrderItems
            foreach (var item in cartItems)
            {
                var orderItem = new OrderItem
                {
                    OrderId = order.OrderId,
                    ShoeId = item.ShoeId,
                    ShoeName = item.Shoe.Name,
                    ShoeImage = item.Shoe.Image,
                    Size = item.Size,
                    Color = item.Color,
                    Quantity = item.Quantity ?? 1,
                    Price = item.Shoe.Price,
                    Total = item.Shoe.Price * (item.Quantity ?? 1)
                };

                _context.OrderItems.Add(orderItem);
            }

            // 4️⃣ Clear Cart
            _context.Carts.RemoveRange(cartItems);

            _context.SaveChanges();

            return RedirectToAction("Success");
        }

        public IActionResult Success()
        {
            return View();
        }







        public IActionResult Index()
        {
            int? userId = HttpContext.Session.GetInt32("UserId");

            if (userId == null)
                return RedirectToAction("Login", "Account");

            var orders = _context.Orders
                .Where(o => o.UserId == userId.Value)
                .OrderByDescending(o => o.OrderDate)
                .ToList();

            return View(orders);
        }
















        // GET: Orders

        // GET: Orders/Details/5
        public async Task<IActionResult> Details(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var order = await _context.Orders
                .Include(o => o.User)
                .FirstOrDefaultAsync(m => m.OrderId == id);
            if (order == null)
            {
                return NotFound();
            }

            return View(order);
        }

        // GET: Orders/Create
        public IActionResult Create()
        {
            ViewData["UserId"] = new SelectList(_context.Users, "UserId", "UserId");
            return View();
        }

        // POST: Orders/Create
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create([Bind("OrderId,UserId,OrderNumber,CustomerName,CustomerEmail,CustomerPhone,ShippingAddress,Subtotal,ShippingCost,Tax,Total,Status,PaymentStatus,OrderDate")] Order order)
        {
            if (ModelState.IsValid)
            {
                _context.Add(order);
                await _context.SaveChangesAsync();
                return RedirectToAction(nameof(Index));
            }
            ViewData["UserId"] = new SelectList(_context.Users, "UserId", "UserId", order.UserId);
            return View(order);
        }

        // GET: Orders/Edit/5
        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var order = await _context.Orders.FindAsync(id);
            if (order == null)
            {
                return NotFound();
            }
            ViewData["UserId"] = new SelectList(_context.Users, "UserId", "UserId", order.UserId);
            return View(order);
        }

        // POST: Orders/Edit/5
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, [Bind("OrderId,UserId,OrderNumber,CustomerName,CustomerEmail,CustomerPhone,ShippingAddress,Subtotal,ShippingCost,Tax,Total,Status,PaymentStatus,OrderDate")] Order order)
        {
            if (id != order.OrderId)
            {
                return NotFound();
            }

            if (ModelState.IsValid)
            {
                try
                {
                    _context.Update(order);
                    await _context.SaveChangesAsync();
                }
                catch (DbUpdateConcurrencyException)
                {
                    if (!OrderExists(order.OrderId))
                    {
                        return NotFound();
                    }
                    else
                    {
                        throw;
                    }
                }
                return RedirectToAction(nameof(Index));
            }
            ViewData["UserId"] = new SelectList(_context.Users, "UserId", "UserId", order.UserId);
            return View(order);
        }

        // GET: Orders/Delete/5
        public async Task<IActionResult> Delete(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var order = await _context.Orders
                .Include(o => o.User)
                .FirstOrDefaultAsync(m => m.OrderId == id);
            if (order == null)
            {
                return NotFound();
            }

            return View(order);
        }

        // POST: Orders/Delete/5
        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(int id)
        {
            var order = await _context.Orders.FindAsync(id);
            if (order != null)
            {
                _context.Orders.Remove(order);
            }

            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }

        private bool OrderExists(int id)
        {
            return _context.Orders.Any(e => e.OrderId == id);
        }
    }
}
