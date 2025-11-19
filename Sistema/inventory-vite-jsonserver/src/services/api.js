import axios from 'axios'

export const api = axios.create({
  baseURL: 'http://localhost:3001',
})

// Auth
export async function login(username, password) {
  const res = await api.get('/users', {
    params: { username, password },
  })
  if (res.data && res.data.length > 0) {
    return res.data[0]
  }
  throw new Error('Usuário ou senha inválidos')
}

// Products
export async function getProducts() {
  const res = await api.get('/products')
  return res.data
}

export async function createProduct(product) {
  const res = await api.post('/products', product)
  return res.data
}

export async function updateProduct(id, product) {
  const res = await api.put(`/products/${id}`, product)
  return res.data
}

export async function deleteProduct(id) {
  const res = await api.delete(`/products/${id}`)
  return res.data
}

// Movements
export async function getMovements() {
  const res = await api.get('/movements?_sort=date&_order=desc')
  return res.data
}

export async function createMovement(movement) {
  const res = await api.post('/movements', movement)
  return res.data
}

export async function getProductById(id) {
  const res = await api.get(`/products/${id}`)
  return res.data
}