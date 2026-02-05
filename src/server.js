import express from 'express'

const app = express()
const port = 3000

app.get('/', (req, res) => {
  const response = {}
  response.message = 'Marcinho por favor aceite essa lição, que provavlmente vai dar errado kkkkk'
  res.send(response)
})

app.listen(port, () => {
  console.log('Server running on port 3000')
})
