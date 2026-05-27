import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus, Package, Trash2, DollarSign, X } from 'lucide-react';

export default function Store({ products, clients, sales, onUpdateProducts, onAddSale, onUpdateClients }) {
  const [cart, setCart] = useState([]);
  const [selectedClientId, setSelectedClientId] = useState('');
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  
  // Add Product Form State
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Suplementos',
    price: '',
    stock: '',
    image: '📦',
    desc: ''
  });

  // POS Add to Cart
  const addToCart = (product) => {
    if (product.stock <= 0) {
      alert('¡Producto agotado sin existencias!');
      return;
    }

    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      if (existing.quantity >= product.stock) {
        alert('No puedes agregar más productos de los que hay en stock.');
        return;
      }
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // POS Remove or Decrease
  const decreaseQuantity = (productId) => {
    const existing = cart.find(item => item.id === productId);
    if (existing.quantity === 1) {
      setCart(cart.filter(item => item.id !== productId));
    } else {
      setCart(cart.map(item => 
        item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
      ));
    }
  };

  // Calculate POS Total
  const cartTotal = cart.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);

  // Complete POS Sale
  const handleCheckout = () => {
    if (!selectedClientId) {
      alert('Por favor selecciona un atleta para registrar la venta.');
      return;
    }
    if (cart.length === 0) {
      alert('El carrito de compras está vacío.');
      return;
    }

    const targetClient = clients.find(c => c.id === selectedClientId);

    // Update Product stocks
    const updatedProducts = products.map(prod => {
      const cartItem = cart.find(item => item.id === prod.id);
      if (cartItem) {
        return {
          ...prod,
          stock: prod.stock - cartItem.quantity
        };
      }
      return prod;
    });

    // Award +50 XP per item purchased!
    const xpGained = cart.reduce((acc, item) => acc + (50 * item.quantity), 0);
    const updatedClients = clients.map(c => {
      if (c.id === selectedClientId) {
        const newXp = c.xp + xpGained;
        const newLevel = Math.floor(newXp / 1000) + 1;
        return {
          ...c,
          xp: newXp,
          level: newLevel
        };
      }
      return c;
    });

    // Create Sale Transaction
    const newSale = {
      id: `s-${Date.now()}`,
      clientId: selectedClientId,
      date: new Date().toISOString().split('T')[0],
      items: cart.map(item => ({
        productId: item.id,
        quantity: item.quantity,
        name: item.name,
        price: item.price
      })),
      total: cartTotal
    };

    onUpdateProducts(updatedProducts);
    onUpdateClients(updatedClients);
    onAddSale(newSale);
    
    setCart([]);
    setSelectedClientId('');
    alert(`¡Venta realizada con éxito por $${cartTotal} USD a ${targetClient.name}! Se le han otorgado +${xpGained} XP por su compra.`);
  };

  // Handle adding new product
  const handleAddProductSubmit = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price || !newProduct.stock) {
      alert('Por favor completa los campos obligatorios.');
      return;
    }

    const created = {
      id: `pr-${Date.now()}`,
      name: newProduct.name,
      category: newProduct.category,
      price: Number(newProduct.price),
      stock: Number(newProduct.stock),
      image: newProduct.image || '📦',
      desc: newProduct.desc
    };

    onUpdateProducts([...products, created]);
    setIsAddProductOpen(false);
    setNewProduct({
      name: '',
      category: 'Suplementos',
      price: '',
      stock: '',
      image: '📦',
      desc: ''
    });
    alert('Producto añadido al inventario con éxito.');
  };

  return (
    <div>
      <div className="top-header">
        <div>
          <h1>Tienda del Box & POS</h1>
          <p className="subtitle">Vende suplementos, bebidas y accesorios. Otorga XP a atletas por compras.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsAddProductOpen(true)}>
          <Plus size={18} />
          Nuevo Producto
        </button>
      </div>

      <div className="section-grid">
        {/* Inventory list */}
        <div>
          <div className="glass-card" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', background: 'none', border: 'none', padding: 0, boxShadow: 'none' }}>
            {products.map(prod => (
              <div key={prod.id} className="glass-card glow-primary" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                
                {/* Image / Emoji wrapper */}
                <div style={{ background: 'rgba(0,0,0,0.2)', height: '110px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px', marginBottom: '16px', border: '1px solid rgba(255,255,255,0.03)' }}>
                  {prod.image}
                </div>

                <div style={{ flexGrow: 1 }}>
                  <span style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--primary)', fontWeight: '800', letterSpacing: '1px' }}>
                    {prod.category}
                  </span>
                  <h4 style={{ fontSize: '16px', fontWeight: '800', margin: '4px 0 8px' }}>{prod.name}</h4>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px' }}>{prod.desc}</p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '12px', marginTop: '12px' }}>
                  <div>
                    <span style={{ fontSize: '18px', fontWeight: '900', color: 'var(--primary)' }}>${prod.price}</span>
                    <div style={{ fontSize: '11px', color: prod.stock > 0 ? 'var(--text-muted)' : 'var(--color-danger)' }}>
                      {prod.stock > 0 ? `${prod.stock} disp.` : 'Agotado'}
                    </div>
                  </div>
                  <button 
                    className="btn btn-primary" 
                    style={{ padding: '6px 12px', fontSize: '11px' }}
                    onClick={() => addToCart(prod)}
                    disabled={prod.stock <= 0}
                  >
                    Agregar
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* POS Cart Sidebar panel */}
        <div className="glass-card" style={{ height: 'fit-content', position: 'sticky', top: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
            <ShoppingCart size={20} color="var(--primary)" />
            <h3 style={{ fontSize: '18px', fontWeight: '800' }}>Terminal POS / Carrito</h3>
          </div>

          {/* Client select */}
          <div className="form-group" style={{ marginBottom: '20px' }}>
            <label>Seleccionar Atleta</label>
            <select 
              className="form-select" 
              value={selectedClientId} 
              onChange={(e) => setSelectedClientId(e.target.value)}
            >
              <option value="">-- Elige Atleta para otorgar XP --</option>
              {clients.map(c => (
                <option key={c.id} value={c.id}>{c.name} (Lvl {c.level})</option>
              ))}
            </select>
          </div>

          {/* Cart list items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px', maxHeight: '250px', overflowY: 'auto' }}>
            {cart.map(item => (
              <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(0,0,0,0.15)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
                <span style={{ fontSize: '20px' }}>{item.image}</span>
                <div style={{ flexGrow: 1 }}>
                  <div style={{ fontWeight: '700', fontSize: '13px' }}>{item.name}</div>
                  <div style={{ fontSize: '11px', color: 'var(--primary)' }}>${item.price} c/u</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <button onClick={() => decreaseQuantity(item.id)} style={{ border: 'none', background: 'rgba(255,255,255,0.05)', width: '22px', height: '22px', borderRadius: '50%', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Minus size={10} /></button>
                  <span style={{ fontSize: '12px', fontWeight: 'bold' }}>{item.quantity}</span>
                  <button onClick={() => addToCart(item)} style={{ border: 'none', background: 'rgba(255,255,255,0.05)', width: '22px', height: '22px', borderRadius: '50%', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={10} /></button>
                </div>
              </div>
            ))}

            {cart.length === 0 && (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '30px', fontSize: '14px' }}>
                <Package style={{ margin: '0 auto 8px', strokeWidth: 1.5 }} size={32} />
                El carrito de ventas está vacío.
              </div>
            )}
          </div>

          {/* Pricing totals */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>XP a Otorgar:</span>
              <span style={{ fontSize: '14px', fontWeight: '800', color: 'var(--primary)' }}>+{cart.reduce((acc, item) => acc + (50 * item.quantity), 0)} XP</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '16px', fontWeight: '800' }}>TOTAL VENTA:</span>
              <span style={{ fontSize: '20px', fontWeight: '900', color: 'var(--primary)' }}>${cartTotal.toFixed(2)} USD</span>
            </div>
          </div>

          <button 
            className="btn btn-primary" 
            style={{ width: '100%', justifyContent: 'center', padding: '14px' }}
            disabled={cart.length === 0}
            onClick={handleCheckout}
          >
            Completar Venta / Checkout
          </button>
        </div>
      </div>

      {/* Add Product Modal */}
      {isAddProductOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Añadir Producto a Inventario</h2>
              <button className="modal-close" onClick={() => setIsAddProductOpen(false)}><X /></button>
            </div>
            <form onSubmit={handleAddProductSubmit}>
              <div className="form-group">
                <label>Nombre del Producto</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  placeholder="ej. Barra de Proteína Crunch"
                  required
                />
              </div>

              <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label>Categoría</label>
                  <select 
                    className="form-select"
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                  >
                    <option value="Suplementos">Suplementos</option>
                    <option value="Equipamiento">Equipamiento</option>
                    <option value="Accesorios">Accesorios</option>
                    <option value="Ropa">Ropa</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Emoji Representativo</label>
                  <input 
                    type="text" 
                    className="form-input"
                    value={newProduct.image}
                    onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                    placeholder="ej. 🥛, 👕, 🔋"
                  />
                </div>
              </div>

              <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label>Precio de Venta ($)</label>
                  <input 
                    type="number" 
                    className="form-input"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                    placeholder="ej. 25"
                    step="0.01"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Existencias Iniciales</label>
                  <input 
                    type="number" 
                    className="form-input"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                    placeholder="ej. 15"
                    required
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '24px' }}>
                <label>Descripción corta</label>
                <textarea 
                  className="form-textarea"
                  value={newProduct.desc}
                  onChange={(e) => setNewProduct({...newProduct, desc: e.target.value})}
                  placeholder="Escribe detalles del producto o sabores..."
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsAddProductOpen(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary">Añadir Producto</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
