import { useState, type CSSProperties } from 'react';
import { ArrowDown, ArrowRight, Menu, X, Plus, Minus, Check } from 'lucide-react';

const flavours = [
  { name: 'Original', note: 'The one and only.', color: '#e30613', bar: '#6b2d1d', light: '#f7d9c7' },
  { name: 'Dark', note: 'A little more cocoa.', color: '#30201d', bar: '#34201b', light: '#d9c4b8' },
  { name: 'White', note: 'Smooth, sweet, iconic.', color: '#e9d9c5', bar: '#b98b66', light: '#fff0d9' },
];

function WaferBar({ tone = '#6b2d1d' }: { tone?: string }) {
  return <div className="wafer-wrap" aria-label="Illustration of a four-finger chocolate wafer">
    <div className="wafer-shadow" />
    <div className="wafer-bar">
      {[0, 1, 2, 3].map((n) => <div className="finger" key={n} style={{ background: `linear-gradient(90deg, ${tone}, #8c4932 48%, ${tone})` }}>
        <span className="finger-shine" />
        <span className="wafer-ridge" />
      </div>)}
    </div>
    <div className="wafer-crumb crumb-one" /><div className="wafer-crumb crumb-two" />
  </div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [flavour, setFlavour] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [saved, setSaved] = useState(false);
  const active = flavours[flavour];
  const closeMenu = () => setMenuOpen(false);

  return <main style={{ '--accent': active.color } as CSSProperties}>
    <div className="topline"><span>HAVE A BREAK. HAVE A KITKAT.</span><span className="topline-right">A LITTLE MOMENT, JUST FOR YOU <span>✳</span></span></div>
    <header className="navbar">
      <a className="brand" href="#home" aria-label="KitKat home"><span className="brand-mark">KITKAT</span><i>®</i></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <a href="#break" onClick={closeMenu}>THE BREAK</a><a href="#flavours" onClick={closeMenu}>OUR FLAVOURS</a><a href="#story" onClick={closeMenu}>OUR STORY</a>
      </nav>
      <a className="nav-cta" href="#flavours">FIND YOUR BREAK <ArrowRight size={15}/></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero" id="home">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot"/> THE ORIGINAL BREAK SINCE 1935</div>
        <h1>MAKE ROOM<br/>FOR A <em>BREAK.</em></h1>
        <p className="hero-lead">Big day? Small pause. Whatever's going on, there's always time to break away.</p>
        <div className="hero-actions"><a className="button-red" href="#flavours">TAKE A BREAK <ArrowRight size={17}/></a><a className="text-link" href="#story">A LITTLE MORE ABOUT US <ArrowDown size={15}/></a></div>
        <div className="hero-footnote"><span className="sunburst">✳</span><span>UNWRAP A MOMENT<br/><b>THAT'S ALL YOURS.</b></span></div>
      </div>
      <div className="hero-art">
        <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
        <div className="hero-sticker">TAKE<br/>IT EASY<span>✳</span></div>
        <WaferBar/>
        <div className="hero-caption"><span>01 / 03</span><span>THE CLASSIC BREAK</span></div>
        <span className="floating-star star-a">✳</span><span className="floating-star star-b">✦</span>
      </div>
      <div className="vertical-note">A MOMENT TO YOURSELF — SINCE 1935</div>
    </section>

    <div className="ticker" id="break"><div className="ticker-track">{Array.from({length: 4}).map((_, i) => <span key={i}>HAVE A BREAK <b>✳</b> HAVE A KITKAT <b>✳</b> MAKE TODAY A LITTLE SWEETER <b>✳</b></span>)}</div></div>

    <section className="flavour-section" id="flavours">
      <div className="section-kicker">01 — PICK YOUR MOMENT</div>
      <div className="flavour-heading"><h2>ONE BREAK.<br/><em>MANY WAYS.</em></h2><p>Some like it classic. Some like to mix it up. Find the break that feels like you.</p></div>
      <div className="flavour-card">
        <div className="flavour-visual" style={{ background: active.light }}>
          <div className="flavour-label">KITKAT® / {active.name.toUpperCase()}</div><WaferBar tone={active.bar}/>
          <div className="flavour-index">0{flavour + 1}<span> / 03</span></div>
        </div>
        <div className="flavour-info">
          <span className="small-label">MEET YOUR MATCH</span><h3>{active.name}<br/>KITKAT.</h3><p>{active.note} Four crisp wafer fingers, covered in deliciously smooth chocolate. The perfect excuse to pause.</p>
          <div className="flavour-picker"><span>CHOOSE YOUR FLAVOUR</span><div className="swatches">{flavours.map((f, i) => <button key={f.name} className={flavour === i ? 'swatch active' : 'swatch'} style={{ background: f.color }} onClick={() => {setFlavour(i); setSaved(false);}} aria-label={f.name} title={f.name}/>)}</div><div className="swatch-names">{flavours.map((f) => <span key={f.name}>{f.name}</span>)}</div></div>
          <div className="quantity-row"><span>YOUR BREAK COUNT</span><div className="quantity"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity"><Minus size={14}/></button><b>{quantity.toString().padStart(2, '0')}</b><button onClick={() => setQuantity(Math.min(9, quantity + 1))} aria-label="Increase quantity"><Plus size={14}/></button></div></div>
          <button className="save-button" onClick={() => setSaved(true)}>{saved ? <>SAVED TO YOUR BREAK LIST <Check size={17}/></> : <>SAVE THIS BREAK <ArrowRight size={17}/></>}</button>
          <span className="demo-note">A little flavour picker — just for fun.</span>
        </div>
      </div>
    </section>

    <section className="story-section" id="story">
      <div className="story-art"><div className="story-circle"><span>✳</span><b>BREAK<br/>THE<br/>ROUTINE.</b></div><div className="story-small">FOUR FINGERS.<br/>INFINITE POSSIBILITIES.</div></div>
      <div className="story-copy"><div className="section-kicker">02 — THE ART OF THE BREAK</div><h2>THE WORLD<br/>CAN <em>WAIT.</em></h2><p>It doesn't have to be a big thing. A deep breath. A favourite song. A moment away from the noise. Since 1935, KitKat has been a little reminder to pause and enjoy the moment.</p><a href="#home" className="story-link">BACK TO THE TOP <ArrowRight size={16}/></a></div>
    </section>

    <section className="closing"><span className="closing-star">✳</span><p>YOU'VE DONE ENOUGH FOR NOW.</p><h2>GO ON.<br/><em>TAKE FIVE.</em></h2><a href="#flavours" className="button-light">FIND YOUR BREAK <ArrowRight size={17}/></a><div className="closing-type">HAVE A BREAK. HAVE A KITKAT.</div></section>
    <footer><a className="brand footer-brand" href="#home"><span className="brand-mark">KITKAT</span><i>®</i></a><span>MAKE ROOM FOR A LITTLE JOY.</span><span className="footer-right">Independent fan-made concept. Not affiliated with or endorsed by Nestlé or KitKat.</span></footer>
  </main>;
}