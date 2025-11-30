export const logger = (req, res, next) => {
  console.log(`Consulta: ${req.method} ${req.url}`)
  next()
}
