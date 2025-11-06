'use client'

import { useState } from 'react'

export default function Home() {
  const [cartCount, setCartCount] = useState(0)

  const products = [
    {
      id: 1,
      name: 'Classic White T-Shirt',
      category: 'T-Shirts',
      price: 29.99,
      originalPrice: 39.99,
      rating: 4.5,
      reviews: 128,
      badge: 'New',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop'
    },
    {
      id: 2,
      name: 'Denim Jacket',
      category: 'Outerwear',
      price: 89.99,
      originalPrice: 120.00,
      rating: 4.8,
      reviews: 95,
      badge: 'Sale',
      image: 'https://images.unsplash.com/photo-1543076659-9380cdf10613?w=400&h=500&fit=crop'
    },
    {
      id: 3,
      name: 'Slim Fit Jeans',
      category: 'Bottoms',
      price: 59.99,
      originalPrice: 79.99,
      rating: 4.6,
      reviews: 210,
      badge: 'Popular',
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop'
    },
    {
      id: 4,
      name: 'Summer Floral Dress',
      category: 'Dresses',
      price: 79.99,
      originalPrice: 99.99,
      rating: 4.7,
      reviews: 156,
      badge: 'New',
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop'
    },
    {
      id: 5,
      name: 'Leather Sneakers',
      category: 'Footwear',
      price: 119.99,
      originalPrice: 159.99,
      rating: 4.9,
      reviews: 342,
      badge: 'Bestseller',
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop'
    },
    {
      id: 6,
      name: 'Wool Blend Coat',
      category: 'Outerwear',
      price: 149.99,
      originalPrice: 199.99,
      rating: 4.8,
      reviews: 87,
      badge: 'Sale',
      image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=500&fit=crop'
    },
    {
      id: 7,
      name: 'Cotton Chinos',
      category: 'Bottoms',
      price: 49.99,
      originalPrice: 69.99,
      rating: 4.4,
      reviews: 178,
      badge: 'New',
      image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop'
    },
    {
      id: 8,
      name: 'Silk Scarf',
      category: 'Accessories',
      price: 34.99,
      originalPrice: 49.99,
      rating: 4.6,
      reviews: 92,
      badge: 'Sale',
      image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=500&fit=crop'
    }
  ]

  const categories = [
    {
      name: "Women's Fashion",
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=800&fit=crop'
    },
    {
      name: "Men's Collection",
      image: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=600&h=800&fit=crop'
    },
    {
      name: 'Shoes & Sneakers',
      image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&h=800&fit=crop'
    },
    {
      name: 'Accessories',
      image: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=600&h=800&fit=crop'
    }
  ]

  const addToCart = () => {
    setCartCount(cartCount + 1)
  }

  return (
    <main>
      {/* Header */}
      <header className="header">
        <div className="header-top">
          <div className="container">
            Free shipping on orders over $50 | Use code: FASHION20 for 20% off
          </div>
        </div>
        <div className="header-main">
          <div className="container">
            <div className="header-content">
              <div className="logo">FASHION</div>
              <nav className="nav">
                <a href="#new">New Arrivals</a>
                <a href="#women">Women</a>
                <a href="#men">Men</a>
                <a href="#accessories">Accessories</a>
                <a href="#sale">Sale</a>
              </nav>
              <div className="header-actions">
                <button className="icon-btn">🔍</button>
                <button className="icon-btn">❤️</button>
                <button className="icon-btn">
                  🛒
                  {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>New Season<br />New Style</h1>
            <p>Discover the latest trends in fashion with our exclusive collection</p>
            <button className="btn btn-primary">Shop Now</button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Shop by Category</h2>
            <p>Explore our curated collections</p>
          </div>
          <div className="categories-grid">
            {categories.map((category, index) => (
              <div key={index} className="category-card">
                <img src={category.image} alt={category.name} />
                <div className="category-overlay">
                  <h3>{category.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <p>Handpicked items just for you</p>
          </div>
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="product-badge">{product.badge}</span>
                  <div className="product-actions">
                    <button className="action-btn">❤️</button>
                    <button className="action-btn">👁️</button>
                  </div>
                </div>
                <div className="product-info">
                  <div className="product-category">{product.category}</div>
                  <h3 className="product-title">{product.name}</h3>
                  <div className="product-rating">
                    <span className="stars">★★★★★</span>
                    <span className="rating-count">({product.reviews})</span>
                  </div>
                  <div className="product-price">
                    <span className="current-price">${product.price}</span>
                    <span className="original-price">${product.originalPrice}</span>
                  </div>
                  <button className="add-to-cart-btn" onClick={addToCart}>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Free Shipping</h3>
              <p>On orders over $50</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">↩️</div>
              <h3>Easy Returns</h3>
              <p>30-day return policy</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Payment</h3>
              <p>100% protected payments</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>24/7 Support</h3>
              <p>Dedicated customer service</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section newsletter">
        <div className="container">
          <h2>Stay in Style</h2>
          <p>Subscribe to get special offers, fashion tips, and more</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>About Fashion</h3>
              <p>Your destination for premium clothing and accessories. We bring you the latest trends and timeless classics.</p>
              <div className="social-links">
                <a href="#" className="social-btn">f</a>
                <a href="#" className="social-btn">𝕏</a>
                <a href="#" className="social-btn">in</a>
                <a href="#" className="social-btn">📷</a>
              </div>
            </div>
            <div className="footer-section">
              <h3>Shop</h3>
              <ul>
                <li><a href="#">New Arrivals</a></li>
                <li><a href="#">Women</a></li>
                <li><a href="#">Men</a></li>
                <li><a href="#">Accessories</a></li>
                <li><a href="#">Sale</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Customer Service</h3>
              <ul>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">Shipping Info</a></li>
                <li><a href="#">Returns</a></li>
                <li><a href="#">Size Guide</a></li>
                <li><a href="#">FAQ</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Company</h3>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Fashion Store. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
