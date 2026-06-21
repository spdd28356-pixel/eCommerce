import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [activeImg, setActiveImg] = useState('');
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState('M');
  const [related, setRelated] = useState([]);

  useEffect(() => {
    // Hardcoded absolute URL generation prevents bracket parsing issues
    let finalId = "1";
    if (id) {
      finalId = String(id).trim();
    }
    
    const targetUrl = "https://dummyjson.com/products/".concat(finalId);

    fetch(targetUrl)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setActiveImg(data.thumbnail || (data.images && data.images[0]) || '');

        if (data.category) {
          const categoryUrl = "https://dummyjson.com".concat(data.category, "?limit=5");
          fetch(categoryUrl)
            .then((res) => res.json())
            .then((catData) => {
              const filtered = (catData.products || []).filter(item => String(item.id) !== String(data.id));
              setRelated(filtered.slice(0, 4));
            });
        }
      })
      .catch((err) => console.log('Fetch crash caught:', err));
  }, [id]);

  if (!product) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading UI layout data...</p>;

  const gallery = product.images && product.images.length > 0 ? product.images : [product.thumbnail];

  return (
    <div className="page">
      <style>{`
        .page { max-width: 1000px; margin: 30px auto; padding: 20px; font-family: Arial, sans-serif; }
        .main { display: flex; gap: 40px; margin-bottom: 50px; }
        .gallery, .thumbs { display: flex; gap: 15px; }
        .thumbs { flex-direction: column; }
        .thumb { width: 70px; height: 70px; background: #F5F5F5; border: 1px solid #ddd; cursor: pointer; border-radius: 4px; display: flex; align-items: center; justify-content: center; padding: 5px; box-sizing: border-box; }
        .thumb.active { border-color: #DB4444; }
        .preview { width: 350px; height: 340px; background: #F5F5F5; display: flex; align-items: center; justify-content: center; border-radius: 4px; }
        img { max-width: 90%; max-height: 90%; height:100%; width:auto;  object-fit: contain; }
        .info { flex: 1; }
        .price { font-size: 22px; color: #DB4444; font-weight: bold; margin: 15px 0; }
        .desc { font-size: 14px; color: #555; line-height: 1.5; margin-bottom: 20px; }
        .row { display: flex; align-items: center; gap: 15px; margin-bottom: 15px; font-size: 14px; }
        .dot { width: 18px; height: 18px; border-radius: 50%; cursor: pointer; }
        .btn { padding: 6px 12px; border: 1px solid #ccc; background: #fff; cursor: pointer; border-radius: 4px; }
        .btn.active, .btn-buy, .count-btn.plus { background: #DB4444; color: #fff; border-color: #DB4444; }
        .counter { display: flex; border: 1px solid #ccc; border-radius: 4px; overflow: hidden; }
        .count-btn { width: 35px; height: 35px; background: #fff; border: none; font-size: 18px; cursor: pointer; }
        .count-num { width: 40px; display: flex; align-items: center; justify-content: center; font-weight: bold; }
        .btn-buy { flex: 1; font-weight: bold; height: 35px; }
        .card { border: 1px solid #ccc; border-radius: 4px; padding: 12px; margin-top: 20px; font-size: 13px; }
        .feed { margin-top: 40px; border-top: 1px solid #eee; padding-top: 30px; }
        .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
        .box { background: #F5F5F5; height: 180px; display: flex; align-items: center; justify-content: center; border-radius: 4px; margin-bottom: 10px; }
      `}</style>

      <div className="main">
        <div className="gallery">
          <div className="thumbs">
            {gallery.slice(0, 4).map((img, i) => (
              <div key={i} className={`thumb ${activeImg === img ? 'active' : ''}`} onClick={() => setActiveImg(img)}>
                <img src={img} alt="" />
              </div>
            ))}
          </div>
          <div className="preview"><img src={activeImg} alt="" /></div>
        </div>

        <div className="info">
          <h2>{product.title}</h2>
          <div className="price">${product.price}</div>
          <p className="desc">{product.description}</p>

          <div className="row">
            <span>Colours:</span>
            <div className="dot" style={{ background: '#A0BCE0', border: '2px solid #000' }}></div>
            <div className="dot" style={{ background: '#E07575' }}></div>
          </div>

          <div className="row">
            <span>Size:</span>
            {['S', 'M', 'L', 'XL'].map(s => (
              <button key={s} className={`btn ${size === s ? 'active' : ''}`} onClick={() => setSize(s)}>{s}</button>
            ))}
          </div>

          <div className="row">
            <div className="counter">
              <button className="count-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <div className="count-num">{qty}</div>
              <button className="count-btn plus" onClick={() => setQty(qty + 1)}>+</button>
            </div>
            <button className="btn btn-buy">Buy Now</button>
          </div>

          <div className="card">
            <div>🚚 <strong>Free Delivery</strong> — Enter your postal code for availability.</div>
            <div style={{ marginTop: '10px' }}>🔄 <strong>Return Delivery</strong> — Free 30 Days Returns policy.</div>
          </div>
        </div>
      </div>

      <div className="feed">
        <h3 style={{ color: '#DB4444', marginBottom: '20px' }}>Related Items</h3>
        <div className="grid">
          {related.map((item, i) => (
            <div key={i}>
              <div className="box"><img src={item.thumbnail} alt="" /></div>
              <h4 style={{ margin: '0 0 5px 0', fontSize: '14px' }}>{item.title}</h4>
              <span style={{ color: '#DB4444', fontWeight: 'bold', fontSize: '14px' }}>${item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
  