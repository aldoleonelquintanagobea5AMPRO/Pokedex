using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddCors();
// Configure database.
builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlite("Data Source=pokemon.db"));
builder.Services.AddAntiforgery();
var app = builder.Build();

// Allow any page to read from the API.
app.UseCors(policy => policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());

app.UseAntiforgery();
app.UseStaticFiles();

// Create the database if it doesn't exist and apply migrations.
using(IServiceScope scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    context.Database.EnsureCreated();
}

app.MapGet("/PokeAPI", async (AppDbContext db) =>
{
    List<Pokemon> pokemons = await db.Pokemons.ToListAsync();
    return Results.Ok(pokemons);
});

app.MapGet("/PokeAPI/{id}", async (int id, AppDbContext db) =>
{
    Pokemon? pokemon = await db.Pokemons.FindAsync(id);
    return pokemon is not null ? Results.Ok(pokemon) : Results.NotFound();
});

app.MapPost("/PokeAPI", async (
    [FromForm] string name,
    [FromForm] string description,
    IFormCollection form,
    IFormFile image,
    AppDbContext db) =>
{
    string imageURL = string.Empty;

    string[] type = form["type"].ToArray();
    string[] weakness = form["weakness"].ToArray();

    if(image != null && image.Length > 0)
    {
        var fileName = Guid.NewGuid().ToString() + Path.GetExtension(image.FileName);
        var uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images");
        Directory.CreateDirectory(uploadsFolder);
        var filePath = Path.Combine(uploadsFolder, fileName);

        using (var stream = new FileStream(filePath, FileMode.Create))
        {
            await image.CopyToAsync(stream);
        }

        imageURL = $"/images/{fileName}";
    }

    var pokemon = new Pokemon
    {
        Name = name,
        Description = description,
        Type = type,
        Weakness = weakness,
        ImageURL = imageURL
    };

    db.Pokemons.Add(pokemon);
    await db.SaveChangesAsync();
    return Results.Created($"/PokeAPI/{pokemon.Id}", pokemon);
}).DisableAntiforgery();

app.UseHttpsRedirection();

app.Run();

class Pokemon
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string[] Type { get; set; } = Array.Empty<string>();
    public string[] Weakness { get; set; } = Array.Empty<string>();
    public string ImageURL { get; set; }= string.Empty;
}

class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options){}

    public DbSet<Pokemon> Pokemons { get; set; }
}
