// About + Contact
function AboutPage({ go }){
  return (
    <>
      <section className="about-hero">
        <div className="container">
          <div style={{fontSize:11,letterSpacing:'.22em',textTransform:'uppercase',color:'var(--red)',fontWeight:700,marginBottom:24}}>Est. 2006 · Beirut, Lebanon</div>
          <h1>Made from<br/>what others<br/>throw away.</h1>
          <p className="lede">Waste Studio turns Beirut's discarded advertising banners, tire inner tubes, and fabric offcuts into one-of-a-kind beanbags, poufs, and bags. The city's trash becomes the studio's raw material.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="overline" style={{fontSize:11,letterSpacing:'.22em',textTransform:'uppercase',color:'var(--red)',fontWeight:700,marginBottom:10}}>Three Waste Streams</div>
              <h2>From the street<br/>to your home.</h2>
            </div>
          </div>
          <div className="materials">
            {[
              {n:'Stream 01', from:'Advertising Banner', to:'Beanbag', desc:'Heavy-duty PVC banners from expired billboard campaigns. Each panel carries fragments of its past life — a headline, a logo, a sun-faded gradient.', icon:'▰▰▰'},
              {n:'Stream 02', from:'Tire Inner Tube',    to:'Accessory', desc:'Rubber tubes collected from tire shops around Borj Hammoud. Waterproof, flexible, and infinitely reusable as straps and handles.', icon:'◯◯◯'},
              {n:'Stream 03', from:'Fabric Offcut',      to:'Pouf',      desc:'Upholstery and garment offcuts from local workshops. Never bought new — always rescued before it hits the skip.', icon:'▱▱▱'},
            ].map((m,i)=>
              <div className="mat" key={i}>
                <div>
                  <div className="num">{m.n}</div>
                  <h3>{m.from}<br/><span style={{color:'var(--red)'}}>→</span> {m.to}</h3>
                  <p>{m.desc}</p>
                </div>
                <div className="mat-icon" style={{fontFamily:'ui-monospace,monospace',fontSize:16,letterSpacing:'.2em'}}>{m.icon}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section" style={{background:'var(--light)'}}>
        <div className="container">
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:80,alignItems:'center'}}>
            <div>
              <div className="overline" style={{fontSize:11,letterSpacing:'.22em',textTransform:'uppercase',color:'var(--red)',fontWeight:700,marginBottom:10}}>The Studio</div>
              <h2 style={{fontSize:'clamp(32px,4vw,52px)',fontWeight:700,letterSpacing:'-.02em',lineHeight:1.05,marginBottom:24}}>Borj Hammoud.<br/>1st floor, Flamingo Center.</h2>
              <p style={{color:'var(--grey)',lineHeight:1.65,marginBottom:14,maxWidth:'46ch'}}>Our studio sits above a tire shop on Armenia Street. A team of local artisans — many of whom came to craft through circumstance rather than choice — cut, stitch, and finish every piece by hand.</p>
              <p style={{color:'var(--grey)',lineHeight:1.65,marginBottom:14,maxWidth:'46ch'}}>There is no production line. There are no two identical beanbags. The material dictates the design; we simply refuse to waste it.</p>
              <button className="btn btn-outline" style={{marginTop:12}} onClick={()=>go('contact')}>Visit the Studio {Icons.arrow}</button>
            </div>
            <div className="workshop" style={{aspectRatio:'4/5',margin:0}}>
              <div className="img-scene" style={{background:'#1a1a18'}}>
                <div className="img-code" style={{color:'rgba(255,255,255,.5)'}}>TEAM / STUDIO / BORJ HAMMOUD</div>
                <div style={{position:'absolute',inset:'10%',background:'linear-gradient(145deg,#3a3a35 0%,#1a1a18 80%)'}}>
                  <div style={{position:'absolute',left:'8%',right:'8%',top:'18%',height:'10%',background:'repeating-linear-gradient(90deg,#E8001C 0 18px,#111 18px 36px,#f4f4f4 36px 54px)',opacity:.8}}/>
                  <div style={{position:'absolute',left:'15%',right:'15%',bottom:'15%',height:'40%',background:'radial-gradient(ellipse at 40% 30%,#5a6638 0%,#141412 90%)',clipPath:'ellipse(48% 50% at 50% 60%)'}}/>
                </div>
                <div className="img-tag" style={{color:'rgba(255,255,255,.5)'}}>LIFESTYLE / WORKSHOP</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>What we stand for.</h2>
          </div>
          <div className="values">
            {[
              {n:'01',t:'Zero Waste',    b:"Every piece begins as something someone else discarded. We don't source raw materials — we intercept them."},
              {n:'02',t:'Local Craft',   b:'Cut, stitched and finished in Beirut by a small team. Fair wage, no production line, no anonymity.'},
              {n:'03',t:'One Of A Kind', b:'No two pieces are identical. The banner dictates the pattern. The tube dictates the trim. We just assemble.'},
            ].map(v=>
              <div className="value" key={v.n}>
                <div className="value-num">{v.n}</div>
                <h3>{v.t}</h3>
                <p>{v.b}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{background:'var(--black)',color:'#fff',padding:'80px 0'}}>
        <div className="container">
          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:40}}>
            {[
              ['20','Years In Beirut'],
              ['12,400+','Banners Intercepted'],
              ['8,200+','Pieces Handmade'],
              ['100%','Upcycled Materials'],
            ].map(([n,l])=>
              <div key={l}>
                <div style={{fontSize:52,fontWeight:700,letterSpacing:'-.02em',lineHeight:1,color:'#fff'}}>{n}</div>
                <div style={{fontSize:11,letterSpacing:'.18em',textTransform:'uppercase',color:'rgba(255,255,255,.55)',marginTop:10,fontWeight:700}}>{l}</div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function ContactPage({ go }){
  const [sent, setSent] = React.useState(false);
  return (
    <>
      <section className="pagehead">
        <div className="container">
          <div className="crumbs"><a onClick={()=>go('home')}>Home</a> &nbsp;/&nbsp; Contact</div>
          <h1>Get in touch.</h1>
          <p className="pagehead-sub">Questions, custom commissions, wholesale enquiries or studio visits — we reply to every message, usually within a day.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="contact">
            <div className="contact-info">
              <h3>Visit the studio</h3>
              <p>1st Floor, Flamingo Center<br/>Armenia Street, Borj Hammoud<br/>Beirut, Lebanon<br/><br/><a>Open Tue–Sat · 10:00–18:00</a></p>

              <h3>Email</h3>
              <p><a>hello@waste.studio</a><br/><a>wholesale@waste.studio</a></p>

              <h3>Phone / WhatsApp</h3>
              <p><a>+961 1 234 567</a></p>

              <h3>Social</h3>
              <p><a>Instagram — @waste.studio</a><br/><a>Pinterest — @waste.studio</a></p>
            </div>

            <div>
              {sent ? (
                <div style={{padding:'40px 32px',background:'var(--light)',border:'1px solid var(--black)'}}>
                  <div style={{fontSize:11,letterSpacing:'.2em',textTransform:'uppercase',color:'var(--red)',fontWeight:700,marginBottom:10}}>Message Received</div>
                  <h3 style={{fontSize:28,fontWeight:700,letterSpacing:'-.01em',marginBottom:10}}>Thank you.</h3>
                  <p style={{color:'var(--grey)',lineHeight:1.6,marginBottom:18}}>We'll reply to your enquiry within one business day from Beirut.</p>
                  <button className="btn btn-outline" onClick={()=>setSent(false)}>Send Another</button>
                </div>
              ) : (
                <form onSubmit={(e)=>{e.preventDefault();setSent(true);}}>
                  <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
                    <div className="form-row"><label>First Name</label><input required/></div>
                    <div className="form-row"><label>Last Name</label><input required/></div>
                  </div>
                  <div className="form-row"><label>Email</label><input type="email" required/></div>
                  <div className="form-row"><label>Subject</label>
                    <select>
                      <option>General enquiry</option>
                      <option>Custom commission</option>
                      <option>Wholesale / retail partners</option>
                      <option>Press</option>
                      <option>Studio visit</option>
                    </select>
                  </div>
                  <div className="form-row"><label>Message</label><textarea required placeholder="Tell us a little about what you're looking for…"/></div>
                  <button className="btn btn-black btn-wide" type="submit">Send Message</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

Object.assign(window,{AboutPage,ContactPage});
