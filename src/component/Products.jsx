import React from 'react'
import { Link } from 'react-router'
import { motion } from 'framer-motion'
const Products = ({i}) => {
    const {_id,title,condition,image,price_min,usage} = i
    // console.log(_id)
  return (
    <motion.div initial={{
      opacity : 0,
      y:20,
      scale : 1
    }}
    whileInView={{
      opacity:1,
      y:0,
      scale :1,
      
    }}
    transition={{
        duration: 1
      }}
    >
        <article className="border-2 border-purple-600 rounded-lg p-4">
      <div className="h-56 overflow-hidden rounded-md bg-gray-100 mb-4">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>

      <div className="p-3 mb-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-gray-600">Condition: {condition} • Usage: {usage}</p>
        <p className="text-xl text-purple-700 mt-2">{price_min}</p>
      </div>
        <div className="w-full py-3 text-center border border-2 border-purple-600 text-purple-600" >
                  <Link to={`/productsDetails/${_id}`} >View Details</Link>
        </div>

    </article>

    </motion.div>
  )
}

export default Products