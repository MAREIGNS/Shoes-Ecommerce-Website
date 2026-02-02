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
    public class ShoesController : Controller
    {
        private readonly AppDbContext _context;

        public ShoesController(AppDbContext context)
        {
            _context = context;
        }

        // GET: Shoes
        public async Task<IActionResult> Index()
        {
            return View(await _context.Shoes.ToListAsync());
        }
        public async Task<IActionResult> Admin_Dashboard()
        {
            return View(await _context.Shoes.ToListAsync());
        }

        public async Task<IActionResult> Running()
        {
            var runnerShoes = await _context.Shoes
                .Where(s => s.Category == "Running")
                .ToListAsync();

            return View(runnerShoes);
        }
        public async Task<IActionResult> Casual()
        {
            var runnerShoes = await _context.Shoes
                .Where(s => s.Category == "Casual")
                .ToListAsync();

            return View(runnerShoes);
        }
        public async Task<IActionResult> Sports()
        {
            var runnerShoes = await _context.Shoes
                .Where(s => s.Category == "Sports")
                .ToListAsync();

            return View(runnerShoes);
        }
        public async Task<IActionResult> Formal()
        {
            var runnerShoes = await _context.Shoes
                .Where(s => s.Category == "Formal")
                .ToListAsync();

            return View(runnerShoes);
        }

        // GET: Shoes/Details/5
        public async Task<IActionResult> Details(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var shoe = await _context.Shoes
                .FirstOrDefaultAsync(m => m.ShoeId == id);
            if (shoe == null)
            {
                return NotFound();
            }

            return View(shoe);
        }

        // GET: Shoes/Create
        public IActionResult Create()
        {
            return View();
        }

        // POST: Shoes/Create
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(
     [Bind("ShoeId,Category,Name,Description,Price,OldPrice,Badge,Rating,Reviews,AvailableSizes,AvailableColors,Features,StockQuantity,IsFeatured,CreatedAt")] Shoe shoe,
     IFormFile ImageFile)
        {
            if (ModelState.IsValid)
            {
                if (ImageFile != null && ImageFile.Length > 0)
                {
                    // Generate unique filename
                    var fileName = Path.GetFileNameWithoutExtension(ImageFile.FileName);
                    var extension = Path.GetExtension(ImageFile.FileName);
                    var uniqueFileName = $"{fileName}_{Guid.NewGuid()}{extension}";

                    // Path to wwwroot/images
                    var path = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot/images", uniqueFileName);

                    using (var stream = new FileStream(path, FileMode.Create))
                    {
                        await ImageFile.CopyToAsync(stream);
                    }

                    // Save relative path in DB
                    shoe.Image = $"images/{uniqueFileName}";
                }

                _context.Add(shoe);
                await _context.SaveChangesAsync();
                return RedirectToAction("Admin_Dashboard", "Shoes");
            }
            return View(shoe);
        }

        // GET: Shoes/Edit/5
        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var shoe = await _context.Shoes.FindAsync(id);
            if (shoe == null)
            {
                return NotFound();
            }
            return View(shoe);
        }

        // POST: Shoes/Edit/5
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, [Bind("ShoeId,Category,Name,Description,Price,OldPrice,Badge,Image,Rating,Reviews,AvailableSizes,AvailableColors,Features,StockQuantity,IsFeatured,CreatedAt")] Shoe shoe)
        {
            if (id != shoe.ShoeId)
            {
                return NotFound();
            }

            if (ModelState.IsValid)
            {
                try
                {
                    _context.Update(shoe);
                    await _context.SaveChangesAsync();
                }
                catch (DbUpdateConcurrencyException)
                {
                    if (!ShoeExists(shoe.ShoeId))
                    {
                        return NotFound();
                    }
                    else
                    {
                        throw;
                    }
                }
                return RedirectToAction("Admin_Dashboard", "Shoes");
            }
            return View(shoe);
        }

        // GET: Shoes/Delete/5
        public async Task<IActionResult> Delete(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var shoe = await _context.Shoes
                .FirstOrDefaultAsync(m => m.ShoeId == id);
            if (shoe == null)
            {
                return NotFound();
            }

            return View(shoe);
        }

        // POST: Shoes/Delete/5
        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(int id)
        {
            var shoe = await _context.Shoes.FindAsync(id);
            if (shoe != null)
            {
                _context.Shoes.Remove(shoe);
            }

            await _context.SaveChangesAsync();
            return RedirectToAction("Admin_Dashboard", "Shoes");
        }

        private bool ShoeExists(int id)
        {
            return _context.Shoes.Any(e => e.ShoeId == id);
        }

        public async Task<IActionResult> ViewUser()
        {

            return View(_context.Users.ToList());
        }


        //View Orders
        public async Task<IActionResult> ViewOrders()
        {
            var orders = await _context.Orders
                .Include(o => o.User)
                .Include(o => o.OrderItems)
                .ToListAsync();

            return View(orders);
        }

        // Update order status
        [HttpPost]
        public async Task<IActionResult> UpdateStatus(int id, string orderStatus)
        {
            var order = await _context.Orders.FindAsync(id);
            if (order == null) return NotFound();

            order.Status = orderStatus;   // update status
            _context.Update(order);
            await _context.SaveChangesAsync();

            //return RedirectToAction("ViewOrders","Admin");
            return RedirectToAction("ViewUsers", "Shoes");
        }
    }
}
