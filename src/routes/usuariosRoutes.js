import express from "express"
import { registrarUsuario, login, obtenerUsuario } from "../controllers/usuariosController.js"
import { validateCredentials } from "../middlewares/validateCredentials.js"
import { verifyToken } from "../middlewares/verifyToken.js"

const router = express.Router()

router.post("/usuarios", validateCredentials, registrarUsuario)
router.post("/login", validateCredentials, login)
router.get("/usuarios", verifyToken, obtenerUsuario)

export default router
