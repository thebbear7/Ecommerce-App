import React from 'react';

function App() {
  return (
    <div style={{ padding: 50, fontFamily: 'Arial, sans-serif' }}>
      <h1>Welcome to Our Store</h1>
      <p>Explore our products and enjoy shopping!</p>

      <div style={{ display: 'flex', gap: 20, marginTop: 30 }}>
        <div style={{ border: '1px solid #ccc', padding: 20, borderRadius: 8 }}>
          <h3>Product 1</h3>
          <p>Best quality product</p>
        </div>
        <div style={{ border: '1px solid #ccc', padding: 20, borderRadius: 8 }}>
          <h3>Product 2</h3>
          <p>High quality product</p>
        </div>
        <div style={{ border: '1px solid #ccc', padding: 20, borderRadius: 8 }}>
          <h3>Product 3</h3>
          <p>Top rated product</p>
        </div>
      </div>
    </div>
  );
}

export default App;
