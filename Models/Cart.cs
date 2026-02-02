using System;
using System.Collections.Generic;

namespace shoes.Models;

public partial class Cart
{
    public int CartId { get; set; }

    public int UserId { get; set; }

    public int ShoeId { get; set; }

    public string Size { get; set; } = null!;

    public string Color { get; set; } = null!;

    public int? Quantity { get; set; }

    public DateTime? AddedAt { get; set; }

    public virtual Shoe Shoe { get; set; } = null!;

    public virtual User User { get; set; } = null!;
}
