import React, { useState, useEffect } from 'react';
import './App.css';
import Blog from './components/Blog';
import Categories from './components/Categories';
import Login from './components/Login';

// 🔥 ১. স্মার্ট ইমেজ সিলেক্টর
const getProductImage = (name, category) => {
  const lowerName = name.toLowerCase();
  if (lowerName.includes('milk') || lowerName.includes('yogurt') || lowerName.includes('ghee') || lowerName.includes('cheese') || lowerName.includes('paneer') || lowerName.includes('butter')) return 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80';
  if (lowerName.includes('drone')) return 'https://plus.unsplash.com/premium_photo-1678760658700-1122a6135310?w=400&q=80';
  if (lowerName.includes('pump') || lowerName.includes('motor') || lowerName.includes('irrigation')) return 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&q=80';
  if (lowerName.includes('sensor') || lowerName.includes('tracker') || lowerName.includes('gps') || lowerName.includes('meter')) return 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80';
  if (lowerName.includes('fertilizer') || lowerName.includes('compost') || lowerName.includes('manure') || lowerName.includes('neem') || lowerName.includes('potash')) return 'https://images.unsplash.com/photo-1628169222588-444f6f7d08c5?w=400&q=80';
  if (lowerName.includes('seed') || lowerName.includes('spinach') || lowerName.includes('pepper') || lowerName.includes('chili') || lowerName.includes('cucumber') || lowerName.includes('tomato') || lowerName.includes('potato') || lowerName.includes('pumpkin')) return 'https://images.unsplash.com/photo-1595855709940-278fa7ec4798?w=400&q=80';
  if (lowerName.includes('shovel') || lowerName.includes('trowel') || lowerName.includes('rake') || lowerName.includes('tool') || lowerName.includes('shears') || lowerName.includes('wheelbarrow')) return 'https://images.unsplash.com/photo-1416879741263-d301e1e0a381?w=400&q=80';
  if (lowerName.includes('hive') || lowerName.includes('bee')) return 'https://images.unsplash.com/photo-1587570418933-7221e5436e2f?w=400&q=80';
  if (lowerName.includes('tree') || lowerName.includes('sapling')) return 'https://images.unsplash.com/photo-1579895058869-32219760a92d?w=400&q=80';
  
  switch(category) {
    case 'Dairy Products': return 'https://images.unsplash.com/photo-1601625904322-bc57597148eb?w=400&q=80';
    case 'Farm Tools': return 'https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?w=400&q=80';
    case 'Precision Farming': return 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=400&q=80';
    default: return 'https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?w=400&q=80';
  }
};

const sidebarCategories = [
  { id: 'All', label: 'All Products', icon: '📂' },
  { id: 'Organic Farming', label: 'Organic Farming', icon: '🥬' },
  { id: 'Dairy Products', label: 'Dairy Products', icon: '🥛' },
  { id: 'Organic Fertilizers', label: 'Fertilizers', icon: '🧪' },
  { id: 'Farm Tools', label: 'Farm Tools', icon: '🛠️' },
  { id: 'Permaculture', label: 'Permaculture', icon: '🚜' },
  { id: 'Precision Farming', label: 'Precision Farming', icon: '🛰️' },
];

const productsData = [
  { id: 1, name: 'Farm Drone Sprayer', price: 1200, category: 'Precision Farming', discount: '10% OFF' },
  { id: 2, name: 'Soil Moisture Sensor', price: 45, category: 'Precision Farming', discount: '' },
  { id: 3, name: 'Smart Irrigation Controller', price: 150, category: 'Precision Farming', discount: 'NEW' },
  { id: 4, name: 'GPS Field Tracker', price: 300, category: 'Precision Farming', discount: '' },
  { id: 5, name: 'Automatic Water Pump', price: 200, category: 'Precision Farming', discount: '5% OFF' },
  { id: 6, name: 'pH Meter Digital', price: 25, category: 'Precision Farming', discount: '' },
  { id: 7, name: 'Fresh Cow Milk 1L', price: 2, category: 'Dairy Products', discount: 'HOT' },
  { id: 8, name: 'Pure Desi Ghee 500g', price: 12, category: 'Dairy Products', discount: '' },
  { id: 9, name: 'Organic Butter 200g', price: 5, category: 'Dairy Products', discount: '' },
  { id: 10, name: 'Farm Fresh Yogurt', price: 3, category: 'Dairy Products', discount: '15% OFF' },
  { id: 11, name: 'Paneer / Cheese 250g', price: 4, category: 'Dairy Products', discount: '' },
  { id: 12, name: 'Full Cream Milk Powder', price: 8, category: 'Dairy Products', discount: '' },
  { id: 13, name: 'Vermicompost 5kg', price: 10, category: 'Organic Fertilizers', discount: 'BEST' },
  { id: 14, name: 'Cow Dung Manure', price: 5, category: 'Organic Fertilizers', discount: '' },
  { id: 15, name: 'Bone Meal Fertilizer', price: 8, category: 'Organic Fertilizers', discount: '' },
  { id: 16, name: 'Neem Cake Powder', price: 7, category: 'Organic Fertilizers', discount: '10% OFF' },
  { id: 17, name: 'Liquid Bio-Fertilizer', price: 12, category: 'Organic Fertilizers', discount: '' },
  { id: 18, name: 'Potash Organic Mix', price: 9, category: 'Organic Fertilizers', discount: '' },
  { id: 19, name: 'Green Bell Pepper', price: 5, category: 'Organic Farming', discount: '' },
  { id: 20, name: 'Tomato Hybrid Seeds', price: 2, category: 'Organic Farming', discount: 'Buy 1 Get 1' },
  { id: 21, name: 'Organic Spinach Bundle', price: 1, category: 'Organic Farming', discount: '' },
  { id: 22, name: 'Red Chili Seeds', price: 2, category: 'Organic Farming', discount: '' },
  { id: 23, name: 'Cucumber Fresh', price: 2, category: 'Organic Farming', discount: '' },
  { id: 24, name: 'Potato Sack 10kg', price: 15, category: 'Organic Farming', discount: '' },
  { id: 25, name: 'Pumpkin Large', price: 4, category: 'Organic Farming', discount: '' },
  { id: 26, name: 'Garden Shovel', price: 15, category: 'Farm Tools', discount: '' },
  { id: 27, name: 'Hand Trowel', price: 8, category: 'Farm Tools', discount: '' },
  { id: 28, name: 'Pruning Shears', price: 12, category: 'Farm Tools', discount: '20% OFF' },
  { id: 29, name: 'Watering Can 5L', price: 10, category: 'Farm Tools', discount: '' },
  { id: 30, name: 'Heavy Duty Rake', price: 18, category: 'Farm Tools', discount: '' },
  { id: 31, name: 'Wheelbarrow', price: 55, category: 'Farm Tools', discount: '' },
  { id: 32, name: 'Bee Hive Box', price: 80, category: 'Permaculture', discount: 'NEW' },
  { id: 33, name: 'Rainwater Barrel', price: 40, category: 'Permaculture', discount: '' },
  { id: 34, name: 'Fruit Tree Sapling', price: 5, category: 'Permaculture', discount: '' },
  { id: 35, name: 'Compost Bin', price: 25, category: 'Permaculture', discount: '' },
  { id: 36, name: 'Mulch Hay Bale', price: 6, category: 'Permaculture', discount: '' },
];

const App = () => {
  const [cartCount, setCartCount] = useState(() => parseInt(localStorage.getItem('cartCount')) || 0);
  const [user, setUser] = useState(() => localStorage.getItem('user') || null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePage, setActivePage] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [notification, setNotification] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // 🔥 ১. নতুন স্টেট: ভয়েস সার্চ স্ট্যাটাস
  const [isListening, setIsListening] = useState(false);

  // 🔥 ২. নতুন স্টেট: রিসেন্টলি ভিউড প্রোডাক্টস (লোকাল স্টোরেজ সহ)
  const [recentItems, setRecentItems] = useState(() => {
    return JSON.parse(localStorage.getItem('recentItems')) || [];
  });

  useEffect(() => localStorage.setItem('cartCount', cartCount.toString()), [cartCount]);
  useEffect(() => {
    if (user) localStorage.setItem('user', user);
    else localStorage.removeItem('user');
  }, [user]);

  // রিসেন্ট আইটেম সেভ করার ইফেক্ট
  useEffect(() => {
    localStorage.setItem('recentItems', JSON.stringify(recentItems));
  }, [recentItems]);

  const showToast = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(''), 3000);
  };

  // 🔥 ভয়েস সার্চ ফাংশন
  const startVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      
      setIsListening(true);
      recognition.start();

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setSearchTerm(transcript);
        setIsListening(false);
        showToast(`🗣️ You said: "${transcript}"`);
      };

      recognition.onerror = () => {
        setIsListening(false);
        alert("Voice recognition failed. Try again.");
      };
      
      recognition.onend = () => setIsListening(false);

    } else {
      alert("Your browser does not support Voice Search!");
    }
  };

  // 🔥 রিসেন্ট আইটেম অ্যাড করার ফাংশন
  const addToRecent = (product) => {
    setRecentItems(prev => {
      // ডুপ্লিকেট রিমুভ করে নতুনটা শুরুতে যোগ করা
      const filtered = prev.filter(p => p.id !== product.id);
      return [product, ...filtered].slice(0, 4); // সর্বোচ্চ ৪টা আইটেম রাখবে
    });
  };

  const handleAddToCart = (productName) => {
    setCartCount(prev => prev + 1);
    showToast(`${productName} added to cart! 🛒`);
    setSelectedProduct(null);
  };

  const handleQuickView = (product) => {
    setSelectedProduct(product);
    addToRecent(product); // ক্লিক করলেই রিসেন্ট লিস্টে যোগ হবে
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    showToast("Thank you for subscribing! 🌱");
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setActivePage('home');
  };

  const handleLogin = (email) => {
    setUser(email);
    setActivePage('home');
    showToast(`Welcome back, ${email.split('@')[0]}! 🎉`);
  };

  const handleLogout = () => {
    setUser(null);
    setCartCount(0);
    showToast("Logged out successfully! 👋");
  };

  const filteredProducts = productsData.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app-container">
      {notification && <div className="toast">✅ {notification}</div>}

      {/* Product Modal */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedProduct(null)}>&times;</button>
            <div style={{flex: 1}}>
                <img src={getProductImage(selectedProduct.name, selectedProduct.category)} alt={selectedProduct.name} style={{width:'100%', borderRadius:'10px', height:'250px', objectFit:'cover'}}/>
            </div>
            <div style={{flex: 1, textAlign: 'left'}}>
                <h2 style={{color: '#2E7D32'}}>{selectedProduct.name}</h2>
                <p style={{color: '#777', fontStyle:'italic'}}>Category: {selectedProduct.category}</p>
                <h1 style={{margin: '15px 0', color:'#333'}}>${selectedProduct.price}</h1>
                <p style={{color:'#555', lineHeight:'1.6'}}>High-quality organic item directly from farmers.</p>
                <div style={{marginTop:'20px'}}>
                    <button className="btn-primary" onClick={() => handleAddToCart(selectedProduct.name)}>Add to Cart 🛒</button>
                </div>
            </div>
          </div>
        </div>
      )}

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo" onClick={() => setActivePage('home')}>🌱 TITAS AGRO</div>
        <div className="nav-links">
          <a href="#" onClick={() => setActivePage('home')} style={{color: activePage==='home'?'#2E7D32':'#333'}}>SHOP</a>
          <a href="#" onClick={() => setActivePage('categories')} style={{color: activePage==='categories'?'#2E7D32':'#333'}}>CATEGORIES</a>
          <a href="#" onClick={() => setActivePage('blog')} style={{color: activePage==='blog'?'#2E7D32':'#333'}}>BLOG</a>
        </div>
        <div className="nav-icons">
            {/* 🔥 সার্চ বার + ভয়েস আইকন */}
            {activePage === 'home' && (
                <div style={{position:'relative', display:'flex', alignItems:'center'}}>
                    <input 
                        type="text" placeholder="Search..." 
                        value={searchTerm}
                        style={{padding: '8px 35px 8px 15px', borderRadius: '20px', border: '1px solid #ccc', marginRight:'10px', width:'200px'}}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    {/* মাইক আইকন */}
                    <span 
                        onClick={startVoiceSearch}
                        title="Voice Search"
                        style={{
                            position:'absolute', right:'20px', cursor:'pointer', fontSize:'18px', 
                            color: isListening ? 'red' : '#555', // শুনলে লাল হবে
                            animation: isListening ? 'pulse 1s infinite' : 'none'
                        }}
                    >
                        {isListening ? '🎙️' : '🎤'}
                    </span>
                </div>
            )}
            
            <span title="Cart">🛍️ <span className="cart-badge">{cartCount}</span></span>
            {user ? (
               <span onClick={handleLogout} style={{fontSize:'14px', fontWeight:'bold', color:'#2E7D32', border:'1px solid #2E7D32', padding:'5px 10px', borderRadius:'20px', cursor:'pointer', marginLeft:'10px'}}>
                 👤 {user.split('@')[0]}
               </span>
            ) : (
               <button onClick={() => setActivePage('login')} style={{background:'#2E7D32', color:'white', border:'none', padding:'8px 15px', borderRadius:'20px', cursor:'pointer', fontWeight:'bold', marginLeft:'10px'}}>Login</button>
            )}
        </div>
      </nav>

      {activePage === 'login' && <Login onLogin={handleLogin} onBack={() => setActivePage('home')} />}
      {activePage === 'blog' && <Blog onBack={() => setActivePage('home')} />}
      {activePage === 'categories' && <Categories onSelectCategory={handleCategorySelect} />}

      {activePage === 'home' && (
        <>
            <div className="shop-container">
                <aside className={`sidebar ${isSidebarOpen ? '' : 'collapsed'}`}>
                  <button className="toggle-btn" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>{isSidebarOpen ? '◀' : '▶'}</button>
                  {isSidebarOpen && <h3 style={{marginBottom:'15px', color:'#2E7D32'}}>Categories</h3>}
                  <ul>
                    {sidebarCategories.map((cat) => (
                      <li 
                        key={cat.id} 
                        onClick={() => setSelectedCategory(cat.id)}
                        style={{
                           backgroundColor: selectedCategory === cat.id ? '#e8f5e9' : 'transparent', 
                           color: selectedCategory === cat.id ? '#2E7D32' : '#555',
                           fontWeight: selectedCategory === cat.id ? 'bold' : 'normal',
                           borderLeft: selectedCategory === cat.id ? '4px solid #2E7D32' : '4px solid transparent',
                           paddingLeft: selectedCategory === cat.id ? '10px' : '15px'
                        }}
                      >
                         <span style={{fontSize:'20px'}}>{cat.icon}</span>
                         <span>{cat.label}</span>
                      </li>
                    ))}
                  </ul>
                </aside>

                <main className="product-area" style={{width: isSidebarOpen ? '75%' : '95%'}}> 
                  <div style={{display:'flex', justifyContent:'space-between', marginBottom: '20px', alignItems:'center'}}>
                      <h3>{selectedCategory} ({filteredProducts.length} items)</h3>
                      <select style={{padding: '5px', borderRadius: '5px', border: '1px solid #ddd'}}><option>Sort By Newest</option></select>
                  </div>

                  <div className="product-grid">
                      {filteredProducts.length > 0 ? (
                        filteredProducts.map((product) => (
                            <div className="product-card" key={product.id}>
                                {product.discount && <span className="discount">{product.discount}</span>}
                                <img src={getProductImage(product.name, product.category)} alt={product.name} style={{width:'100%', height:'160px', objectFit:'cover', borderRadius:'8px', marginBottom:'10px'}}/>
                                <h4 style={{margin:'5px 0'}}>{product.name}</h4>
                                <div className="price">${product.price}</div>
                                <button className="btn-primary" onClick={() => handleAddToCart(product.name)}>Add to Cart 🛒</button>
                                <button className="btn-view" onClick={() => handleQuickView(product)}>👁 Quick View</button>
                            </div>
                        ))
                      ) : (
                        <div style={{textAlign:'center', width:'100%', color:'red', padding:'20px', gridColumn: '1 / -1'}}>
                            <h3>No products found! ❌</h3>
                        </div>
                      )}
                  </div>

                  {/* 🔥 ২. Recently Viewed Section (নিচে দেখাবে) */}
                  {recentItems.length > 0 && (
                      <div style={{marginTop:'50px', borderTop:'2px dashed #eee', paddingTop:'20px'}}>
                          <h3 style={{color:'#555'}}>🕒 Recently Viewed</h3>
                          <div style={{display:'flex', gap:'20px', overflowX:'auto', paddingBottom:'10px'}}>
                              {recentItems.map(item => (
                                  <div key={item.id} style={{minWidth:'150px', background:'white', padding:'10px', borderRadius:'10px', border:'1px solid #eee', textAlign:'center', cursor:'pointer'}} onClick={() => handleQuickView(item)}>
                                      <img src={getProductImage(item.name, item.category)} style={{width:'50px', height:'50px', borderRadius:'5px', objectFit:'cover'}} />
                                      <p style={{fontSize:'12px', margin:'5px 0', fontWeight:'bold'}}>{item.name}</p>
                                      <span style={{fontSize:'12px', color:'#2E7D32'}}>${item.price}</span>
                                  </div>
                              ))}
                          </div>
                      </div>
                  )}

                </main>
            </div>
            
            <div className="newsletter">
                <div className="news-content">
                  <h2>Get Update From Anywhere</h2>
                  <p>Subscribe for latest agricultural news!</p>
                </div>
                <form className="news-form" onSubmit={handleSubscribe}>
                  <input type="email" placeholder="Enter Your Email" required />
                  <button type="submit">Subscribe Now</button>
                </form>
            </div>
        </>
      )}
    </div>
  );
};

export default App;