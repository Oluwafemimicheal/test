import React from 'react'
import { Outlet } from 'react-router-dom'
import { Profile } from '../components/Home'

const Product = () => {
  return (
    <div>
      <h1>Product layout</h1>
      <Outlet/>
    </div>
  )
}

export default Product
