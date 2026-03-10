import {  Outlet, useNavigation } from "react-router";
import Footer from "../Components/Footer";
import LoadingSpinner from "../Components/LoadingSpinner";
import Navbar from "../Components/Navbar";
import {  useState } from "react";
import { CartContext } from "../Providers/CartContext";


const RootLayout = () => {
  const [cart,setCart] = useState([])
  const navigation = useNavigation();
  // console.log(navigation.state);
  return (
    <CartContext.Provider value={{cart,setCart}}>
      <Navbar />
      {navigation.state === "loading" ? (
        <LoadingSpinner />
      ) : (
        <main className="min-h-[calc(100vh-284px)]">
          <Outlet />
        </main>
      )}

      <Footer />
    </CartContext.Provider>
  );
};

export default RootLayout;
