import { useEffect, useRef, useState } from 'react';
import { X, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ProductModal({ product, onClose }) {
  const [size, setSize] = useState('M');
  const closeButtonRef = useRef(null);
  const { addToCart, saved, toggleSaved } = useStore();

  useEffect(() => {
    setSize('M');
  }, [product?.id]);

  useEffect(() => {
    if (!product) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const dialog = document.querySelector('.product-modal');
      const focusable = dialog?.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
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
        <button ref={closeButtonRef} className="modal-close" type="button" onClick={onClose} aria-label="Close product details">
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
            type="button"
            onClick={() => {
              addToCart({ ...product, size });
              onClose();
            }}
          >
            Add to bag — ${product.price}
          </button>
          <button
            className="text-button save-modal"
            type="button"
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
