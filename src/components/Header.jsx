import { useEffect, useState } from 'react';
import { Menu, Search, ShoppingBag, X, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
export default function Header({onNavigate,active}) {
 const [menuOpen,setMenuOpen]=useState(false); const {cartCount,saved}=useStore();
 const links=['New arrivals','Women','Men','Kids','Accessories'];
 useEffect(()=> {
  const closeOnEscape = event => { if(event.key==='Escape') setMenuOpen(false); };
  window.addEventListener('keydown',closeOnEscape);
  return ()=>window.removeEventListener('keydown',closeOnEscape);
 },[]);
 const choose = link => { onNavigate(link); setMenuOpen(false); };
 return <><div className="announcement">Complimentary shipping on orders over $100 <span>—</span> Thoughtfully made, made to last.</div><header className="site-header"><button className="icon-button mobile-menu" aria-label={menuOpen?'Close menu':'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button><nav className="desktop-nav" aria-label="Main navigation">{links.map(x=><button key={x} className={active===x?'nav-link active':'nav-link'} aria-current={active===x?'page':undefined} onClick={()=>choose(x)}>{x}</button>)}</nav><button className="wordmark" onClick={()=>choose('Home')} aria-label="FIGURE home">FIGURE<span>®</span></button><div className="header-actions"><button className="icon-button search-action" aria-label="Search products" onClick={()=>choose('Search')}><Search/></button><button className="icon-button saved-action" aria-label={`Saved items, ${saved.length} items`} onClick={()=>choose('Saved')}><Heart/><small>{saved.length}</small></button><button className="icon-button bag-action" aria-label={`Shopping bag, ${cartCount} items`} onClick={()=>choose('Bag')}><ShoppingBag/><small>{cartCount}</small></button></div></header>{menuOpen&&<nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">{links.map(x=><button key={x} onClick={()=>choose(x)}>{x}</button>)}</nav>}</>;
}
