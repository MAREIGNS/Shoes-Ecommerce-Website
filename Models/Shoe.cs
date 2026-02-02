using System;
using System.Collections.Generic;

namespace shoes.Models;

public partial class Shoe
{
    public int ShoeId { get; set; }

    public string Category { get; set; } = null!;

    public string Name { get; set; } = null!;

    public string? Description { get; set; }

    public decimal Price { get; set; }

    public decimal? OldPrice { get; set; }

    public string? Badge { get; set; }

    public string? Image { get; set; }

    public decimal? Rating { get; set; }

    public int? Reviews { get; set; }

    public string? AvailableSizes { get; set; }

    public string? AvailableColors { get; set; }

    public string? Features { get; set; }

    public int? StockQuantity { get; set; }

    public bool IsFeatured { get; set; }

    public DateTime? CreatedAt { get; set; }

    public virtual ICollection<Cart> Carts { get; set; } = new List<Cart>();

    public virtual ICollection<OrderItem> OrderItems { get; set; } = new List<OrderItem>();
}
