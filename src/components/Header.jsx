import { useState } from 'react';
import { Menu, Search, ShoppingBag, X, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
export default function Header({onNavigate,active}) {
 const [menuOpen,setMenuOpen]=useState(false); const {cartCount,saved}=useStore();
 const links=['New arrivals','Women','Men','Kids','Accessories'];
 return <><div className="announcement">Complimentary shipping on orders over $100 <span>—</span> Thoughtfully made, made to last.</div><header className="site-header"><button className="icon-button mobile-menu" aria-label="Open menu" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button><nav className="desktop-nav">{links.map(x=><button key={x} className={active===x?'nav-link active':'nav-link'} onClick={()=>onNavigate(x)}>{x}</button>)}</nav><button className="wordmark" onClick={()=>onNavigate('Home')}>FIGURE<span>®</span></button><div className="header-actions"><button className="icon-button search-action" aria-label="Search" onClick={()=>onNavigate('Search')}><Search/></button><button className="icon-button saved-action" aria-label="Saved items" onClick={()=>onNavigate('Saved')}><Heart/><small>{saved.length}</small></button><button className="icon-button bag-action" aria-label="Shopping bag" onClick={()=>onNavigate('Bag')}><ShoppingBag/><small>{cartCount}</small></button></div></header>{menuOpen&&<nav className="mobile-nav">{links.map(x=><button key={x} onClick={()=>{onNavigate(x);setMenuOpen(false)}}>{x}</button>)}</nav>}</>;
}
