import React, {useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, NavLink } from 'react-router';
import { useAuth } from '../Hook/useAuth';
// import { AuthContext } from '../Provider/AuthProvider';


export default function Navbar() {
  const [open, setOpen] = useState(false);

    // const {user,signOutUser} =use(AuthContext)
    const {user,signOutUser} = useAuth()
    console.log(user)
    const handleLogout=()=>{
    signOutUser()
      .then(()=>{

      })
      .catch(error=>{
        console.log(error)
      })

      }
  return (
    <header className="w-full bg-white shadow-sm">
      <nav className="container mx-auto px-4 py-3 flex items-center justify-between">
   
        <div className="flex items-center gap-3">
          <span className="font-bold text-[28px] "><span className='text-purple-600'>Smart</span>Deal</span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <NavLink to='/' className="hover:text-green-600 text-md font-semibold">Home</NavLink>
          <NavLink to='/allProducts' className="hover:text-green-600 text-md font-semibold">All Products</NavLink>
           <NavLink to='/myproducts' className="hover:text-green-600 text-md font-semibold">My Products</NavLink>
           <NavLink to='/mybids' className="hover:text-green-600 text-md font-semibold">My Bids</NavLink> 
           <NavLink to='/createProduct' className="hover:text-green-600 text-md font-semibold">Create A Product</NavLink> 
        </div>
        <div className='btn btn-primary'>
            {
                user? <div> <button onClick={handleLogout} className=" text-md font-semibold">Log Out</button></div> :
                        <Link to='/login' className=" text-md font-semibold">Login</Link>
            }  
        </div>
        {/* Mobile er jonno toggle icon */}
        <div className="md:hidden">
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((s) => !s)}
            className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              {open ? (
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="md:hidden overflow-hidden">
            <div className="px-4 pb-4 space-y-3">
              <NavLink to='/' className="block py-2 border-b text-md font-semibold">Home</NavLink>
              <NavLink to='/allProducts' className="block py-2 border-b text-md font-semibold">All Products</NavLink>
              <NavLink to='/myproducts' className="hover:text-green-600 border-b py-2 text-md font-semibold">My Products</NavLink>
              <NavLink to='/mybids' className="hover:text-green-600 text-md border-b py-2 font-semibold">My Bids</NavLink>
            <div>
              
            {
                user? <div><img className='h-20 w-20 rounded-full' src={user.photoURL} alt="" />  <button onClick={handleLogout} className=" text-md font-semibold">Log Out</button></div> :
                        <div><Link to='/login' className=" text-md font-semibold">Login</Link></div>
            }  
        </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}