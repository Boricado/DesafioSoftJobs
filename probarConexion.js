import pool from './src/db.js'

try {
  const result = await pool.query('SELECT NOW()')
  console.log('Conectado correctamente a PostgreSQL:', result.rows[0])
} catch (error) {
  console.log('Error conectando a la base de datos:', error.message)
}
