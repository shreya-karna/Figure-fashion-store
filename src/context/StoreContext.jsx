import React, { createContext, useContext, useMemo, useState } from 'react';
const StoreContext = createContext(null);
export function StoreProvider({children}) {
 const [cart,setCart] = useState([]); const [saved,setSaved] = useState([]);
 const addToCart = (product) => setCart(items => { const found=items.find(x=>x.id===product.id); return found ? items.map(x=>x.id===product.id?{...x,qty:x.qty+1}:x) : [...items,{...product,qty:1}]; });
 const removeFromCart = id => setCart(items=>items.filter(x=>x.id!==id));
 const updateQty = (id,qty) => setCart(items=>items.map(x=>x.id===id?{...x,qty:Math.max(1,qty)}:x));
 const toggleSaved = id => setSaved(items=>items.includes(id)?items.filter(x=>x!==id):[...items,id]);
 const value=useMemo(()=>({cart,saved,addToCart,removeFromCart,updateQty,toggleSaved,cartCount:cart.reduce((n,x)=>n+x.qty,0),subtotal:cart.reduce((n,x)=>n+x.price*x.qty,0)}),[cart,saved]);
 return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export const useStore=()=>useContext(StoreContext);
