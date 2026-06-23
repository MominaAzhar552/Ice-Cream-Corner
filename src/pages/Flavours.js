import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Flavours.css';

// Images import karein (Wahi naam jo aapke assets mein hain)
import chocolateImg from '../assets/chocolate.jpg';
import strawberryImg from '../assets/strawberry.jpg';
import vanillaImg from '../assets/vanilla.jpg';
import mangoImg from '../assets/mango.jpeg';
import caramelImg from '../assets/caramel.jpeg';
import blueberryImg from '../assets/blueberry.jpeg';
import pistachioImg from '../assets/pistachio.jpg';

function Flavours() {
  const navigate = useNavigate();

  // Ice cream ka data aik list (array) mein
  const iceCreams = [
    { id: 'chocolate', name: 'Chocolate', image: chocolateImg },
    { id: 'strawberry', name: 'Strawberry', image: strawberryImg },
    { id: 'vanilla', name: 'Vanilla', image: vanillaImg },
    { id: 'mango', name: 'Mango', image: mangoImg },
    { id: 'caramel', name: 'Caramel', image: caramelImg },
    { id: 'blueberry', name: 'Blueberry', image: blueberryImg },
    { id: 'pistachio', name: 'Pistachio', image: pistachioImg },
  ];

  return (
    <div className="flavours-page">
      <h2 className="title">Our Ice Cream Flavours</h2>
      <div className="flavours-grid">
        {iceCreams.map((item) => (
          <div key={item.id} className="flavour-card">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            {/* Button par click karne se us flavour ki alag file khulegi */}
            <button onClick={() => navigate(`/${item.id}`)}>Order Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Flavours;