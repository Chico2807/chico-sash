import { FormEvent, useState, ChangeEvent } from 'react';
import defaultLogo from './assets/logo.svg';
import classicSatinImg from './assets/classic-satin.svg';
import glitterCharmImg from './assets/glitter-charm.svg';
import championRibbonImg from './assets/champion-ribbon.svg';

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  details: string[];
  image: string;
}

interface CartItem extends Product {
  quantity: number;
}

const products: Product[] = [
  {
    id: 'classic-satin',
    name: 'Classic Satin Sash',
    price: 24,
    image: classicSatinImg,
    description: 'Smooth satin with premium embroidered lettering for pageants, awards, and celebrations.',
    details: ['Custom color', 'Monogram-ready', 'Flexible sizing'],
  },
  {
    id: 'glitter-charm',
    name: 'Glitter Charm Sash',
    price: 32,
    image: glitterCharmImg,
    description: 'Sparkling finish with bold accents, perfect for birthday queens and event VIPs.',
    details: ['High-shine glitter', 'Strong stitching', 'Fast turnaround'],
  },
  {
    id: 'champion-ribbon',
    name: 'Champion Ribbon Sash',
    price: 28,
    image: championRibbonImg,
    description: 'Sports-ready sash with durable ribbon and easy-adjust styling for teams and awards.',
    details: ['Machine washable', 'Double-layer', 'Multiple lengths'],
  },
];

const testimonials = [
  {
    quote: 'CHICO SASH.com delivered beautiful sashes faster than expected, and every customer loved the finish.',
    author: 'Maya L., Event Planner',
  },
  {
    quote: 'The custom embroidery made our celebration feel extra special. Quality was top notch.',
    author: 'Jason T., Pageant Director',
  },
];

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [contactState, setContactState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [customImages, setCustomImages] = useState<Record<string, string>>({});
  const [logoUrl, setLogoUrl] = useState<string>(defaultLogo);

  const addToCart = (product: Product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((current) =>
      current
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setContactState((current) => ({ ...current, [name]: value }));
  };

  const handleLogoUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const url = URL.createObjectURL(file);
    setLogoUrl((current) => {
      if (current && current !== defaultLogo) {
        URL.revokeObjectURL(current);
      }
      return url;
    });
  };

  const handleProductImageChange = (productId: string) => (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const url = URL.createObjectURL(file);
    setCustomImages((current) => {
      const previous = current[productId];
      if (previous) {
        URL.revokeObjectURL(previous);
      }
      return { ...current, [productId]: url };
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setContactState({ name: '', email: '', message: '' });
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="brand-wrapper">
          <img src={logoUrl} alt="CHICO SASH.com logo" className="brand-logo" />
          <div>
            <div className="brand">CHICO SASH.com</div>
            <div className="brand-subtitle">Custom sashes, ribbons, and event essentials</div>
          </div>
        </div>
        <nav className="site-nav">
          <a href="#products">Shop</a>
          <a href="#how">How it works</a>
          <a href="#testimonials">Reviews</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero-section">
          <div>
            <p className="eyebrow">Custom Sashes</p>
            <h1>Premium sashes for every celebration.</h1>
            <p>
              Shop custom satin, glitter, and champion-style sashes with fast delivery and expert personalization for events,
              pageants, and team awards.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#products">
                Shop now
              </a>
              <a className="button secondary" href="#contact">
                Request a custom order
              </a>
            </div>
          </div>
          <div className="hero-card cart-panel">
            <h2>Your cart</h2>
            {cart.length === 0 ? (
              <p className="cart-empty">Add sashes from the collection to begin your order.</p>
            ) : (
              <div className="cart-items">
                {cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div>
                      <strong>{item.name}</strong>
                      <p>${item.price.toFixed(2)} each</p>
                    </div>
                    <div className="cart-qty">
                      <button type="button" onClick={() => updateQuantity(item.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(item.id, 1)}>+</button>
                    </div>
                  </div>
                ))}
                <div className="cart-total">
                  <span>Total</span>
                  <strong>${cartTotal.toFixed(2)}</strong>
                </div>
                <button className="button primary" type="button">
                  Checkout
                </button>
              </div>
            )}
          </div>
        </section>

        <section id="products" className="section-block">
          <div className="section-intro">
            <p className="eyebrow">Shop our collection</p>
            <h2>Choose the perfect sash for your next event.</h2>
          </div>
          <div className="card-grid">
            {products.map((product) => (
              <article key={product.id} className="service-card product-card">
                <img src={customImages[product.id] ?? product.image} alt={product.name} className="product-image" />
                <h3>{product.name}</h3>
                <p className="product-price">${product.price.toFixed(2)}</p>
                <p>{product.description}</p>
                <ul>
                  {product.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <button className="button primary" type="button" onClick={() => addToCart(product)}>
                  Add to cart
                </button>
                <label className="file-upload">
                  Upload sash picture
                  <input type="file" accept="image/*" onChange={handleProductImageChange(product.id)} />
                </label>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block upload-block">
          <div className="section-intro">
            <p className="eyebrow">Gallery upload</p>
            <h2>Choose sash images from your gallery and add your logo.</h2>
            <p>
              Upload a custom logo for the site and customize each sash card preview with a photo from your own device.
            </p>
          </div>
          <div className="upload-grid">
            <div className="upload-card">
              <h3>Site logo</h3>
              <img src={logoUrl} alt="Logo preview" className="logo-preview" />
              <label className="file-upload">
                Choose logo
                <input type="file" accept="image/*" onChange={handleLogoUpload} />
              </label>
            </div>
            {products.map((product) => (
              <div key={product.id} className="upload-card">
                <h3>{product.name}</h3>
                <label className="file-upload">
                  Upload sash picture
                  <input type="file" accept="image/*" onChange={handleProductImageChange(product.id)} />
                </label>
              </div>
            ))}
          </div>
        </section>

        <section id="how" className="section-block feature-block">
          <div>
            <p className="eyebrow">How it works</p>
            <h2>Fast ordering with custom details made simple.</h2>
            <p>
              Select your sash style, choose your colors, and add it to the cart. We personalize every sash to your event and
              ship it ready to wear.
            </p>
          </div>
          <div className="feature-list">
            <div>
              <h3>Choose a style</h3>
              <p>Pick from satin, glitter, or ribbon designs crafted for pageants, birthdays, and sports.</p>
            </div>
            <div>
              <h3>Customize details</h3>
              <p>We support custom text, logos, and color combinations so your sash matches the moment.</p>
            </div>
            <div>
              <h3>Ship ready</h3>
              <p>Every order is inspected and shipped quickly, with tracking provided for peace of mind.</p>
            </div>
          </div>
        </section>

        <section id="testimonials" className="section-block testimonials-block">
          <div className="section-intro">
            <p className="eyebrow">Customer Reviews</p>
            <h2>See why customers trust CHICO SASH.com.</h2>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.author}>
                <p>“{testimonial.quote}”</p>
                <footer>{testimonial.author}</footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section id="contact" className="section-block contact-block">
          <div>
            <p className="eyebrow">Custom orders</p>
            <h2>Need a custom sash or bulk order?</h2>
            <p>
              Tell us your event type and design needs, and we’ll create a custom quote for your team or celebration.
            </p>
            <p className="contact-details">
              <span className="whatsapp-label">WhatsApp business line:</span>
              <a href="https://wa.me/233506730069?text=Hello%20CHICO%20SASH.com%20team" target="_blank" rel="noreferrer">
                <span className="whatsapp-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20.52 3.48C18.66 1.62 15.96 0.6 12.98 0.6C6.57 0.6 1.52 5.65 1.52 12.06C1.52 14.55 2.2 16.92 3.45 18.91L0.5 23.5L5.24 20.62C7.12 21.85 9.31 22.5 11.6 22.5H12.98C19.39 22.5 24.44 17.45 24.44 11.04C24.44 8.05 23.42 5.35 21.56 3.48ZM12.98 20.15C10.27 20.15 7.76 19.28 5.72 17.79L5.02 17.37L1.86 19.15L3.7 15.17L3.28 14.47C1.96 12.23 1.56 9.67 2.33 7.33C3.1 4.99 4.98 3.08 7.35 2.22C9.71 1.35 12.33 1.6 14.51 2.92C16.69 4.25 18.03 6.51 18.22 9.04C18.41 11.57 17.42 14.05 15.63 15.84C13.84 17.64 11.37 18.63 8.85 18.44C8.41 18.41 7.97 18.34 7.55 18.24L7.22 18.17L5.55 19.18C7.11 20.41 9.0 21.12 11.0 21.12C14.06 21.12 16.97 19.69 18.7 17.37C20.43 15.05 21.1 11.94 20.49 8.99C19.88 6.04 18.05 3.54 15.5 2.14C12.95 0.74 9.96 0.48 7.19 1.5C4.42 2.52 2.18 4.77 1.38 7.54C0.58 10.32 1.37 13.15 3.42 15.2C5.46 17.26 8.29 18.04 11.07 17.24C11.55 17.1 12.0 16.89 12.4 16.61C12.8 16.33 13.15 16.0 13.44 15.62C13.56 15.48 13.76 15.38 13.99 15.38C14.25 15.38 14.49 15.5 14.63 15.71C15.61 17.04 16.06 18.6 15.94 20.17C15.82 21.74 15.13 23.25 13.98 24.32L12.98 23.5V20.15Z"/>
                  </svg>
                </span>
                +233 50 673 0069
              </a>
            </p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input
                type="text"
                name="name"
                value={contactState.name}
                onChange={handleChange}
                placeholder="Your name"
              />
            </label>
            <label>
              Email
              <input
                type="email"
                name="email"
                value={contactState.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
            </label>
            <label>
              Order details
              <textarea
                name="message"
                value={contactState.message}
                onChange={handleChange}
                placeholder="Tell us about your sash style, event, and quantity"
                rows={5}
              />
            </label>
            <button type="submit" className="button primary">
              Send request
            </button>
            {submitted && (
              <p className="submission-message" role="status">
                Thanks — your request has been sent. We’ll contact you with a quote shortly.
              </p>
            )}
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2026 CHICO SASH.com. Custom sashes shipped nationwide.</p>
      </footer>
    </div>
  );
}

export default App;
