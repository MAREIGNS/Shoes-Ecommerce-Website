using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using shoes.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace shoes.Controllers
{
    public class CartsController : Controller
    {
        private readonly AppDbContext _context;

        public CartsController(AppDbContext context)
        {
            _context = context;
        }



        [HttpPost]
        public IActionResult AddToCart(int ShoeId, string Size, string Color)
        {
            int? userId = HttpContext.Session.GetInt32("UserId");

            if (userId == null)
            {
                return RedirectToAction("Login", "Account");
            }

            var cartItem = _context.Carts.FirstOrDefault(c =>
                c.UserId == userId.Value &&
                c.ShoeId == ShoeId &&
                c.Size == Size &&
                c.Color == Color
            );

            if (cartItem != null)
            {
                cartItem.Quantity = (cartItem.Quantity ?? 0) + 1;
            }
            else
            {
                cartItem = new Cart
                {
                    UserId = userId.Value,   // ✅ FIXED
                    ShoeId = ShoeId,
                    Size = Size,
                    Color = Color,
                    Quantity = 1,
                    AddedAt = DateTime.Now
                };

                _context.Carts.Add(cartItem);
            }

            _context.SaveChanges();

            return RedirectToAction("Cart", "Carts");
        }



        public IActionResult Cart()
        {
            int? userId = HttpContext.Session.GetInt32("UserId");

            // DEBUG (temporary)
            if (userId == null)
            {
                return Content("Session UserId is NULL");
            }

            var cartItems = _context.Carts
                .Include(c => c.Shoe)
                .Where(c => c.UserId == userId.Value)
                .ToList();

            if (!cartItems.Any())
            {
                return Content($"No cart items found for UserId = {userId}");
            }

            return View(cartItems);
        }


        public IActionResult Remove(int id)
        {
            var item = _context.Carts.Find(id);

            if (item != null)
            {
                _context.Carts.Remove(item);
                _context.SaveChanges();
            }

            return RedirectToAction("Cart","Carts");
        }


        public IActionResult Checkout()
        {
            int? userId = HttpContext.Session.GetInt32("UserId");

            if (userId == null)
            {
                return RedirectToAction("Login", "Account");
            }

            var cartItems = _context.Carts
                .Include(c => c.Shoe)
                .Where(c => c.UserId == userId.Value)
                .ToList();

            if (!cartItems.Any())
            {
                return RedirectToAction("Index", "Cart");
            }

            return View(cartItems);
        }



    }
}














//        // GET: Carts
//        public async Task<IActionResult> Index()
//        {
//            var appDbContext = _context.Carts.Include(c => c.Shoe).Include(c => c.User);
//            return View(await appDbContext.ToListAsync());
//        }

//        // GET: Carts/Details/5
//        public async Task<IActionResult> Details(int? id)
//        {
//            if (id == null)
//            {
//                return NotFound();
//            }

//            var cart = await _context.Carts
//                .Include(c => c.Shoe)
//                .Include(c => c.User)
//                .FirstOrDefaultAsync(m => m.CartId == id);
//            if (cart == null)
//            {
//                return NotFound();
//            }

//            return View(cart);
//        }

//        // GET: Carts/Create
//        public IActionResult Create()
//        {
//            ViewData["ShoeId"] = new SelectList(_context.Shoes, "ShoeId", "ShoeId");
//            ViewData["UserId"] = new SelectList(_context.Users, "UserId", "UserId");
//            return View();
//        }

//        // POST: Carts/Create
//        // To protect from overposting attacks, enable the specific properties you want to bind to.
//        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
//        [HttpPost]
//        [ValidateAntiForgeryToken]
//        public async Task<IActionResult> Create([Bind("CartId,UserId,ShoeId,Size,Color,Quantity,AddedAt")] Cart cart)
//        {
//            if (ModelState.IsValid)
//            {
//                _context.Add(cart);
//                await _context.SaveChangesAsync();
//                return RedirectToAction(nameof(Index));
//            }
//            ViewData["ShoeId"] = new SelectList(_context.Shoes, "ShoeId", "ShoeId", cart.ShoeId);
//            ViewData["UserId"] = new SelectList(_context.Users, "UserId", "UserId", cart.UserId);
//            return View(cart);
//        }

//        // GET: Carts/Edit/5
//        public async Task<IActionResult> Edit(int? id)
//        {
//            if (id == null)
//            {
//                return NotFound();
//            }

//            var cart = await _context.Carts.FindAsync(id);
//            if (cart == null)
//            {
//                return NotFound();
//            }
//            ViewData["ShoeId"] = new SelectList(_context.Shoes, "ShoeId", "ShoeId", cart.ShoeId);
//            ViewData["UserId"] = new SelectList(_context.Users, "UserId", "UserId", cart.UserId);
//            return View(cart);
//        }

//        // POST: Carts/Edit/5
//        // To protect from overposting attacks, enable the specific properties you want to bind to.
//        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
//        [HttpPost]
//        [ValidateAntiForgeryToken]
//        public async Task<IActionResult> Edit(int id, [Bind("CartId,UserId,ShoeId,Size,Color,Quantity,AddedAt")] Cart cart)
//        {
//            if (id != cart.CartId)
//            {
//                return NotFound();
//            }

//            if (ModelState.IsValid)
//            {
//                try
//                {
//                    _context.Update(cart);
//                    await _context.SaveChangesAsync();
//                }
//                catch (DbUpdateConcurrencyException)
//                {
//                    if (!CartExists(cart.CartId))
//                    {
//                        return NotFound();
//                    }
//                    else
//                    {
//                        throw;
//                    }
//                }
//                return RedirectToAction(nameof(Index));
//            }
//            ViewData["ShoeId"] = new SelectList(_context.Shoes, "ShoeId", "ShoeId", cart.ShoeId);
//            ViewData["UserId"] = new SelectList(_context.Users, "UserId", "UserId", cart.UserId);
//            return View(cart);
//        }

//        // GET: Carts/Delete/5
//        public async Task<IActionResult> Delete(int? id)
//        {
//            if (id == null)
//            {
//                return NotFound();
//            }

//            var cart = await _context.Carts
//                .Include(c => c.Shoe)
//                .Include(c => c.User)
//                .FirstOrDefaultAsync(m => m.CartId == id);
//            if (cart == null)
//            {
//                return NotFound();
//            }

//            return View(cart);
//        }

//        // POST: Carts/Delete/5
//        [HttpPost, ActionName("Delete")]
//        [ValidateAntiForgeryToken]
//        public async Task<IActionResult> DeleteConfirmed(int id)
//        {
//            var cart = await _context.Carts.FindAsync(id);
//            if (cart != null)
//            {
//                _context.Carts.Remove(cart);
//            }

//            await _context.SaveChangesAsync();
//            return RedirectToAction(nameof(Index));
//        }

//        private bool CartExists(int id)
//        {
//            return _context.Carts.Any(e => e.CartId == id);
//        }
//    }
//}
