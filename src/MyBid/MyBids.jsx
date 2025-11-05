import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import Swal from "sweetalert2";
import { motion } from 'framer-motion';

const MyBids = () => {
  const { user } = use(AuthContext);
  const [bid, setBid] = useState([]);
  // console.log(bid);
  // console.log(user?.accessToken);
  useEffect(() => {
    if (user) {
      fetch(`http://localhost:3000/bids?email=${user?.email}`,{
        headers : {
          authurization : `Bearer ${user.accessToken}`
        }
      })
        .then((res) => res.json())
        .then((data) => {
          console.log(data);
          setBid(data);
        });
    }
  }, [user?.email]);

  const handleRemoveBid = (_id) => {
    // console.log(_id)

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/bids/${_id}`,{
          method : 'DELETE'
        })
        .then(res=>res.json())
        .then(data=>{
          if(data.deletedCount){
            Swal.fire({
          title: "Deleted!",
          text: "Your BID has been deleted.",
          icon: "success",
        });
          }
        const remainBid = bid.filter(i=>i._id!==_id);
          setBid(remainBid)
        
        })
        
      }
    });
  };

  return (
    <motion.div initial={{
      x : -100,
      opacity: 0
    }} 
    animate={{
      x:100,
      opacity : 1
    }}
    className="w-11/12 mx-auto">
      <div>
        <h1 className="text-center text-4xl font-bold mt-12 mb-5 ">
          My Bids : <span className="text-purple-600">{bid.length}</span>
        </h1>
        {/* table start*/}
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>SL</th>
                <th>Product</th>
                <th>Email</th>
                <th>Bid Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* row 1 */}
              {bid.map((i, idx) => (
                <tr>
                  <th>{idx + 1}</th>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                            alt="Avatar Tailwind CSS Component"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{i.buyer_name}</div>
                        <div className="text-sm opacity-50">United States</div>
                      </div>
                    </div>
                  </td>
                  <td>{i.buyer_email}</td>
                  <td>{i.bid_price}</td>
                  <td className="text-warning">{i.status}</td>
                  <th>
                    <button
                      onClick={() => handleRemoveBid(i._id)}
                      className="btn btn-outline btn-error"
                    >
                      Remove Bid
                    </button>
                  </th>
                </tr>
              ))}
              {/* row 2 */}
            </tbody>
          </table>
        </div>
        {/* table end*/}
      </div>
    </motion.div>
  );
};

export default MyBids;
