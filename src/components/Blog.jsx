import React, { useState, useEffect } from 'react';

// প্রাথমিক ব্লগ ডাটা
const initialPosts = [
  {
    id: 1,
    title: "Sustainable Farming: The Future",
    date: "28 Dec 2025",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef38ec?w=500&q=80",
    desc: "Learn how modern technology is reshaping the way we grow food using eco-friendly methods...",
    likes: 120,
    comments: [
      { user: "Rahim", text: "Great article! Very informative." }
    ]
  },
  {
    id: 2,
    title: "Benefits of Organic Milk",
    date: "25 Dec 2025",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&q=80",
    desc: "Organic milk contains more omega-3 fatty acids and antioxidants than regular milk. Here is why...",
    likes: 85,
    comments: []
  }
];

const Blog = ({ onBack }) => {
  const [posts, setPosts] = useState(() => {
    const savedPosts = localStorage.getItem('blogPosts');
    return savedPosts ? JSON.parse(savedPosts) : initialPosts;
  });

  const [commentInput, setCommentInput] = useState({});
  const [showPostForm, setShowPostForm] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', desc: '', image: '' });

  // ডাটা সেভ রাখা
  useEffect(() => {
    localStorage.setItem('blogPosts', JSON.stringify(posts));
  }, [posts]);

  // 🔥 পোস্ট ডিলিট করার ফাংশন
  const handleDeletePost = (id) => {
    // ১. কনফার্মেশন মেসেজ দেখাবে
    const isConfirmed = window.confirm("Are you sure you want to delete this post?");
    
    if (isConfirmed) {
      // ২. ফিল্টার করে ওই আইডি বাদে বাকিগুলো রাখবে
      const updatedPosts = posts.filter(post => post.id !== id);
      setPosts(updatedPosts);
      // ৩. নোটিফিকেশন (Optional)
      // alert("Post deleted successfully! 🗑️");
    }
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPost.title || !newPost.desc) {
      alert("Please fill in the title and description!");
      return;
    }

    const post = {
      id: Date.now(),
      title: newPost.title,
      desc: newPost.desc,
      image: newPost.image || "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=500&q=80",
      date: new Date().toLocaleDateString(),
      likes: 0,
      comments: []
    };

    setPosts([post, ...posts]);
    setNewPost({ title: '', desc: '', image: '' });
    setShowPostForm(false);
    alert("Post published successfully! 🎉");
  };

  const handleLike = (id) => {
    const updatedPosts = posts.map(post => 
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    );
    setPosts(updatedPosts);
  };

  const handleAddComment = (id) => {
    const text = commentInput[id];
    if (!text) return;

    const updatedPosts = posts.map(post => 
      post.id === id ? { 
        ...post, 
        comments: [...post.comments, { user: "User", text: text }] 
      } : post
    );
    setPosts(updatedPosts);
    setCommentInput({ ...commentInput, [id]: '' });
  };

  const handleShare = () => {
    alert("Link copied to clipboard! 🔗");
  };

  return (
    <div style={{ padding: '40px 50px', maxWidth: '1200px', margin: '0 auto' }}>
      
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'30px', flexWrap:'wrap', gap:'10px'}}>
        <div>
            <h2 style={{ color: '#2E7D32', margin: 0 }}>Community Blog 🌍</h2>
            <p style={{color:'#666', margin:'5px 0 0 0'}}>Share your farming experience with others</p>
        </div>
        <div style={{display:'flex', gap:'10px'}}>
            <button onClick={() => setShowPostForm(!showPostForm)} style={createBtnStyle}>
                {showPostForm ? '❌ Cancel' : '✍️ Write a Post'}
            </button>
            <button onClick={onBack} style={backBtnStyle}>← Back to Shop</button>
        </div>
      </div>

      {showPostForm && (
        <div style={formContainerStyle}>
            <h3 style={{color:'#2E7D32', marginTop:0}}>Create New Post</h3>
            <form onSubmit={handleCreatePost}>
                <input 
                    type="text" 
                    placeholder="Post Title (e.g. My Tomato Farm Success)" 
                    value={newPost.title}
                    onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                    style={formInputStyle}
                    required
                />
                <input 
                    type="text" 
                    placeholder="Image URL (Optional)" 
                    value={newPost.image}
                    onChange={(e) => setNewPost({...newPost, image: e.target.value})}
                    style={formInputStyle}
                />
                <textarea 
                    placeholder="Write your story or tips here..." 
                    rows="4"
                    value={newPost.desc}
                    onChange={(e) => setNewPost({...newPost, desc: e.target.value})}
                    style={{...formInputStyle, fontFamily:'inherit'}}
                    required
                ></textarea>
                <button type="submit" style={{...createBtnStyle, width:'100%'}}>Publish Post 🚀</button>
            </form>
        </div>
      )}
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
        {posts.map(post => (
          <div key={post.id} style={blogCardStyle}>
            <div style={{overflow:'hidden', height:'200px', position:'relative'}}>
                <img src={post.image} alt={post.title} style={{ width: '100%', height:'100%', objectFit:'cover' }} className="blog-img"/>
                
                {/* 🔥 Delete Button (Image এর কোণায়) */}
                <button 
                    onClick={() => handleDeletePost(post.id)} 
                    style={deleteBtnStyle}
                    title="Delete Post"
                >
                    🗑️
                </button>
            </div>

            <div style={{ padding: '20px' }}>
              <div style={{display:'flex', justifyContent:'space-between', fontSize:'12px', color:'#888'}}>
                 <span>📅 {post.date}</span>
                 <span>👤 Admin/User</span>
              </div>
              
              <h3 style={{ margin: '10px 0', color: '#2E7D32', fontSize:'18px' }}>{post.title}</h3>
              <p style={{ fontSize: '14px', color: '#555', lineHeight:'1.6' }}>{post.desc}</p>
              
              <div style={{display:'flex', gap:'15px', marginTop:'15px', borderTop:'1px solid #eee', paddingTop:'15px'}}>
                <button onClick={() => handleLike(post.id)} style={actionBtnStyle}>
                   ❤️ {post.likes}
                </button>
                <button onClick={handleShare} style={actionBtnStyle}>
                   🔗 Share
                </button>
              </div>

              <div style={{marginTop:'20px', background:'#f9f9f9', padding:'10px', borderRadius:'8px'}}>
                <h4 style={{margin:'0 0 10px 0', fontSize:'13px'}}>💬 Comments ({post.comments.length})</h4>
                
                <div style={{maxHeight:'80px', overflowY:'auto', marginBottom:'10px'}}>
                    {post.comments.map((c, i) => (
                        <div key={i} style={{fontSize:'12px', marginBottom:'5px', borderBottom:'1px solid #eee', paddingBottom:'2px'}}>
                            <strong>{c.user}:</strong> {c.text}
                        </div>
                    ))}
                </div>

                <div style={{display:'flex', gap:'5px'}}>
                    <input 
                        type="text" 
                        placeholder="Add a comment..." 
                        value={commentInput[post.id] || ''}
                        onChange={(e) => setCommentInput({...commentInput, [post.id]: e.target.value})}
                        style={inputStyle}
                    />
                    <button onClick={() => handleAddComment(post.id)} style={postBtnStyle}>Post</button>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Styles
const blogCardStyle = { background: 'white', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.08)', overflow: 'hidden', border: '1px solid #eee' };
const backBtnStyle = { background: '#eee', border: 'none', padding: '10px 20px', cursor: 'pointer', borderRadius: '30px', fontWeight:'600', color:'#333' };
const createBtnStyle = { background: '#2E7D32', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '30px', cursor: 'pointer', fontWeight:'bold', display:'flex', alignItems:'center', gap:'5px' };
const actionBtnStyle = { background: 'none', border: 'none', cursor: 'pointer', color:'#555', fontWeight:'600', display:'flex', alignItems:'center', gap:'5px' };
const inputStyle = { flex: 1, padding: '8px', borderRadius: '5px', border: '1px solid #ddd', fontSize:'12px' };
const postBtnStyle = { background: '#2E7D32', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer', fontSize:'12px' };

// 🔥 Delete Button Style
const deleteBtnStyle = {
    position: 'absolute',
    top: '10px',
    right: '10px',
    background: 'rgba(255, 255, 255, 0.9)',
    border: 'none',
    borderRadius: '50%',
    width: '35px',
    height: '35px',
    cursor: 'pointer',
    fontSize: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
    transition: 'background 0.3s, transform 0.2s'
};

// Form Styles
const formContainerStyle = { background: '#e8f5e9', padding: '20px', borderRadius: '10px', marginBottom: '30px', border: '1px solid #c8e6c9', maxWidth:'600px', margin:'0 auto 30px auto' };
const formInputStyle = { width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing:'border-box' };

export default Blog;