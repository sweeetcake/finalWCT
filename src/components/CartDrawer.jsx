import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import { db } from '../firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useCart } from '../context/CartContext';

const CartDrawer = () => {
  const navigate = useNavigate();
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const {
    cart,
    isOpen,
    closeCart,
    totalQuantity,
    subtotal,
    removeItem,
    updateQuantity,
    clearCart,
    toastMessage,
    toastVisible,
    showToast,
  } = useCart();

  const handleCheckout = async () => {
    const storedProfile = localStorage.getItem('sweetcake_user_profile');
    const storedRole = localStorage.getItem('sweetcake_user');
    let profile;

    try {
      profile = storedProfile ? JSON.parse(storedProfile) : null;
    } catch {
      profile = null;
    }

    if (!storedRole || storedRole !== 'customer' || !profile?.email) {
      showToast('Please log in before placing your order.');
      closeCart();
      navigate('/account');
      return;
    }

    if (cart.length === 0) {
      showToast('Your bag is empty. Add some cakes first.');
      return;
    }

    setCheckoutLoading(true);
    try {
      const firstItem = cart[0] || {};
      const orderPayload = {
        userEmail: profile.email.toLowerCase(),
        userName: profile.displayName || 'Customer',
        customer: profile.displayName || 'Customer',
        cake: firstItem.name || 'Cake Order',
        price: subtotal,
        orderDate: new Date().toLocaleDateString(),
        orderTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        orderImage: firstItem.img || null,
        items: cart.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          img: item.img,
          quantity: item.quantity,
          details: item.details || null,
        })),
        totalQuantity,
        subtotal,
        status: 'Pending',
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, 'orders'), orderPayload);
      await addDoc(collection(db, 'notifications'), {
        target: 'admin',
        ownerEmail: profile.email.toLowerCase(),
        title: 'New order placed',
        message: `Order from ${profile.displayName} is now pending review.`,
        read: false,
        createdAt: serverTimestamp(),
      });
      await addDoc(collection(db, 'notifications'), {
        target: 'user',
        ownerEmail: profile.email.toLowerCase(),
        title: 'Order confirmed',
        message: 'Your order has been received and will appear in your dashboard shortly.',
        read: false,
        createdAt: serverTimestamp(),
      });

      clearCart();
      showToast('Order placed! It will appear in your dashboard and admin dashboard.');
      closeCart();
      navigate('/user');
    } catch (error) {
      console.error('Checkout failed:', error);
      showToast('Could not complete your order. Please try again.');
    } finally {
      setCheckoutLoading(false);
    }
  };

  return (
    <>
      <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={(e) => e.target === e.currentTarget && closeCart()} />
      <aside className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h3>Shopping Bag</h3>
          <button className="cart-close" onClick={closeCart} aria-label="Close cart">
            <X />
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart-message">
              <ShoppingBag className="empty-icon" />
              <p>Your bag is empty.</p>
              <button className="btn btn-secondary btn-sm" onClick={closeCart}>
                Shop Collection
              </button>
            </div>
          ) : (
            cart.map((item, index) => (
              <div className="cart-item" key={`${item.id}-${index}`}>
                <img src={item.img} alt={item.name} className="cart-item-img" />
                <div className="cart-item-details">
                  <h4 className="cart-item-name">{item.name}</h4>
                  {item.details ? <p className="cart-item-desc">{item.details}</p> : null}
                  <span className="cart-item-price">${item.price.toFixed(2)}</span>
                </div>
                <div className="cart-item-controls">
                  <button
                    className="btn-remove-item"
                    onClick={() => removeItem(index)}
                    aria-label="Remove item"
                  >
                    <Trash2 />
                  </button>
                  <div className="quantity-controller">
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(index, item.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      <Minus />
                    </button>
                    <span className="qty-val">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(index, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-totals">
            <span>Subtotal</span>
            <span id="cartSubtotal">${subtotal.toFixed(2)}</span>
          </div>
          <button
            className="btn btn-primary btn-block"
            disabled={cart.length === 0 || checkoutLoading}
            onClick={handleCheckout}
          >
            {checkoutLoading ? 'Processing...' : 'Proceed to Checkout'}
          </button>
        </div>
      </aside>

      {toastVisible && (
        <div className="toast show">
          <span className="toast-message">{toastMessage}</span>
        </div>
      )}
    </>
  );
};

export default CartDrawer;
