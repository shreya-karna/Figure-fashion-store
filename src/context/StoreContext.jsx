import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const readStored = (key) => {
 try { return JSON.parse(localStorage.getItem(key) || '[]'); }
 catch { return []; }
};
const StoreContext = createContext(null);
export function StoreProvider({children}) {
 const [cart,setCart] = useState(() => readStored('figure-cart')); const [saved,setSaved] = useState(() => readStored('figure-saved'));
 useEffect(() => { localStorage.setItem('figure-cart', JSON.stringify(cart)); }, [cart]);
 useEffect(() => { localStorage.setItem('figure-saved', JSON.stringify(saved)); }, [saved]);
 const addToCart = (product) => setCart(items => { const cartKey=`${product.id}-${product.size || 'M'}`; const found=items.find(x=>x.cartKey===cartKey); return found ? items.map(x=>x.cartKey===cartKey?{...x,qty:x.qty+1}:x) : [...items,{...product,cartKey,qty:1}]; });
 const removeFromCart = key => setCart(items=>items.filter(x=>(x.cartKey || String(x.id))!==key));
 const updateQty = (key,qty) => setCart(items=>items.map(x=>(x.cartKey || String(x.id))===key?{...x,qty:Math.max(1,qty)}:x));
 const toggleSaved = id => setSaved(items=>items.includes(id)?items.filter(x=>x!==id):[...items,id]);
 const value=useMemo(()=>({cart,saved,addToCart,removeFromCart,updateQty,toggleSaved,cartCount:cart.reduce((n,x)=>n+x.qty,0),subtotal:cart.reduce((n,x)=>n+x.price*x.qty,0)}),[cart,saved]);
 return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export const useStore=()=>useContext(StoreContext);
