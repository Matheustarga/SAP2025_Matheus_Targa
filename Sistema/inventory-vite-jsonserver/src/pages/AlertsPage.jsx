import React, { useEffect, useState } from 'react'
import { getProducts } from '../services/api.js'

export default function AlertsPage() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    async function load() {
      const data = await getProducts()
      setProducts(data)
    }
    load()
  }, [])

  const lowStockProducts = products.filter(
    (p) => p.quantity <= p.minStock
  )

  return (
    <div>
      <h2 className="mb-2">Alertas de Estoque Mínimo</h2>
      <div className="card">
        <div className="card-title">Produtos com estoque crítico</div>
        <p style={{ fontSize: '0.9rem', color: '#6b7280', marginBottom: '0.75rem' }}>
          Abaixo estão os produtos cujo estoque atual está igual ou abaixo do estoque mínimo
          configurado. Esses itens devem ser priorizados para reposição.
        </p>
        <table className="table">
          <thead>
            <tr>
              <th>Produto</th>
              <th>Categoria</th>
              <th className="text-right">Estoque atual</th>
              <th className="text-right">Estoque mínimo</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {lowStockProducts.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td className="text-right">{p.quantity ?? 0}</td>
                <td className="text-right">{p.minStock ?? 0}</td>
                <td>
                  <span className="badge badge-alert">Abaixo do mínimo</span>
                </td>
              </tr>
            ))}
            {lowStockProducts.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center">
                  Nenhum produto com estoque abaixo do mínimo no momento.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}