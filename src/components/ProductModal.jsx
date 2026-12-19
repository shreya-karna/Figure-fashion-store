import { useEffect, useState } from 'react';
import { X, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ProductModal({ product, onClose }) {
  const [size, setSize] = useState('M');
  const { addToCart, saved, toggleSaved } = useStore();

  useEffect(() => {
    setSize('M');
  }, [product?.id]);

  useEffect(() => {
    if (!product) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const isSaved = saved.includes(product.id);

  return (
    <div
      className="modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        aria-describedby="product-modal-description"
      >
        <button className="modal-close" onClick={onClose} aria-label="Close product details">
          <X />
        </button>
        <img src={product.image} alt={product.name} />
        <div className="modal-info">
          <p className="eyebrow">FIGURE / {product.category.toUpperCase()}</p>
          <h2 id="product-modal-title">{product.name}</h2>
          <strong className="modal-price">${product.price}</strong>
          <p className="modal-description" id="product-modal-description">
            An everyday essential with a considered fit and thoughtful details. Designed to work
            hard in your wardrobe and stay with you season after season.
          </p>
          <p className="field-label" id="size-label">SELECT SIZE</p>
          <div className="size-options" role="group" aria-labelledby="size-label">
            {['XS', 'S', 'M', 'L', 'XL'].map((option) => (
              <button
                key={option}
                type="button"
                className={size === option ? 'selected' : ''}
                aria-pressed={size === option}
                onClick={() => setSize(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <button
            className="primary-button full-button"
            onClick={() => {
              addToCart({ ...product, size });
              onClose();
            }}
          >
            Add to bag — ${product.price}
          </button>
          <button
            className="text-button save-modal"
            onClick={() => toggleSaved(product.id)}
            aria-pressed={isSaved}
          >
            <Heart size={16} /> {isSaved ? 'Saved to your wishlist' : 'Add to wishlist'}
          </button>
          <p className="fine-print">Free shipping over $100 · Easy 30-day returns</p>
        </div>
      </section>
    </div>
  );
}
