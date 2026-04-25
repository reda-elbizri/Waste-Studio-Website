// Product detail page
function ProductPage({ id, go, addToCart, wishlist, toggleWish }) {
  const product = window.WS.PRODUCTS.find(p=>p.id===id) || window.WS.PRODUCTS[0];
  const [color, setColor] = React.useState(product.colors[0]);
  const sizes = product.size.split(',');
  const [size, setSize] = React.useState(sizes[0]);
  const [qty, setQty] = React.useState(1);
  const [mainIdx, setMainIdx] = React.useState(0);
  const [acc, setAcc] = React.useState('desc');
  const wished = wishlist.includes(product.id);

  const add = () => {
    addToCart({id:product.id,name:product.name,price:product.price,color,size,qty});
  };

  const related = window.WS.PRODUCTS.filter(p=>p.id!==product.id).slice(0,4);

  return (
    <>
      <div className="container">
        <div className="crumbs" style={{padding:'24px 0 0'}}>
          <a onClick={()=>go('home')}>Home</a> &nbsp;/&nbsp;
          <a onClick={()=>go('shop')}>Shop</a> &nbsp;/&nbsp;
          <a onClick={()=>go('shop',product.category)}>{product.category}</a> &nbsp;/&nbsp;
          <span style={{color:'var(--black)'}}>{product.name}</span>
        </div>

        <div className="pdp">
          <div className="gallery">
            <div className="thumbs">
              {[0,1,2,3].map(i=>
                <div key={i} className={`thumb ${mainIdx===i?'active':''}`} onClick={()=>setMainIdx(i)}>
                  <ProductImage product={product} colorKey={product.colors[i % product.colors.length]}/>
                </div>
              )}
            </div>
            <div className="main-img">
              <ProductImage product={product} colorKey={color}/>
            </div>
          </div>

          <div className="pdp-details">
            <div className="pdp-oneof">One of One · Piece #{product.id.toUpperCase().slice(0,4)}-{(product.price*3).toString().slice(-4)}</div>
            <h1>{product.name}</h1>
            <div className="pdp-price">${product.price}<span style={{fontSize:14,color:'var(--grey)',fontWeight:400,marginLeft:8}}>USD · incl. VAT</span></div>
            <p className="pdp-desc">{product.desc || `Cut from reclaimed highway banner and finished with tire-tube reinforcement. The ${product.name.toLowerCase()} is built to outlast the advertising it was made from — no two pieces are ever alike.`}</p>

            <div className="pdp-group">
              <div className="pdp-label"><span>Color — {window.WS.COLORS[color].name}</span><span className="note">{product.colors.length} available</span></div>
              <div className="swatches-lg">
                {product.colors.map(k=>
                  <Swatch key={k} colorKey={k} size={28} active={k===color} onClick={setColor}/>
                )}
              </div>
            </div>

            <div className="pdp-group">
              <div className="pdp-label"><span>Size</span><a style={{textTransform:'none',letterSpacing:0,fontSize:12,color:'var(--grey)',textDecoration:'underline'}}>Size guide</a></div>
              <div className="sizes">
                {sizes.map(s=>
                  <button key={s} className={`size ${size===s?'active':''}`} onClick={()=>setSize(s)}>{s}</button>
                )}
              </div>
            </div>

            <div className="pdp-group">
              <div className="pdp-label"><span>Quantity</span><span className="note">2 in stock</span></div>
              <div className="qty">
                <button onClick={()=>setQty(Math.max(1,qty-1))}>−</button>
                <input value={qty} readOnly/>
                <button onClick={()=>setQty(qty+1)}>+</button>
              </div>
            </div>

            <button className="btn btn-black btn-wide" style={{marginBottom:10}} onClick={add}>Add to Bag · ${product.price*qty}</button>
            <button className="btn btn-red btn-wide" onClick={()=>{add(); go('home');}}>Buy It Now</button>

            <div style={{display:'flex',gap:24,marginTop:24,fontSize:11,letterSpacing:'.14em',textTransform:'uppercase',color:'var(--grey)',fontWeight:700}}>
              <span onClick={()=>toggleWish(product.id)} style={{cursor:'pointer',display:'flex',alignItems:'center',gap:6,color:wished?'var(--red)':''}}>
                {wished?Icons.heartFill:Icons.heart} {wished?'Saved':'Save'}
              </span>
              <span style={{display:'flex',alignItems:'center',gap:6}}>↗ Share</span>
              <span style={{display:'flex',alignItems:'center',gap:6}}>◈ Free Shipping</span>
            </div>

            <div className="accordion" style={{marginTop:36}}>
              {[
                {k:'desc', t:'Description', b:product.desc || `The ${product.name} is cut from reclaimed highway banner and finished with tire-tube reinforcement. Because each piece is sourced from a single panel, the color mix, print fragments and seam placement will never repeat.`},
                {k:'mat',  t:'Materials & Care', b:`${product.material || 'Upcycled PVC banner, tire inner tube, polyester fill.'} Wipe clean with a damp cloth. Avoid prolonged direct sun. Refill service available in Beirut.`},
                {k:'ship', t:'Shipping & Returns', b:'Ships within 3–5 business days from Beirut. Free shipping in Lebanon over $150. Worldwide shipping via DHL — calculated at checkout. 14-day returns on unused pieces.'},
                {k:'prov', t:'Provenance', b:`Cut and stitched in our Borj Hammoud studio. Banner sourced from Beirut municipality surplus, Q2 2026.`},
              ].map(i=>
                <div key={i.k} className="acc-item">
                  <button className="acc-head" onClick={()=>setAcc(acc===i.k?null:i.k)}>
                    {i.t}<span className="plus">{acc===i.k?'−':'+'}</span>
                  </button>
                  <div className={`acc-body ${acc===i.k?'open':''}`}>{i.b}</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related */}
        <section style={{padding:'60px 0 100px',borderTop:'1px solid var(--border)'}}>
          <div className="section-head">
            <h2 style={{fontSize:'clamp(28px,3.4vw,40px)'}}>You May Also Like</h2>
            <a className="section-link" onClick={()=>go('shop')}>View All {Icons.arrow}</a>
          </div>
          <div className="grid">
            {related.map(p=>
              <ProductCard key={p.id} product={p} onOpen={(id)=>go('product',id)}
                wishlist={wishlist} toggleWish={toggleWish}/>
            )}
          </div>
        </section>
      </div>
    </>
  );
}

window.ProductPage = ProductPage;
