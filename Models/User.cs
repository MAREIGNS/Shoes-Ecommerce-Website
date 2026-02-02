using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace shoes.Models;

public partial class User
{
    public int UserId { get; set; }
    [Required(ErrorMessage = "Name is required")]
    [StringLength(30, ErrorMessage = "Name should not exceed 30 characters")]
    [RegularExpression(@"^[a-zA-Z\s]+$", ErrorMessage = "Name can only contain letters and spaces.")]
    public string FirstName { get; set; } = null!;
    [Required(ErrorMessage = "Name is required")]
    [StringLength(30, ErrorMessage = "Name should not exceed 30 characters")]
    [RegularExpression(@"^[a-zA-Z\s]+$", ErrorMessage = "Name can only contain letters and spaces.")]
    public string LastName { get; set; } = null!;
    [Required(ErrorMessage = "Email is required")]
    [EmailAddress(ErrorMessage = "Please enter a valid Email")]
    public string Email { get; set; } = null!;
    [Required(ErrorMessage = "Password is required")]
    [RegularExpression(@"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$", ErrorMessage = "Password must be at least 8 characters long, and include uppercase, lowercase, number, and special character.")]
    [MinLength(8, ErrorMessage = "Password must be at least 8 characters long")]
    public string Password { get; set; } = null!;
    [Required(ErrorMessage = "Phone Number is required")]
    [RegularExpression(@"^\d{11}$", ErrorMessage = "Phone number must be 11 digits")]
    public string? Phone { get; set; }

    public DateTime? CreatedAt { get; set; }

    public virtual ICollection<Address> Addresses { get; set; } = new List<Address>();

    public virtual ICollection<Cart> Carts { get; set; } = new List<Cart>();

    public virtual ICollection<Order> Orders { get; set; } = new List<Order>();
}
