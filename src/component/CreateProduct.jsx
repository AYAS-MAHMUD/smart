
import React from 'react'
import { useAuth } from '../Hook/useAuth'
// import axios from 'axios'
// import { useAxios } from '../Hook/useAxios'
// import { axios } from 'axios';
import { useAxiosSecure } from '../Hook/useAxiosSecure';

const CreateProduct = () => {
    const {user} = useAuth()
    // const axiosInstance = useAxios()
    const axiosSecure = useAxiosSecure()
    const handleCreateProduct=(e)=>{
        e.preventDefault()
        const title = e.target.title.value;
        const image = e.target.image.value;
        const minPrice = e.target.minPrice.value;
        const maxPrice = e.target.maxPrice.value;
        // console.log(title,image,minPrice,maxPrice)
        const newProduct = {title,image,minPrice,maxPrice, email: user.email,seller_name :user.displayName}
        axiosSecure.post('/product', newProduct)
        .then(data=>{
          console.log('after secure call ',data)
        })
    }
  return (
    <div className='w-2/4 mx-auto'>
        <h1 className="text-5xl font-bold text-center mt-10 mb-6">
        Create <span className="text-primary">Products</span>
      </h1>
        <form onSubmit={handleCreateProduct}>
                      <div className=" mt-6">
                        <div className="flex flex-col mt-2">
                        <label htmlFor="">Title</label>
                        <input
                          type='text'
                          name='title'
                          placeholder="title"
                          className="input mt-2 w-full"
                        />
                      </div>
                        <div className="flex flex-col mt-2">
                        <label htmlFor="">Image URL</label>
                        <input
                          type="url"
                          name='image'
                          placeholder="https://your_img_url"
                          className="input mt-2 w-full"
                        />
                      </div>
                      </div>
                      <div className="flex flex-col mt-2">
                        <label htmlFor="">Max-Price</label>
                        <input
                          type="number"
                          name='maxPrice'
                          placeholder=""
                          className="input mt-2 w-full"
                        />
                      </div>
                      <div className="flex flex-col mt-2">
                        <label htmlFor="">Min-Price</label>
                        <input
                          type="number"
                          name="minPrice"

                          placeholder=""
                          className="input mt-2 w-full"
                        />
                      </div>
        
                      <button className="btn btn-primary w-full mt-4">
                        Create A Product
                      </button>
                    </form>
    </div>
  )
}

export default CreateProduct