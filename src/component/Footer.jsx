import React from "react";
import { FaFacebook, FaInstagram, FaPinterest } from "react-icons/fa";

const Footer = () => {
  return (
    <div>
      <footer className="footer footer-horizontal mt-10 footer-center bg-purple-600 text-white text-base-content rounded p-10">
        <nav className="grid grid-flow-col gap-4">
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Privacy Policy</a>
        </nav>
        <nav>
          <div className="grid grid-flow-col gap-4">
            <ul className="flex gap-6">
                <li><a href="" className="text-2xl"><FaFacebook/></a></li>
                <li><a href="" className="text-2xl"><FaInstagram/></a></li>
                <li><a href="" className="text-2xl"><FaPinterest/></a></li>
            </ul>
          </div>
        </nav>
        <aside>
          <p>
            &copy; Green Nest - All right reserved 
            
          </p>
        </aside>
      </footer>
    </div>
  );
};

export default Footer;