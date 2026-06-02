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
            // TODO: Implementar a listagem de usuários com filtro opcional por status (ativo/inativo)
            throw new NotImplementedException();
        }

        // GET: api/usuarios/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Usuario>> GetUsuario(int id)
        {
            // TODO: Implementar a busca de um usuário por ID
            throw new NotImplementedException();
        }

        // POST: api/usuarios
        [HttpPost]
        public async Task<ActionResult<Usuario>> PostUsuario(Usuario usuario)
        {
            // TODO: Implementar a criação de um novo usuário
            throw new NotImplementedException();
        }

        // PUT: api/usuarios/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutUsuario(int id, Usuario usuario)
        {
            // TODO: Implementar a atualização de um usuário existente
            throw new NotImplementedException();
        }

        // DELETE: api/usuarios/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUsuario(int id)
        {
            // TODO: Implementar a exclusão lógica do usuário (desativar)
            throw new NotImplementedException();
        }
    }
}
