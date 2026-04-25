// Home page
function HomePage({ go, wishlist, toggleWish, addToCart }) {
  const [cat, setCat] = React.useState('all');
  const products = window.WS.PRODUCTS;
  const visible = cat==='all' ? products.slice(0,8) : products.filter(p=>p.category===cat).slice(0,8);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-media">
          <img src="assets/hero.png" alt="" loading="eager" fetchpriority="high" decoding="async" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'center'}}/>
          <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,rgba(0,0,0,.15) 0%,rgba(0,0,0,.55) 100%)'}}/>
        </div>
        <div className="hero-inner">
          <h1>Waste,<br/>Reimagined.</h1>
          <p className="lede">Handcrafted from upcycled advertising banners, tire inner tubes and fabric offcuts in Beirut. Each piece is one of a kind — shaped by what the city threw away.</p>
          <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
            <button className="btn btn-red" onClick={()=>go('shop')}>Shop the Collection {Icons.arrow}</button>
            <button className="btn btn-outline" style={{color:'#fff',borderColor:'rgba(255,255,255,.5)'}} onClick={()=>go('about')}>Our Story</button>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee-track">
          {Array.from({length:2}).flatMap((_,r)=>[
            <span key={r+'a'}>ONE OF A KIND</span>,<span key={r+'b'} className="sep">✕</span>,
            <span key={r+'c'}>MADE IN BEIRUT</span>,<span key={r+'d'} className="sep">✕</span>,
            <span key={r+'e'}>SINCE 2006</span>,<span key={r+'f'} className="sep">✕</span>,
            <span key={r+'g'}>ZERO WASTE</span>,<span key={r+'h'} className="sep">✕</span>,
            <span key={r+'i'}>HANDCUT · HANDSEWN</span>,<span key={r+'j'} className="sep">✕</span>,
          ])}
        </div>
      </div>

      {/* COLLECTION */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div style={{fontSize:11,letterSpacing:'.22em',textTransform:'uppercase',color:'var(--red)',fontWeight:700,marginBottom:10}}>Volume 04 · {visible.length} Pieces</div>
              <h2>Our Collection</h2>
            </div>
            <a className="section-link" onClick={()=>go('shop')}>View All {Icons.arrow}</a>
          </div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:40,flexWrap:'wrap',gap:20}}>
            <div className="pills">
              {[['all','All'],['beanbags','Beanbags'],['poufs','Poufs'],['bags','Bags']].map(([k,v])=>
                <button key={k} className={`pill ${cat===k?'active':''}`} onClick={()=>setCat(k)}>{v}</button>
              )}
            </div>
            <div style={{fontSize:12,color:'var(--grey)',letterSpacing:'.08em',textTransform:'uppercase'}}>
              Hover a swatch to change the photo
            </div>
          </div>
          <div className="grid">
            {visible.map(p=>
              <ProductCard key={p.id} product={p} onOpen={(id)=>go('product',id)}
                wishlist={wishlist} toggleWish={toggleWish}/>
            )}
          </div>
        </div>
      </section>

      {/* STORY split */}
      <section className="section" style={{background:'var(--light)'}}>
        <div className="container">
          <div className="story">
            <div>
              <div className="overline">Our Story</div>
              <h2>Born in Beirut.<br/>Made from what<br/>others throw away.</h2>
              <p>Since 2006, Waste Studio has been collecting the city's discarded advertising banners, truck tire inner tubes, and fabric offcuts — then cutting, stitching and shaping them into objects that outlast their source material by decades.</p>
              <p>Every beanbag, pouf and bag is genuinely one of a kind. The banner determines the palette. The banner determines the seams. We simply listen.</p>
              <button className="btn btn-outline" style={{marginTop:12}} onClick={()=>go('about')}>Learn More {Icons.arrow}</button>
            </div>
            <div className="story-media">
              <div className="img-scene" style={{background:'#222'}}>
                <div className="img-code" style={{color:'rgba(255,255,255,.5)'}}>STUDIO · BORJ HAMMOUD</div>
                <div style={{position:'absolute',inset:'10% 12%',background:'linear-gradient(145deg,#3a3a35 0%,#1a1a18 80%)'}}>
                  <div style={{position:'absolute',left:'10%',right:'10%',top:'20%',height:'14%',background:'repeating-linear-gradient(90deg,#E8001C 0 22px,#111 22px 44px,#f4f4f4 44px 66px)',opacity:.7}}/>
                  <div style={{position:'absolute',left:'20%',right:'20%',bottom:'12%',height:'30%',background:'radial-gradient(ellipse at 40% 30%,#5a6638 0%,#141412 90%)',clipPath:'ellipse(48% 50% at 50% 60%)'}}/>
                </div>
                <div className="img-tag" style={{color:'rgba(255,255,255,.5)'}}>LIFESTYLE / WORKSHOP</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS strip */}
      <section className="section-tight">
        <div className="container">
          <div className="section-head" style={{marginBottom:40}}>
            <div>
              <div className="overline" style={{fontSize:11,letterSpacing:'.22em',textTransform:'uppercase',color:'var(--red)',fontWeight:700,marginBottom:10}}>How It's Made</div>
              <h2 style={{fontSize:'clamp(32px,4vw,52px)',fontWeight:700,letterSpacing:'-.02em',lineHeight:1}}>Three materials.<br/>One method.</h2>
            </div>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:32}}>
            {[
              {n:'01',from:'Highway Banner',to:'Beanbag',desc:'We strip unwanted billboard vinyl, scrub it, and cut panels that will never look the same twice.'},
              {n:'02',from:'Tire Inner Tube',to:'Accessory',desc:'Rubber tubes from tire shops in Bourj Hammoud become straps, handles and waterproof trim.'},
              {n:'03',from:'Fabric Offcut',to:'Pouf',desc:'Leftover upholstery and garment fabric from local workshops finish each cushion in unrepeatable color.'},
            ].map(s=>
              <div key={s.n} style={{borderTop:'1px solid var(--black)',paddingTop:22}}>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:20,fontSize:11,letterSpacing:'.18em',textTransform:'uppercase',fontWeight:700}}>
                  <span>{s.n}</span><span style={{color:'var(--grey)'}}>Step</span>
                </div>
                <div style={{fontSize:24,fontWeight:700,letterSpacing:'-.01em',lineHeight:1.1,marginBottom:14}}>
                  {s.from} <span style={{color:'var(--red)'}}>→</span> {s.to}
                </div>
                <p style={{color:'var(--grey)',fontSize:14,lineHeight:1.6}}>{s.desc}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter">
        <div className="container">
          <h2>Get 10% Off Your First Order</h2>
          <p>Join the studio list for one-of-a-kind releases, restock alerts, and the occasional dispatch from Beirut.</p>
          <form className="news-form" onSubmit={(e)=>{e.preventDefault(); alert('Subscribed — welcome.');}}>
            <input type="email" placeholder="your@email.com" required/>
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}

window.HomePage = HomePage;
