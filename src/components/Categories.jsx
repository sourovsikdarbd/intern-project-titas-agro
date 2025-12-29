import React from 'react';

const Categories = ({ onSelectCategory }) => {
  const allCategories = [
    { name: 'Organic Farming', icon: '🥬', count: 12 },
    { name: 'Precision Farming', icon: '🌾', count: 96 },
    { name: 'Organic Fertilizers', icon: '🥗', count: 15 },
    { name: 'Dairy Products', icon: '🥛', count: 8 },
    { name: 'Permaculture', icon: '🚜', count: 260 },
    { name: 'Farm Tools', icon: '🛠️', count: 45 },
  ];

  return (
    <div style={{ padding: '40px 50px', textAlign: 'center' }}>
      <h2 className="section-title">Explore All Categories 🌿</h2>
      <p>Select a category to view products</p>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '30px', marginTop: '30px' }}>
        {allCategories.map((cat, index) => (
          <div 
            key={index} 
            onClick={() => onSelectCategory(cat.name)} // কানেকশন পয়েন্ট: ক্লিক করলে মেইন পেজে ডাটা পাঠাবে
            style={catCardStyle}
          >
            <div style={{ fontSize: '40px' }}>{cat.icon}</div>
            <h3>{cat.name}</h3>
            <p>{cat.count} Products</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const catCardStyle = {
  background: 'white',
  padding: '30px',
  borderRadius: '10px',
  width: '200px',
  boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  cursor: 'pointer',
  border: '1px solid #eee'
};

export default Categories;