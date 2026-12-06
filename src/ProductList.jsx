import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css';

function ProductList({ onHomeClick, onCartClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const totalCartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const [addedToCart, setAddedToCart] = useState({});

  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        { name: "Snake Plant", image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg", cost: "$15", price: 15 },
        { name: "Spider Plant", image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg", cost: "$12", price: 12 },
        { name: "Peace Lily", image: "https://cdn.pixabay.com/photo/2018/02/20/11/04/flower-3167571_1280.jpg", cost: "$18", price: 18 },
        { name: "Boston Fern", image: "https://cdn.pixabay.com/photo/2020/07/01/19/27/fern-5360657_1280.jpg", cost: "$14", price: 14 },
        { name: "Rubber Plant", image: "https://cdn.pixabay.com/photo/2020/06/09/04/45/plant-5276536_1280.jpg", cost: "$20", price: 20 },
        { name: "Aloe Vera", image: "https://cdn.pixabay.com/photo/2018/04/02/21/30/aloe-3284790_1280.jpg", cost: "$10", price: 10 }
      ]
    },
    {
      category: "Aromatic Fragrant Plants",
      plants: [
        { name: "Lavender", image: "https://cdn.pixabay.com/photo/2016/04/19/07/55/lavender-1338101_1280.jpg", cost: "$22", price: 22 },
        { name: "Jasmine", image: "https://cdn.pixabay.com/photo/2017/05/29/21/53/jasmine-2354861_1280.jpg", cost: "$25", price: 25 },
        { name: "Rosemary", image: "https://cdn.pixabay.com/photo/2015/04/19/08/33/rosemary-729245_1280.jpg", cost: "$15", price: 15 },
        { name: "Mint", image: "https://cdn.pixabay.com/photo/2016/08/29/20/47/mint-1629013_1280.jpg", cost: "$8", price: 8 },
        { name: "Lemon Balm", image: "https://cdn.pixabay.com/photo/2019/08/24/18/14/lemon-balm-4428380_1280.jpg", cost: "$12", price: 12 },
        { name: "Hyacinth", image: "https://cdn.pixabay.com/photo/2017/04/11/15/55/hyacinth-2222166_1280.jpg", cost: "$18", price: 18 }
      ]
    },
    {
      category: "Insect Repelling Plants",
      plants: [
        { name: "Marigold", image: "https://cdn.pixabay.com/photo/2017/04/05/01/21/marigold-2204550_1280.jpg", cost: "$10", price: 10 },
        { name: "Basil", image: "https://cdn.pixabay.com/photo/2016/03/05/19/02/basil-1238387_1280.jpg", cost: "$9", price: 9 },
        { name: "Citronella", image: "https://cdn.pixabay.com/photo/2019/05/05/17/09/citronella-4181335_1280.jpg", cost: "$16", price: 16 },
        { name: "Catnip", image: "https://cdn.pixabay.com/photo/2015/07/02/20/37/catnip-829235_1280.jpg", cost: "$11", price: 11 },
        { name: "Geraniums", image: "https://cdn.pixabay.com/photo/2017/06/19/19/30/geranium-2420379_1280.jpg", cost: "$14", price: 14 },
        { name: "Flossflower", image: "https://cdn.pixabay.com/photo/2015/07/31/15/01/ageratum-869103_1280.jpg", cost: "$13", price: 13 }
      ]
    }
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prevState) => ({ ...prevState, [plant.name]: true }));
  };

  return (
    <div>
      <div className="navbar" style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 30px', background: '#333', color: '#fff' }}>
        <div className="tag" onClick={onHomeClick} style={{ cursor: 'pointer' }}>Paradise Nursery</div>
        <div>
          <span onClick={onHomeClick} style={{ marginRight: '20px', cursor: 'pointer' }}>Plants</span>
          <span onClick={onCartClick} style={{ cursor: 'pointer' }}>Cart 🛒 ({totalCartCount})</span>
        </div>
      </div>

      <div className="product-list-container" style={{ padding: '20px' }}>
        <h2>Product List</h2>
        {plantsArray.map((category, index) => (
          <div key={index} className="category-section">
            <h3>{category.category}</h3>
            <div className="plant-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
              {category.plants.map((plant, pIndex) => (
                <div key={pIndex} className="plant-card" style={{ border: '1px solid #ddd', padding: '15px', width: '200px' }}>
                  <img src={plant.image} alt={plant.name} style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
                  <h4>{plant.name}</h4>
                  <p>{plant.cost}</p>
                  <button 
                    className="get-started-button"
                    onClick={() => handleAddToCart(plant)}
                    disabled={addedToCart[plant.name]}
                    style={{ background: addedToCart[plant.name] ? 'gray' : '#4CAF50', color: 'white', border: 'none', padding: '8px 12px', cursor: 'pointer' }}
                  >
                    {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
