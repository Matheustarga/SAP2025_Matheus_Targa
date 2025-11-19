import React, { useEffect, useState } from 'react'
import {
  getProducts,
  getMovements,
  createMovement,
  getProductById,
  updateProduct,
} from '../services/api.js'
import MovementForm from '../components/MovementForm.jsx'
import MovementsTable from '../components/MovementsTable.jsx'

export default function MovementsPage() {
  const [products, setProducts] = useState([])
  const [movements, setMovements] = useState([])

  const loadAll = async () => {
    const [productsData, movementsData] = await Promise.all([
      getProducts(),
      getMovements(),
    ])
    setProducts(productsData)
    setMovements(movementsData)
  }

  useEffect(() => {
    loadAll()
  }, [])

  const handleRegisterMovement = async ({ productId, type, quantity, date }) => {
    const currentUser = localStorage.getItem('currentUser') || 'Usuário'
    const product = await getProductById(productId)

    const previousQuantity = product.quantity ?? 0
    let newQuantity = previousQuantity

    if (type === 'entry') {
      newQuantity = previousQuantity + quantity
    } else {
      if (quantity > previousQuantity) {
        alert('Quantidade solicitada é maior que o estoque disponível.')
        return
      }
      newQuantity = previousQuantity - quantity
    }

    // Atualiza produto
    await updateProduct(productId, {
      ...product,
      quantity: newQuantity,
    })

    // Registra movimentação
    await createMovement({
      productId,
      type,
      quantity,
      date,
      user: currentUser,
      previousQuantity,
      newQuantity,
    })

    await loadAll()
  }

  return (
    <div>
      <h2 className="mb-2">Gestão de Estoque</h2>
      <div className="card">
        <div className="card-title">Registrar movimentação</div>
        <MovementForm products={products} onRegister={handleRegisterMovement} />
      </div>

      <div className="card mt-3">
        <div className="card-title">Histórico de movimentações</div>
        <MovementsTable movements={movements} products={products} />
      </div>
    </div>
  )
}