using System.Linq;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SkillTestApi.Data;
using SkillTestApi.Models;

namespace SkillTestApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UsuariosController : ControllerBase
    {
        private readonly AppDbContext db;

        public UsuariosController(AppDbContext context)
        {
            db = context;
        }

        // GET: api/usuarios
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Usuario>>> GetUsuarios([FromQuery] bool? ativo = null)
        {
            IQueryable<Usuario> query = db.Usuarios.AsNoTracking();

            if (ativo.HasValue) {
                query = query.Where(u => u.Ativo == ativo.Value);
            }

            var usuarios = await query.ToListAsync();
            return Ok(usuarios);
        }

        // GET: api/usuarios/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Usuario>> GetUsuario(int id)
        {
            var usuario = await db.Usuarios.FindAsync(id);
            if (usuario == null)
                return NotFound();
            return Ok(usuario);
        }

        // POST: api/usuarios
        [HttpPost]
        public async Task<ActionResult<Usuario>> PostUsuario(Usuario usuario)
        {
            if (usuario == null)
                return BadRequest();

            usuario.Nome = usuario.Nome?.Trim() ?? string.Empty;
            usuario.Email = usuario.Email?.Trim() ?? string.Empty;
            usuario.Ativo = usuario.Ativo;

            db.Usuarios.Add(usuario);
            await db.SaveChangesAsync();

            return CreatedAtAction(nameof(GetUsuario), new { id = usuario.Id }, usuario);

        }

        // PUT: api/usuarios/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutUsuario(int id, Usuario usuario) {
            var usuarioExistente = await db.Usuarios.FindAsync(id);
            if (usuarioExistente == null)
                return NotFound();

            usuarioExistente.Nome  = usuario.Nome?.Trim()  ?? string.Empty;
            usuarioExistente.Email = usuario.Email?.Trim() ?? string.Empty;
            usuarioExistente.Ativo = usuario.Ativo;

            await db.SaveChangesAsync();
            return NoContent();
        }

        // DELETE: api/usuarios/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUsuario(int id)
        {
            var usuario = await db.Usuarios.FindAsync(id);
            if (usuario == null)
                return NotFound();

            usuario.Ativo = false;
            await db.SaveChangesAsync();

            return NoContent();
        }
    }
}
