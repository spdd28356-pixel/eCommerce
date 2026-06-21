import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../Footer/Footer';

const AllProducts = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        // Example API call
        fetch('https://dummyjson.com/products/?limit=100')
            .then(res => res.json())
            .then(data => {
                
                setProducts(data.products);
            })
            .catch(err => console.error('Error fetching data:', err));
    }, []);

    const styles = {
        card: {
            background: '#fff',
            textAlign: 'center',
            transition: 'transform 0.3s ease',
            paddingBottom: '20px'
        },
        imageWrapper: {
            width: '100%',
            overflow: 'hidden',
            marginBottom: 12,
            backgroundColor: '#F5F5F5'
        },
        image: {
            width: '100%',
            height: 180,
            objectFit: 'contain',
        },
        info: {
            paddingTop: 10,
        },
        brand: {
            display: 'block',
            fontSize: 14,
            color: '#888',
            marginBottom: 8,
        },
        title: {
            fontSize: 16,
            margin: '0 0 10px',
        },
        price: {
            fontSize: 18,
            color: '#DB4444',
            fontWeight: 600,
            marginBottom: 12,
        },
        button: {
            backgroundColor: '#000',
            color: '#fff',
            border: 'none',
            borderRadius: 4,
            padding: '10px 16px',
            cursor: 'pointer',
        },
    };

    return (
        <>
            <style>
                {`
        .our-products-section {
          font-family: 'Inter', sans-serif;
  max-width: 1440px;
  margin: 60px auto;
  padding: 0 135px;
  box-sizing: border-box;
}
  .our-products-section p{
  color:#DB4444;
  }

.our-products-title {
  font-size: 24px;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  margin-bottom: 30px;
}

.our-products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}

.product-card {
  background: #fff;
  text-align: center;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;
}

.our-products-grid a {
  text-decoration: none;
  color: inherit;
  display: block;
}

.product-card:hover {
  transform: translateY(-5px);
}

.product-card:hover img {
  transform: scale(1.2);
  transition: transform 0.3s ease;
}

.product-card img {
  width: 100%;
  height: 180px;
  object-fit: contain;
  margin-bottom: 12px;
}

.product-card h3 {
.product-card p {
  text-decoration:none;
  font-family:'Inter', sans-serif;
  font-size: 18px;
  color: #DB4444;
  font-weight: 600;
}

        `}
            </style>
            <section className="our-products-section">
                <p>Our Products</p>
                <h2 className="our-products-title">Explore Our Products</h2>
                <div className="our-products-grid">
                    {products.map((product) => (
            <Link key={product.id} to={`/product/${product.id}`}>
          <div className="product-card" style={styles.card}>
            
            {/* Thumbnail Wrapper for consistent sizing */}
            <div style={styles.imageWrapper}>
              <img 
                src={product.thumbnail} 
                alt={product.title} 
                style={styles.image} 
              />
            </div>

            {/* Product Info Section */}
            <div style={styles.info}>
              <span style={styles.brand}>{product.brand}</span>
              <h3 style={styles.title}>{product.title}</h3>
              <p style={styles.price}>${product.price}</p>
              <button style={styles.button}>Add to Cart</button>
            </div>
          </div>
          </Link>
        ))}
            </div>
        </section >
        <Footer/>
    </>

  );
};

export default AllProducts;
