import { Heart, ArrowUpRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product, onOpen }) {
  const { saved, toggleSaved } = useStore();
  const liked = saved.includes(product.id);

  return (
    <article className="product-card">
      <button
        className="product-image"
        type="button"
        onClick={() => onOpen(product)}
        aria-label={`Quick view: ${product.name}`}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
        />
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <span className="quick-view">Quick view <ArrowUpRight size={14} /></span>
      </button>
      <button
        type="button"
        className={liked ? 'save-button is-saved' : 'save-button'}
        aria-label={liked ? `Remove ${product.name} from saved items` : `Save ${product.name}`}
        aria-pressed={liked}
        onClick={() => toggleSaved(product.id)}
      >
        <Heart size={17} fill={liked ? 'currentColor' : 'none'} />
      </button>
      <div className="product-meta">
        <div>
          <h3>{product.name}</h3>
          <p>{product.color}</p>
        </div>
        <strong>${product.price}</strong>
      </div>
    </article>
  );
}
