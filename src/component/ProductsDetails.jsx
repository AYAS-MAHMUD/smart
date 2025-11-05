import React, { use, useEffect, useRef, useState } from "react";
import { useLoaderData, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import Swal from "sweetalert2";
import axios from "axios";


const ProductsDetails = () => {
  // const da = use(ayas);

  const { user } = use(AuthContext);
  // console.log(user)
  const data = useLoaderData();
  const navigate = useNavigate();
  const bidModalref = useRef();
  // console.log(data);
  

  const {
    _id,
    title,
    price_min,
    price_max,
    email,
    category,
    image,
    status,
    location,
    seller_image,
    seller_name,
    condition,
    usage,
    description,
    seller_contact,
  } = data;
  const [bids,setBids] = useState([])
  console.log(bids)
  useEffect(()=>{
    axios.get(`http://localhost:3000/product/bids/${_id}`)
    .then(res =>{
      console.log('after axios get',data)
      setBids(res.data)
    })
    // fetch(`http://localhost:3000/product/bids/${_id}`)
    // .then(res=>res.json())
    // .then(data=>{
    //   // console.log("Bids for this product",data)
    //   setBids(data)
    // })
  },[_id])
  const handleBidSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const bid = e.target.bid.value;
    const newBid = {
      product: _id,
      buyer_name: name,
      buyer_email: email,
      bid_price: bid,
      status: "pending",
    };
    fetch("http://localhost:3000/bids", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newBid),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          bidModalref.current.close();
          Swal.fire({
            position: "top-center",
            icon: "success",
            title: "Your Bid has been placed",
            showConfirmButton: false,
            timer: 2000,
          });
          // add the new bid to the state
          newBid._id = data.insertedId;
          const newBids = [...bids,newBid]
          setBids(newBids)

        }
      });
  };
  return (
    <div className="w-10/12 mx-auto px-6 py-8">
      <button
        onClick={() => navigate(-1)}
        href="/products"
        className="inline-flex items-center text-sm text-gray-600 hover:underline mb-4"
      >
        ← Back To Products
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left: Image */}
        <div className="lg:col-span-2">
          <div className="w-full rounded-md overflow-hidden bg-gray-100 h-[520px] border border-gray-200">
            <img
              src={image || "https://via.placeholder.com/800x600?text=No+Image"}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Product Description card (below image on left) */}
          <div className="mt-6 bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold mb-3">Product Description</h3>

            <div className="flex items-center text-sm text-gray-600 mb-3">
              <div className="mr-6">
                <span className="text-violet-600 font-medium">Condition :</span>
                <span className="ml-2">{condition || "N/A"}</span>
              </div>
              <div>
                <span className="text-violet-600 font-medium">
                  Usage Time :
                </span>
                <span className="ml-2">{usage || "N/A"}</span>
              </div>
            </div>

            <hr className="border-gray-200 mb-4" />

            <p className="text-sm text-gray-500 leading-relaxed">
              {description || "No description provided."}
            </p>
          </div>
        </div>

        {/* Right: Details */}
        <div className="lg:col-span-3 space-y-6">
          <div>
            <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900">
              {title}
            </h1>

            <div className="mt-3 flex items-center gap-3">
              <span className="text-xs bg-violet-100 text-violet-700 px-3 py-1 rounded-full">
                {category || "General"}
              </span>
            </div>
          </div>

          {/* Price card */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <div className="text-2xl text-emerald-600 font-bold">
              $ {price_min} - {price_max}
            </div>
            <div className="text-sm text-gray-500 mt-1">Price starts from</div>
          </div>

          <div className="flex flex-col   gap-6">
            {/* Product details card */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold mb-4">Product Details</h3>
              <p className="text-sm text-gray-700">
                <span className="font-medium">Product ID:</span> {_id}
              </p>
              <p className="text-sm text-gray-700 mt-2">
                {/* <span className="font-medium">Posted:</span> {formatDate(created_at)} */}
              </p>
              <p className="text-sm text-gray-700 mt-2">
                <span className="font-medium">Status:</span>{" "}
                <span
                  className={`inline-block px-2 py-1 text-xs rounded-full ${
                    status === "available"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {status || "N/A"}
                </span>
              </p>
            </div>

            {/* Seller info card */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  Seller Information
                </h3>

                <div className="flex items-center gap-4">
                  <img
                    src={seller_image || "https://via.placeholder.com/80"}
                    alt={seller_name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium text-gray-800">{seller_name}</p>
                    <p className="text-sm text-gray-500">{email}</p>
                  </div>
                </div>

                <div className="mt-4 space-y-2 text-sm text-gray-700">
                  <p>
                    <span className="font-medium">Location:</span>{" "}
                    {location || "N/A"}
                  </p>
                  <p>
                    <span className="font-medium">Contact:</span>{" "}
                    {seller_contact || "N/A"}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <button
                  onClick={() => bidModalref.current.showModal()}
                  className="w-full py-3 rounded-md bg-gradient-to-r from-violet-600 to-violet-400 text-white font-semibold"
                >
                  I Want Buy This Product
                </button>

                <dialog
                  ref={bidModalref}
                  id="my_modal_5"
                  className="modal modal-bottom sm:modal-middle"
                >
                  <div className="modal-box">
                    <h3 className="font-bold text-lg text-center border-b-1 border-gray-200 pb-3">
                      Give Seller Your Offered Price!
                    </h3>
                    <form onSubmit={handleBidSubmit}>
                      <div className="flex gap-7 mt-6">
                        <div>
                          <label htmlFor="">Buyer Name</label>
                          <input
                            type="text"
                            defaultValue={user?.displayName}
                            readOnly
                            name="name"
                            placeholder="Your Name"
                            className="input mt-2"
                          />
                        </div>
                        <div>
                          <label htmlFor="">Buyer Email</label>
                          <input
                            type="email"
                            defaultValue={user?.email}
                            readOnly
                            name="email"
                            placeholder="Your Email"
                            className="input mt-2"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col mt-2">
                        <label htmlFor="">Buyer Image URL</label>
                        <input
                          type="url"
                          placeholder="https://your_img_url"
                          className="input mt-2 w-full"
                        />
                      </div>
                      <div className="flex flex-col mt-2">
                        <label htmlFor="">Place your Price</label>
                        <input
                          type="number"
                          name="bid"
                          placeholder="e.g Artisan Roasters"
                          className="input mt-2 w-full"
                        />
                      </div>
                      <div className="flex flex-col mt-2">
                        <label htmlFor="">Contact Info</label>
                        <input
                          type="number"
                          placeholder="e.g +1-555-1234"
                          className="input mt-2 w-full"
                        />
                      </div>
                      <button className="btn btn-primary w-full mt-4">
                        Submit Bid
                      </button>
                    </form>

                    <div className="modal-action ">
                      <form method="dialog">
                        {/* if there is a button in form, it will close the modal */}
                        <button className="btn mr-4">Cencel</button>
                      </form>
                    </div>
                  </div>
                </dialog>
              </div>
            </div>
          </div>

          {/* Responsive fallback: show description on large screens already shown on left,
              but if you prefer, show here too for smaller widths */}
          <div className="md:hidden bg-white rounded-lg p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold mb-3">Product Description</h3>
            <p className="text-sm text-gray-500">{description}</p>
          </div>
        </div>
      </div>
      <div className=" mt-14">
        <h1 className="text-3xl">Bids for this Product: {bids.length}</h1>
        <div>
          
           <div className="overflow-x-auto">
  <table className="table">
    {/* head */}
    <thead>
      <tr>
        <th>Sl No</th>
        <th>Name</th>
        <th>Job</th>
        <th>Favorite Color</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      {/* row 1 */}
      {
        bids.map((i,idx)=>
          <tr>
        <th>{idx+=1}</th>
        <td>
          <div className="flex items-center gap-3">
            <div className="avatar">
              <div className="mask mask-squircle h-12 w-12">
                <img
                  src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                  alt="Avatar Tailwind CSS Component" />
              </div>
            </div>
            <div>
              <div className="font-bold">{i.buyer_name}</div>
              <div className="text-sm opacity-50">$ {i.bid_price}</div>
            </div>
          </div>
        </td>
        <td>
          Zemlak, Daniel and Leannon
          <br />
          <span className="badge badge-ghost badge-sm">Desktop Support Technician</span>
        </td>
        <td>Purple</td>
        <th>
          <button className="btn btn-ghost btn-xs">details</button>
        </th>
      </tr>
        )
      }

    </tbody>
  </table>
</div>
        
          
        </div>
      </div>
    </div>
  );
};

export default ProductsDetails;
