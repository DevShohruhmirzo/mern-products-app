import React, { useEffect, useState } from 'react'
import { getProducts } from '../api'


function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProducts()
      .then((res) => {
        setProducts(res.data)
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  if (loading) return <h1>Yuklanmoqda... </h1>

  return (
    <div className='container'>
      <div className="product__main">

        {
          products.map((item) => (
            <div key={item.id} className="card">
              <img src={item.img} alt="" />
              <h2>{item.title}</h2>
              <p>{item.desc}</p>
              <p>{item.price}</p>
            </div>
          ))
        }

      </div>

    </div>
  )
}

export default Products