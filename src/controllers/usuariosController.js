import pool from "../db.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export const registrarUsuario = async (req, res) => {
  try {
    const { email, password, rol, lenguage } = req.body

    // Validación email único
    const existeEmail = await pool.query("SELECT * FROM usuarios WHERE email = $1", [email])
    if (existeEmail.rows.length > 0) {
      return res.status(400).json({ message: "El correo ya está registrado" })
    }

    const hash = await bcrypt.hash(password, 10)

    const query = "INSERT INTO usuarios (email, password, rol, lenguage) VALUES ($1,$2,$3,$4) RETURNING *"
    const values = [email, hash, rol, lenguage]

    const { rows } = await pool.query(query, values)

    res.status(201).json({ message: "Usuario registrado con éxito", usuario: rows[0] })
  } catch (error) {
    console.log("ERROR en registrarUsuario:", error)
    res.status(500).json({ message: "Error registrando usuario", error: error.message })
  }
}



export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    console.log("EMAIL RECIBIDO:", email)
    console.log("PASSWORD RECIBIDO:", password)

    const consulta = "SELECT * FROM usuarios WHERE email = $1"
    const { rows } = await pool.query(consulta, [email])

    console.log("RESULTADO QUERY:", rows)

    if (rows.length === 0) {
      console.log("Usuario NO encontrado")
      return res.status(404).json({ message: "Usuario no encontrado" })
    }

    const usuario = rows[0]
    console.log("PASSWORD HASH EN BD:", usuario.password)

    const match = await bcrypt.compare(password, usuario.password)
    console.log("COINCIDE PASSWORD?:", match)

    if (!match) {
      console.log("Password incorrecta")
      return res.status(401).json({ message: "Credenciales inválidas" })
    }

    const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "1h" })
    console.log("TOKEN GENERADO:", token)

    res.json({ token })
  } catch (error) {
    console.log("ERROR EN LOGIN:", error)
    res.status(500).json({ message: "Error en login", error: error.message })
  }
}


export const obtenerUsuario = async (req, res) => {
  try {
    const consulta = "SELECT id, email, rol, lenguage FROM usuarios WHERE email = $1"
    const { rows } = await pool.query(consulta, [req.email])

    res.json([rows[0]]) //Devolver un array, no un objeto directo
  } catch (error) {
    res.status(500).json({ message: "Error obteniendo usuario", error: error.message })
  }
}
