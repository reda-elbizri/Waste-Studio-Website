// Shop page
function ShopPage({ go, wishlist, toggleWish, initialCat }) {
  const [cat, setCat] = React.useState(initialCat || 'all');
  const [color, setColor] = React.useState('all');
  const [sort, setSort] = React.useState('featured');

  const filtered = React.useMemo(()=>{
    let list = [...window.WS.PRODUCTS];
    if (cat!=='all') list = list.filter(p=>p.category===cat);
    if (color!=='all') list = list.filter(p=>p.colors.includes(color));
    if (sort==='price-asc') list.sort((a,b)=>a.price-b.price);
    if (sort==='price-desc') list.sort((a,b)=>b.price-a.price);
    if (sort==='name') list.sort((a,b)=>a.name.localeCompare(b.name));
    return list;
  },[cat,color,sort]);

  return (
    <>
      <section className="pagehead">
        <div className="container">
          <div className="crumbs"><a onClick={()=>go('home')}>Home</a> &nbsp;/&nbsp; Shop</div>
          <h1>Shop</h1>
          <p className="pagehead-sub">Every piece in our current catalog. Filter by category, color or price — or scroll the whole studio.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="filterbar">
            <div className="filterbar-left">
              <div className="pills">
                {[['all','All'],['beanbags','Beanbags'],['poufs','Poufs'],['bags','Bags']].map(([k,v])=>
                  <button key={k} className={`pill ${cat===k?'active':''}`} onClick={()=>setCat(k)}>{v}</button>
                )}
              </div>
              <div className="colorfilter">
                <span className="colorfilter-label">Color</span>
                <button className="swatch" style={{width:20,height:20,background:'#fff',border:'1px solid var(--black)',outline:color==='all'?'1px solid var(--black)':'none',outlineOffset:2,position:'relative'}}
                  onClick={()=>setColor('all')} title="All">
                  <span style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',fontSize:9,fontWeight:700}}>All</span>
                </button>
                {Object.keys(window.WS.COLORS).map(k=>
                  <Swatch key={k} colorKey={k} size={20} active={color===k} onClick={()=>setColor(color===k?'all':k)}/>
                )}
              </div>
            </div>
            <div style={{display:'flex',alignItems:'center',gap:16}}>
              <span className="filterbar-count">{filtered.length} of {window.WS.PRODUCTS.length} Products</span>
              <select value={sort} onChange={e=>setSort(e.target.value)}>
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="name">Name A–Z</option>
              </select>
            </div>
          </div>

          <div style={{padding:'48px 0 100px'}}>
            {filtered.length===0 ? (
              <div style={{padding:'80px 0',textAlign:'center',color:'var(--grey)'}}>No pieces match those filters yet. <a onClick={()=>{setCat('all');setColor('all');}} style={{color:'var(--red)',borderBottom:'1px solid var(--red)'}}>Clear filters</a></div>
            ) : (
              <div className="grid">
                {filtered.map(p=>
                  <ProductCard key={p.id} product={p} onOpen={(id)=>go('product',id)}
                    wishlist={wishlist} toggleWish={toggleWish}/>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

window.ShopPage = ShopPage;
