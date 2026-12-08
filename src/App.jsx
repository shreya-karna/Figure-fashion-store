import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Search, SlidersHorizontal, X, Sparkles } from 'lucide-react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import Bag from './pages/Bag';
import AuthPage from './pages/AuthPage';
import { products } from './data/products';
import { useStore } from './context/StoreContext';

function App() {
  const [active, setActive] = useState('New arrivals');
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('Featured');
  const [filter, setFilter] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState('Home');
  const { saved } = useStore();
  const transitionKey = `${page}-${active}-${selected?.id ?? 'none'}`;
  const previousTransitionKey = useRef(transitionKey);
  const [liquidTransition, setLiquidTransition] = useState(false);

  useEffect(() => {
    if (previousTransitionKey.current === transitionKey) return;
    previousTransitionKey.current = transitionKey;
    setLiquidTransition(true);
    const timer = window.setTimeout(() => setLiquidTransition(false), 900);
    return () => window.clearTimeout(timer);
  }, [transitionKey]);

  useEffect(() => {
    const nodes = document.querySelectorAll('.folio-home section, .folio-footer');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [page]);

  const visible = useMemo(() => {
    let list = [...products];
    if (['Women', 'Men', 'Kids', 'Accessories'].includes(active)) list = list.filter(p => p.category === active);
    if (page === 'Saved') list = list.filter(p => saved.includes(p.id));
    if (query.trim()) list = list.filter(p => (p.name + ' ' + p.category + ' ' + p.type).toLowerCase().includes(query.toLowerCase()));
    if (filter !== 'All') list = list.filter(p => p.type === filter);
    if (sort === 'Price: low to high') list.sort((a, b) => a.price - b.price);
    if (sort === 'Price: high to low') list.sort((a, b) => b.price - a.price);
    return list;
  }, [active, page, saved, query, filter, sort]);

  const navigate = (item) => {
    if (item === 'Bag') { setPage('Bag'); return; }
    if (item === 'Search') {
      setPage('Home'); setQuery('');
      document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => document.getElementById('search-input')?.focus(), 180);
      return;
    }
    if (item === 'Saved') { setPage('Saved'); setActive('New arrivals'); }
    else { setPage('Home'); setActive(item); setFilter('All'); }
    setQuery('');
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };

  const goToCollection = () => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });

  return <>
    <svg className="figure-liquid-defs" aria-hidden="true" focusable="false">
      <filter id="figure-liquid-distortion" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.018 0.035" numOctaves="2" seed="8" />
        <feDisplacementMap in="SourceGraphic" scale="68" />
      </filter>
    </svg>
    {liquidTransition && <div className="figure-liquid-wipe" aria-hidden="true" />}
    <Header onNavigate={navigate} active={active} />
    {page === 'Bag' ? <Bag onBack={() => { setPage('Home'); setActive('New arrivals'); }} /> : page === 'Login' || page === 'Signup' ? <AuthPage initialMode={page === 'Signup' ? 'signup' : 'login'} onModeChange={mode => setPage(mode === 'signup' ? 'Signup' : 'Login')} onBack={() => setPage('Home')} /> : <>
      <main className="folio-home">
        <section className="folio-hero">
          <img className="folio-hero-image" src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2400&q=90" alt="A fashion portrait in soft natural light" />
          <div className="folio-hero-grain" />
          <div className="folio-hero-top"><span>FIGURE STUDIO / VOL. 01</span><span>OBJECTS FOR EVERYDAY LIFE</span></div>
          <div className="folio-hero-copy">
            <p className="folio-kicker"><span /> THE ART OF GETTING DRESSED</p>
            <h1>Make room<br />for <em>feeling.</em></h1>
            <p>Considered clothing for the beautifully<br className="desktop-break" /> unfinished business of being you.</p>
            <button className="folio-hero-cta" onClick={goToCollection}>Discover the collection <ArrowUpRight size={17} /></button>
          </div>
          <div className="folio-hero-bottom"><span>01 — 04 / THE EVERYDAY STUDY</span><span>SCROLL TO EXPLORE <ArrowDown size={13} /></span></div>
          <div className="folio-hero-index">F.</div>
        </section>

        <section className="folio-manifest">
          <div className="folio-manifest-index">A SMALL MANIFESTO <span>— 001</span></div>
          <div className="folio-manifest-copy"><p>Not more things.<br /><em>More meaning</em> in the things we choose.</p><span>We make space for pieces that find their way into your everyday. Thoughtful forms, honest textures, and a little room to make them your own.</span></div>
          <div className="folio-manifest-mark">✳</div>
        </section>

        <section className="folio-campaign">
          <div className="folio-campaign-image"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1500&q=90" alt="A considered everyday fashion look" /><span className="image-note">FIGURE / FIELD NOTES 001</span></div>
          <div className="folio-campaign-copy"><p className="folio-kicker">THE FIRST STUDY <span>01 / 03</span></p><h2>Everyday,<br /><em>reconsidered.</em></h2><p>A wardrobe is a living thing. It changes with the light, the weather, the plans you make and the ones you don't. Start with pieces that move with you.</p><button className="folio-text-link" onClick={goToCollection}>Explore the edit <ArrowRight size={16} /></button><span className="folio-side-note">A STUDY IN FORM, FEELING & FUNCTION</span></div>
        </section>

        <section className="folio-collection" id="collection">
          <div className="folio-section-top"><p className="folio-kicker">THE FIGURE INDEX <span>— 002</span></p><span>{visible.length.toString().padStart(2, '0')} SELECTED PIECES</span></div>
          <div className="folio-collection-heading"><h2>{page === 'Saved' ? 'Kept close.' : active === 'New arrivals' ? 'The considered edit.' : active + ', considered.'}</h2><p>Good things, chosen with intention.<br />Find the ones that feel like you.</p></div>
          <div className="folio-toolbar">
            <div className="folio-tabs">{['New arrivals', 'Women', 'Men', 'Kids', 'Accessories'].map(item => <button key={item} className={active === item ? 'active' : ''} onClick={() => { setActive(item); setPage('Home'); setFilter('All'); }}>{item}</button>)}</div>
            <div className="folio-tools"><label className="folio-search"><Search size={14} /><input id="search-input" value={query} onChange={e => setQuery(e.target.value)} placeholder="Find a piece" /><button aria-label="Clear search" onClick={() => setQuery('')}><X size={13} /></button></label><button className="folio-filter-toggle" onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={14} /> Filter</button><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products"><option>Featured</option><option>Price: low to high</option><option>Price: high to low</option></select></div>
          </div>
          {showFilters && <div className="folio-filter-panel"><span>TYPE</span>{['All', 'Tops', 'Bottoms', 'Outerwear', 'Knitwear', 'Accessories', 'Sets', 'Shoes'].map(item => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div>}
          {visible.length ? <div className="folio-product-grid">{visible.map((product, index) => <div className="folio-product-wrap" key={product.id}><span className="folio-product-number">{String(index + 1).padStart(2, '0')} / FIGURE OBJECT</span><ProductCard product={product} onOpen={setSelected} /></div>)}</div> : <div className="empty-state"><h3>Nothing in this chapter yet.</h3><p>Try another search or clear your filters.</p><button className="text-button" onClick={() => { setQuery(''); setFilter('All'); setPage('Home'); }}>Reset the index</button></div>}
        </section>

        <section className="folio-categories">
          <div className="folio-category-intro"><p className="folio-kicker">A PLACE FOR EVERYTHING <span>— 003</span></p><h2>Find your<br /><em>own rhythm.</em></h2><p>Different days call for different things. Follow the feeling.</p></div>
          <button className="folio-category-card" onClick={() => navigate('Women')}><img src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1000&q=85" alt="Women's collection" /><span>01 / WOMEN</span><strong>Soft structure <ArrowUpRight size={17} /></strong></button>
          <button className="folio-category-card" onClick={() => navigate('Men')}><img src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1000&q=85" alt="Men's collection" /><span>02 / MEN</span><strong>Everyday uniform <ArrowUpRight size={17} /></strong></button>
          <button className="folio-category-card" onClick={() => navigate('Kids')}><img src="https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=1000&q=85" alt="Kids collection" /><span>03 / LITTLE FIGURES</span><strong>Small adventures <ArrowUpRight size={17} /></strong></button>
        </section>

        <section className="folio-note">
          <div className="folio-note-image"><img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1300&q=90" alt="Fashion portrait from the FIGURE studio" /><span>FIGURE STUDIO / PORTRAIT STUDY</span></div>
          <div className="folio-note-copy"><p className="folio-kicker"><Sparkles size={13} /> A NOTE FROM THE STUDIO</p><h2>Less noise.<br /><em>More you.</em></h2><p>We believe personal style is not something to keep up with. It's something to grow into. We choose pieces for their ease, their character, and the lives they'll become part of.</p><button className="folio-text-link" onClick={goToCollection}>Find your everyday pieces <ArrowRight size={16} /></button><span className="folio-note-stamp">F<br /><small>EST. 2026</small></span></div>
        </section>

        <section className="folio-newsletter"><div className="folio-newsletter-top"><span>THE FIGURE LETTER / 001</span><span>OCCASIONAL NOTES, NEVER NOISE</span></div><p className="folio-kicker">A LITTLE SOMETHING IN YOUR INBOX</p><h2>Stay for a <em>while.</em></h2><p>New pieces, thoughtful stories, and 10% off your first order.</p><form onSubmit={event => { event.preventDefault(); window.alert('Thanks for joining the FIGURE letter!'); }}><input type="email" placeholder="Your email address" required /><button type="submit">Join the letter <ArrowUpRight size={16} /></button></form><small>By subscribing, you agree to receive occasional updates from FIGURE.</small></section>
      </main>
      <footer className="folio-footer"><div className="folio-footer-main"><div><button className="folio-footer-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>FIGURE<span>®</span></button><p>Considered pieces for everyday living.</p><span className="folio-footer-symbol">✳</span></div><div><b>THE COLLECTION</b><button onClick={() => navigate('Women')}>Women</button><button onClick={() => navigate('Men')}>Men</button><button onClick={() => navigate('Kids')}>Little figures</button><button onClick={() => navigate('Accessories')}>Objects & accessories</button></div><div><b>THE STUDIO</b><button onClick={goToCollection}>Our approach</button><button onClick={goToCollection}>Field notes</button><button onClick={() => navigate('Saved')}>Your saved pieces</button></div><div><b>FOLLOW THE THREAD</b><button>Instagram ↗</button><button>Pinterest ↗</button><button>Contact ↗</button></div></div><div className="folio-footer-bottom"><span>© 2026 FIGURE STUDIO. ALL RIGHTS RESERVED.</span><span>MADE WITH INTENTION, WORN YOUR WAY.</span><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>BACK TO TOP ↑</button></div></footer>
    </>}
    <ProductModal product={selected} onClose={() => setSelected(null)} />
  </>;
}
export default App;
