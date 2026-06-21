import React from 'react';
import Camera from '../../assets/Camera.svg'
import CellPhone from '../../assets/CellPhone.svg'
import Computer from '../../assets/Computer.svg'
import SmartWatch from '../../assets/SmartWatch.svg'
import Gamepad from '../../assets/Gamepad.svg'
import Headphone from '../../assets/Headphone.svg'

const Categories = () => {
  return (
    <>
    <style>
        {`
        .categories-section {
        margin-top: 30px;
  max-width: 1440px;
  margin: 60px auto;
  padding: 0 135px;
  box-sizing: border-box;
}
.title{
  color:#DB4444;
  font-family: 'Inter', sans-serif;
  font-weight: 600;


}

.categories-title {
  margin-top: 10px;
  font-size: 24px;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  margin-bottom: 30px;
  
}

.categories-grid {
  display:   grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 20px;
}

.category-card {
  display:flex;
  flex-direction: column;
  background: #FFFF;
  border: 2px solid #F5F5F5;
  text-align: center;
  align-items: center;
  justify-content: center;
  padding: 20px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
}
  #cam{
    background-color:#DB4444;
  }

.category-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 12px rgba(0,0,0,0.1);
  background-color:#DB4444;
}
.category-card:hover span{
  color:white;
}
  .category-card:hover img{
  filter: brightness(0) invert(1);
  }

.category-card img {
  stroke:black;
  width: 80px;
  height: 80px;
  object-fit: contain;
  margin-bottom: 12px;
}

.category-card span {
  font-family: 'Poppins', sans-serif;
  font-size: 16px;
  color: #000;
}

        `}
    </style>
    <section className="categories-section">
        <div className="title"><p>Categories</p></div>
  <h2 className="categories-title">Browse By Category</h2>
  <div className="categories-grid">
    <div className="category-card" id='phone'>
      <img src={CellPhone} alt="Phones" />
      <span>Phones</span>
    </div>
    <div className="category-card">
      <img src={Computer} alt="Computers" />
      <span>Computers</span>
    </div>
    <div className="category-card">
      <img src={SmartWatch} alt="Smartwatches" />
      <span>Smartwatches</span>
    </div>
    <div className="category-card" id='cam'>
      <img src={Camera} alt="Cameras" />
      <span><p style={{color:"white"}}>Cameras</p></span>
    </div>
    <div className="category-card">
      <img src={Headphone} alt="Headphone" />
      <span>Headphone</span>
    </div>
    <div className="category-card">
      <img src={Gamepad} alt="gamepad" />
      <span>Gamepad</span>
    </div>  
  </div>
</section>

    </>

  );
};

export default Categories;
