import jwt from 'jsonwebtoken'

export const verifyToken = (req, res, next) => {
  const authorization = req.headers.authorization

  if (!authorization) {
    return res.status(401).json({ message: "Token no enviado" })
  }

  const token = authorization.split(" ")[1]

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.email = decoded.email
    next()
  } catch (error) {
    return res.status(401).json({ message: "Token inválido" })
  }
}
