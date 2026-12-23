import { ArrowLeft, Minus, Plus, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Bag({ onBack }) {
  const { cart, subtotal, removeFromCart, updateQty } = useStore();
  const itemCount = cart.reduce((count, item) => count + (Number(item.qty) || 0), 0);
  const freeShippingThreshold = 100;
  const amountUntilFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <main className="page-shell bag-page">
      <button className="back-link" onClick={onBack}>
        <ArrowLeft size={16} /> Continue shopping
      </button>
      <p className="eyebrow">YOUR SELECTION</p>
      <h1 className="page-title">
        The bag<span> ({itemCount} items)</span>
      </h1>

      {cart.length === 0 ? (
        <div className="empty-state">
          <h2>A little room for something good.</h2>
          <p>Your bag is currently empty.</p>
          <button className="primary-button" onClick={onBack}>Explore the collection</button>
        </div>
      ) : (
        <div className="bag-layout">
          <div className="bag-items">
            {cart.map((item) => {
              const itemKey = item.cartKey || String(item.id);
              const quantity = Math.max(1, Number(item.qty) || 1);

              return (
                <article className="bag-item" key={itemKey}>
                  <img src={item.image} alt={item.name} />
                  <div className="bag-item-info">
                    <h3>{item.name}</h3>
                    <p>{item.color} · Size {item.size || 'M'}</p>
                    <strong>${Number(item.price || 0).toFixed(2)}</strong>
                    <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                      <button
                        type="button"
                        aria-label={`Decrease ${item.name} quantity`}
                        disabled={quantity <= 1}
                        onClick={() => updateQty(itemKey, quantity - 1)}
                      >
                        <Minus size={13} />
                      </button>
                      <span aria-live="polite" aria-atomic="true">{quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.name} quantity`}
                        onClick={() => updateQty(itemKey, quantity + 1)}
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                  <button
                    className="remove-button"
                    type="button"
                    aria-label={`Remove ${item.name} from bag`}
                    onClick={() => removeFromCart(itemKey)}
                  >
                    <Trash2 size={17} />
                  </button>
                </article>
              );
            })}
          </div>

          <aside className="order-summary">
            <h2>Order summary</h2>
            <div className="shipping-progress">
              <p aria-live="polite">
                {amountUntilFreeShipping === 0
                  ? 'You have unlocked complimentary shipping.'
                  : `You are ${amountUntilFreeShipping.toFixed(2)} away from complimentary shipping.`}
              </p>
              <div
                className="shipping-progress__track"
                role="progressbar"
                aria-label="Progress toward complimentary shipping"
                aria-valuemin={0}
                aria-valuemax={freeShippingThreshold}
                aria-valuenow={Math.min(subtotal, freeShippingThreshold)}
              >
                <span style={{ width: `${shippingProgress}%` }} />
              </div>
            </div>
            <div><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></div>
            <div><span>Shipping</span><span>{amountUntilFreeShipping === 0 ? 'Complimentary' : 'Calculated at checkout'}</span></div>
            <div className="summary-total"><span>Total</span><strong>${subtotal.toFixed(2)}</strong></div>
            <button
              className="primary-button full-button"
              onClick={() => alert('Checkout demo — connect a payment provider to accept orders.')}
            >
              Continue to checkout
            </button>
            <p className="fine-print">Taxes and shipping calculated at checkout.</p>
          </aside>
        </div>
      )}
    </main>
  );
}
