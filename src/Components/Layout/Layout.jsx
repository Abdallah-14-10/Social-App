import React from 'react'
import MyNavbar from "../Navbar/Navbar";
import Footer from '../Footer/Footer';
import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <>
      <MyNavbar/>

      <div className="container w-[80%] mx-auto min-h-screen">
        <Outlet />
      </div>

      <Footer />
    </>
  );
}
