import { createContext, useContext, useEffect, useMemo, useState } from 'react';
const StoreContext = createContext(null);
const readStored = (key) => {
 try {
  const value = localStorage.getItem(key);
  return value ? JSON.parse(value) : [];
 } catch {
  return [];
 }
};
export function StoreProvider({children}) {
 const [cart,setCart] = useState(() => readStored('figure-cart'));
 const [saved,setSaved] = useState(() => readStored('figure-saved'));
 useEffect(() => {
  try { localStorage.setItem('figure-cart', JSON.stringify(cart)); } catch { /* Storage may be unavailable. */ }
 },[cart]);
 useEffect(() => {
  try { localStorage.setItem('figure-saved', JSON.stringify(saved)); } catch { /* Storage may be unavailable. */ }
 },[saved]);
 const addToCart = (product) => setCart(items => { const found=items.find(x=>x.id===product.id&&x.size===product.size); return found ? items.map(x=>x.id===product.id&&x.size===product.size?{...x,qty:x.qty+1}:x) : [...items,{...product,qty:1}]; });
 const removeFromCart = (id,size) => setCart(items=>items.filter(x=>x.id!==id||(size&&x.size!==size)));
 const updateQty = (id,qty,size) => setCart(items=>items.map(x=>x.id===id&&(!size||x.size===size)?{...x,qty:Math.max(1,qty)}:x));
 const toggleSaved = id => setSaved(items=>items.includes(id)?items.filter(x=>x!==id):[...items,id]);
 const value=useMemo(()=>({cart,saved,addToCart,removeFromCart,updateQty,toggleSaved,cartCount:cart.reduce((n,x)=>n+x.qty,0),subtotal:cart.reduce((n,x)=>n+x.price*x.qty,0)}),[cart,saved]);
 return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export const useStore=()=>useContext(StoreContext);
