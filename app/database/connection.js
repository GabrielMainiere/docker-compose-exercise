const knex = require("knex")

const DB_HOST = process.env.DB_HOST || "127.0.0.1"
const DB_PORT = Number(process.env.DB_PORT || 5433)
const DB_USER = process.env.DB_USER || "admin"
const DB_PASSWORD = process.env.DB_PASSWORD || "admin"
const DB_NAME = process.env.DB_NAME || "db_gestao_escolar"

// Faz a conexão com o banco de dados
const db = knex({
  client: "pg", // Define o PostgreSQL como driver
  // Objeto de configuração da rede e autenticação
  connection: {
    host: DB_HOST,
    port: DB_PORT,
    // Credenciais de acesso ao container Docker/Banco
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME, // Nome da database que sera utilizado
  },
})
module.exports = db

// Inicializa as tabelas no Postgres
async function initDb() {
  if (!(await db.schema.hasTable("alunos"))) {
    await db.schema.createTable("alunos", (t) => {
      t.increments("id").primary()
      t.string("nome").notNullable()
      t.string("email").unique().notNullable()
    })
  }
  if (!(await db.schema.hasTable("cursos"))) {
    await db.schema.createTable("cursos", (t) => {
      t.increments("id").primary()
      t.string("nome").notNullable()
      t.integer("cargaHoraria").notNullable()
    })
  }
  if (!(await db.schema.hasTable("matriculas"))) {
    await db.schema.createTable("matriculas", (t) => {
      t.increments("id").primary()
      t.integer("aluno_id")
        .references("id")
        .inTable("alunos")
        .onDelete("CASCADE")
      t.integer("curso_id")
        .references("id")
        .inTable("cursos")
        .onDelete("CASCADE")
    })
  }
  console.log("Banco PostgreSQL pronto no Docker!")
}
initDb()
module.exports = db
