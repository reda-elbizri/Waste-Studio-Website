// Shared components: Header, Footer, ProductCard, ProductImage, Icons, CartDrawer
// React hooks used via React.useState in this file

const Icons = {
  user: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/></svg>,
  heart: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z"/></svg>,
  heartFill: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z"/></svg>,
  bag: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 7h14l-1 14H6L5 7z"/><path d="M9 7V5a3 3 0 016 0v2"/></svg>,
  search: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>,
  close: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 5l14 14M19 5L5 19"/></svg>,
  arrow: <svg width="14" height="10" viewBox="0 0 20 10" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M0 5h18M14 1l4 4-4 4"/></svg>,
  plus: '+', minus: '−',
  ig: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="1"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>,
  fb: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13 22v-8h3l.5-4H13V7.5c0-1.2.3-2 2-2h2V2h-3c-3 0-4.5 1.8-4.5 4.5V10H7v4h2.5v8H13z"/></svg>,
  pi: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-3.6 19.3c-.1-.8-.2-2 0-2.9l1.3-5.5s-.3-.7-.3-1.6c0-1.5.9-2.6 2-2.6.9 0 1.4.7 1.4 1.5 0 .9-.6 2.3-.9 3.6-.3 1 .5 1.9 1.6 1.9 1.9 0 3.3-2 3.3-4.9 0-2.6-1.8-4.4-4.5-4.4-3 0-4.8 2.3-4.8 4.6 0 .9.4 1.9.8 2.5.1.1.1.2.1.3l-.3 1.3c0 .2-.2.3-.4.2-1.4-.7-2.3-2.7-2.3-4.4 0-3.6 2.6-6.9 7.5-6.9 4 0 7 2.8 7 6.6 0 3.9-2.5 7.1-6 7.1-1.2 0-2.3-.6-2.7-1.3l-.7 2.8c-.3 1-1 2.3-1.5 3.1A10 10 0 1012 2z"/></svg>,
};

function Swatch({ colorKey, size=14, active, onClick, title }) {
  const c = window.WS.COLORS[colorKey];
  if (!c) return null;
  return (
    <span className={`swatch ${active?'active':''}`}
      style={{width:size,height:size,background:c.hex, border: c.hex === '#FFFFFF' || c.hex === '#e8e0cc' ? '1px solid rgba(0,0,0,.15)' : undefined}}
      title={title||c.name}
      onClick={(e)=>{e.stopPropagation(); onClick && onClick(colorKey);}} />
  );
}

// Generative placeholder image for a product — styled by blob/color
function ProductImage({ product, colorKey, scale=1, fullbleed }) {
  const c = colorKey || product.blob || 'classic';
  const IMG = (window.WS && window.WS.IMG) || {};
  const map = IMG[product.id] || {};
  const src = map[c] || Object.values(map)[0];
  if (src) {
    return (
      <div className="img-scene" style={{background:'#fff',display:'flex',alignItems:'center',justifyContent:'center'}}>
        <img src={src} alt={product.name} style={{width:'92%',height:'92%',objectFit:'contain'}}/>
      </div>
    );
  }
  const hex = window.WS.COLORS[c]?.hex || '#111';
  return (
    <div className="img-scene" style={{background:'var(--light)'}}>
      <div className="img-code">WS · {product.id.toUpperCase()} · {c.toUpperCase()}</div>
      <div style={{position:'absolute',left:'18%',right:'18%',top:'25%',bottom:'12%',background:`radial-gradient(ellipse at 40% 30%,${hex} 0%,#000 90%)`,clipPath:'ellipse(48% 46% at 50% 60%)'}}/>
      <div className="floor-shadow"/>
    </div>
  );
}

function ProductCard({ product, onOpen, wishlist, toggleWish }) {
  const [active, setActive] = React.useState(product.colors[0]);
  const onWish = (e) => { e.stopPropagation(); toggleWish(product.id); };
  const wished = wishlist.includes(product.id);
  return (
    <div className="card" onClick={()=>onOpen(product.id)}>
      <div className="card-media">
        {product.badge && <div className={`card-badge ${product.badge==='NEW'?'new':''}`}>{product.badge}</div>}
        <button className={`card-wish ${wished?'on':''}`} onClick={onWish} aria-label="Wishlist">
          {wished ? Icons.heartFill : Icons.heart}
        </button>
        <ProductImage product={product} colorKey={active} />
        <button className="card-quick" onClick={(e)=>{e.stopPropagation();onOpen(product.id);}}>Quick View →</button>
      </div>
      <div className="card-info">
        <div className="card-title">{product.name}</div>
        <div className="card-price">${product.price}</div>
        <div className="swatches">
          {product.colors.map(k=>
            <Swatch key={k} colorKey={k} active={k===active}
              onClick={(kk)=>setActive(kk)} />
          )}
        </div>
      </div>
    </div>
  );
}

function Header({ route, go, cart, openCart, wishlist }) {
  const cartCount = cart.reduce((s,i)=>s+i.qty,0);
  const is = (r) => route.page === r;
  return (
    <>
      <div className="announce">Free shipping in Lebanon · Each piece is one of a kind</div>
      <header className="header">
        <div className="header-inner">
          <nav className="nav">
            <a className={is('home')?'active':''} onClick={()=>go('home')}>Home</a>
            <a className={is('shop')?'active':''} onClick={()=>go('shop')}>Shop</a>
            <a className={is('about')?'active':''} onClick={()=>go('about')}>About</a>
            <a className={is('contact')?'active':''} onClick={()=>go('contact')}>Contact</a>
          </nav>
          <div className="brand" onClick={()=>go('home')} style={{cursor:'pointer'}}>
            <img src="assets/logo.png" alt="Waste Studio" style={{width:62,height:60,display:'block'}}/>
          </div>
          <div className="utility">
            <button aria-label="Search">{Icons.search}</button>
            <button aria-label="Account">{Icons.user}</button>
            <button aria-label="Wishlist" onClick={()=>go('shop')}>
              {Icons.heart}{wishlist.length>0 && <span className="count">{wishlist.length}</span>}
            </button>
            <button aria-label="Bag" onClick={openCart}>
              {Icons.bag}{cartCount>0 && <span className="count">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

function Footer({ go }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">WASTE<span>.</span>STUDIO</div>
            <p className="footer-tag">Handcrafted in Beirut since 2006. Beanbags, poufs, and bags cut from discarded advertising banners, tire inner tubes, and fabric offcuts.</p>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>
              <li><a onClick={()=>go('shop')}>All Products</a></li>
              <li><a onClick={()=>go('shop','beanbags')}>Beanbags</a></li>
              <li><a onClick={()=>go('shop','poufs')}>Poufs</a></li>
              <li><a onClick={()=>go('shop','bags')}>Bags</a></li>
              <li><a>New Arrivals</a></li>
            </ul>
          </div>
          <div>
            <h4>Studio</h4>
            <ul>
              <li><a onClick={()=>go('about')}>Our Story</a></li>
              <li><a>The Workshop</a></li>
              <li><a>Sustainability</a></li>
              <li><a>Press</a></li>
            </ul>
          </div>
          <div>
            <h4>Support</h4>
            <ul>
              <li><a onClick={()=>go('contact')}>Contact</a></li>
              <li><a>Shipping</a></li>
              <li><a>Returns</a></li>
              <li><a>Care Guide</a></li>
              <li><a>FAQ</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2026 Waste Studio · 1st Floor, Flamingo Center, Armenia Street, Borj Hammoud, Beirut</div>
          <div className="socials">
            <a aria-label="Instagram">{Icons.ig}</a>
            <a aria-label="Facebook">{Icons.fb}</a>
            <a aria-label="Pinterest">{Icons.pi}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function CartDrawer({ open, onClose, cart, setCart, go }) {
  const total = cart.reduce((s,i)=>s + i.price*i.qty, 0);
  const upd = (idx, q) => {
    const c=[...cart]; c[idx].qty = Math.max(1,q); setCart(c);
  };
  const rm = (idx) => setCart(cart.filter((_,i)=>i!==idx));
  return (
    <>
      <div className={`drawer-back ${open?'on':''}`} onClick={onClose}/>
      <aside className={`drawer ${open?'on':''}`}>
        <div className="drawer-head">
          <h3>Your Bag ({cart.length})</h3>
          <button onClick={onClose}>{Icons.close}</button>
        </div>
        <div className="drawer-body">
          {cart.length===0 ? (
            <div className="drawer-empty">
              <p style={{marginBottom:20}}>Your bag is empty.</p>
              <button className="btn btn-black" onClick={()=>{onClose();go('shop');}}>Browse the Collection</button>
            </div>
          ) : cart.map((it, idx)=>{
            const p = window.WS.PRODUCTS.find(x=>x.id===it.id);
            return (
              <div className="drawer-item" key={idx}>
                <div className="ph" data-label={p.name}><ProductImage product={p} colorKey={it.color}/></div>
                <div>
                  <div className="drawer-item-title">{it.name}</div>
                  <div className="drawer-item-meta">{window.WS.COLORS[it.color]?.name} · {it.size}</div>
                  <div className="drawer-item-meta" style={{marginTop:10,display:'flex',alignItems:'center',gap:8}}>
                    <button onClick={()=>upd(idx,it.qty-1)} style={{padding:'2px 8px',border:'1px solid var(--border)'}}>−</button>
                    <span>{it.qty}</span>
                    <button onClick={()=>upd(idx,it.qty+1)} style={{padding:'2px 8px',border:'1px solid var(--border)'}}>+</button>
                  </div>
                  <div className="drawer-item-rm" onClick={()=>rm(idx)}>Remove</div>
                </div>
                <div className="drawer-item-price">${it.price*it.qty}</div>
              </div>
            );
          })}
        </div>
        {cart.length>0 && (
          <div className="drawer-foot">
            <div className="drawer-total"><span>Subtotal</span><span className="big">${total}</span></div>
            <div className="drawer-ship">Shipping and taxes calculated at checkout.</div>
            <button className="btn btn-black btn-wide" style={{marginBottom:10}}>Checkout</button>
            <button className="btn btn-outline btn-wide" onClick={onClose}>Continue Shopping</button>
          </div>
        )}
      </aside>
    </>
  );
}

Object.assign(window, { Header, Footer, ProductCard, ProductImage, CartDrawer, Swatch, Icons });
