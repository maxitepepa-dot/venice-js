import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from '@studio-freight/lenis'

gsap.registerPlugin(ScrollTrigger)

/* ── Real business data: Fresh Halal Bite, West Long Branch NJ ── */
const MENU_CATS = [
  { cls: 'cat-c1', name: 'Platters',  count: 'Chicken · Lamb · Mixed', num: '01' },
  { cls: 'cat-c2', name: 'Burgers',   count: 'Classic · Bacon · Italian', num: '02' },
  { cls: 'cat-c3', name: 'Sandwiches',count: 'Chicken · Fish · Cheesesteaks', num: '03' },
  { cls: 'cat-c4', name: 'Specials',  count: 'With fries & soda', num: '04' },
  { cls: 'cat-c5', name: 'Sides',     count: 'Fries · Wedges · Rings', num: '05' },
]

const PLATTERS = [
  {
    img: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=600&q=80',
    tag: 'Halal Certified', tagStyle: 'green',
    name: 'Chicken Platter',
    sub: 'Grilled or fried chicken over rice with salad, sauces & pita',
    price: '$12.99'
  },
  {
    img: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&q=80',
    tag: 'Halal Certified', tagStyle: 'green',
    name: 'Lamb Platter',
    sub: 'Seasoned shaved lamb over rice with salad, sauces & pita',
    price: '$12.99'
  },
  {
    img: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&q=80',
    tag: 'Best Value', tagStyle: 'gold',
    name: 'Mixed Chicken & Lamb',
    sub: 'Best of both worlds — chicken and lamb over rice, salad & sauces',
    price: '$16.88'
  },
  {
    img: 'https://images.unsplash.com/photo-1606851094291-6efae152bb87?w=600&q=80',
    tag: 'Fan Favourite', tagStyle: '',
    name: 'Chicken Roll',
    sub: 'Grilled chicken wrapped in fresh pita with lettuce, tomato & sauce',
    price: '$9.08'
  },
]

const BURGERS = [
  { name: 'Cheeseburger', sub: 'Classic beef patty, cheese, lettuce, tomato & special sauce', price: '$7.15', tag: 'Classic', tagStyle: '' },
  { name: 'Flame Cheeseburger', sub: 'Flame-grilled beef patty with melted cheese', price: '$7.15', tag: '', tagStyle: '' },
  { name: 'Double Cheeseburger', sub: 'Two beef patties, double cheese, all the fixings', price: '$10.40', tag: 'Double', tagStyle: 'gold' },
  { name: 'Italian Cheeseburger', sub: 'Beef patty topped with peppers, onions & melted cheese', price: '$10.40', tag: '', tagStyle: '' },
  { name: 'Double Italian Cheeseburger', sub: 'Double patty Italian-style with peppers & onions', price: '$14.30', tag: 'Double', tagStyle: 'gold' },
  { name: 'Bacon Cheeseburger', sub: 'Beef patty, crispy bacon, cheese & special sauce', price: '$10.40', tag: '', tagStyle: '' },
]

const SANDWICHES = [
  {
    img: 'https://images.unsplash.com/photo-1606131731446-5568d87113aa?w=600&q=80',
    tag: 'Halal Certified', tagStyle: 'green',
    name: 'Lamb Gyro',
    sub: 'Shaved seasoned lamb wrapped in warm pita with lettuce, tomato & tzatziki',
    price: '$10.40'
  },
  {
    img: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&q=80',
    tag: 'Spicy', tagStyle: 'red',
    name: 'Zinger Chicken Sandwich',
    sub: 'Crispy spicy fried chicken breast, lettuce & mayo on a toasted bun',
    price: '$8.45'
  },
  {
    img: 'https://images.unsplash.com/photo-1606851094291-6efae152bb87?w=600&q=80',
    tag: '', tagStyle: '',
    name: 'Grilled Chicken Sandwich',
    sub: 'Grilled chicken breast, lettuce, tomato & mayo on a toasted bun',
    price: '$8.45'
  },
  {
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
    tag: 'Philly Style', tagStyle: 'gold',
    name: 'Philly Cheesesteak',
    sub: 'Shaved steak, grilled onions & peppers, melted cheese on a hoagie roll',
    price: '$10.40'
  },
  {
    img: 'https://images.unsplash.com/photo-1606131731446-5568d87113aa?w=600&q=80',
    tag: 'Fresh Catch', tagStyle: 'green',
    name: 'Fish Sandwich',
    sub: 'Crispy battered fish fillet, lettuce & tartar sauce on a toasted bun',
    price: '$8.45'
  },
  {
    img: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&q=80',
    tag: '', tagStyle: '',
    name: 'Italian Chicken Cheesesteak',
    sub: 'Grilled chicken, peppers, onions & melted cheese on a hoagie roll',
    price: '$12.99'
  },
]

const MORE_SANDWICHES = [
  { name: 'Double Chicken Sandwich', sub: 'Two crispy chicken fillets, lettuce & mayo', price: '$10.40' },
  { name: 'Spicy Chicken Sandwich', sub: 'Crispy fried chicken with spicy seasoning', price: '$8.45' },
  { name: 'Turkey Bacon Sandwich', sub: 'Sliced turkey breast, crispy bacon, lettuce & mayo', price: '$8.45' },
  { name: 'Whiting Fish Sandwich', sub: 'Crispy whiting fillet, lettuce & tartar sauce', price: '$8.45' },
  { name: 'Tilapia Sandwich', sub: 'Crispy tilapia fillet, lettuce & special sauce', price: '$8.45' },
  { name: 'Italian Chicken Sandwich', sub: 'Grilled chicken, peppers, onions & melted cheese', price: '$10.40' },
  { name: 'Chicken Steak', sub: 'Shaved seasoned chicken, grilled onions & cheese on a hoagie roll', price: '$10.40' },
  { name: 'Italian Cheesesteak', sub: 'Shaved steak with peppers, onions & melted cheese', price: '$10.40' },
]

const SPECIALS = [
  { name: 'Cheeseburger Special', sub: 'Cheeseburger + Fries + Soda', price: '$11.70' },
  { name: 'Grilled Chicken Special', sub: 'Grilled Chicken Sandwich + Fries + Soda', price: '$12.35' },
  { name: 'Spicy Chicken Special', sub: 'Spicy Chicken Sandwich + Fries + Soda', price: '$12.35' },
  { name: 'Fish Sandwich Special', sub: 'Fish Sandwich + Fries + Soda', price: '$12.35' },
  { name: 'Whiting Fish Special', sub: 'Whiting Fish Sandwich + Fries + Soda', price: '$12.99' },
  { name: 'Chicken Sandwich Special', sub: 'Chicken Sandwich + Fries + Soda', price: '$11.70' },
  { name: 'Philly Cheesesteak Special', sub: 'Philly Cheesesteak + Fries + Soda', price: '$12.99' },
  { name: 'Chicken Cheesesteak Special', sub: 'Chicken Cheesesteak + Fries + Soda', price: '$9.99' },
  { name: 'Italian Cheesesteak Special', sub: 'Italian Cheesesteak + Fries + Soda', price: '$9.99' },
  { name: 'Lamb Gyro Special', sub: 'Lamb Gyro on Pita + Fries + Soda', price: '$9.99' },
]

const SIDES = [
  { emoji: '🍟', name: 'Small Bag of Fries', sub: 'Crispy golden fries', price: '$3.88' },
  { emoji: '🍟', name: '2-in-1 Box of Fries', sub: 'Double portion, perfect for sharing', price: '$8.45' },
  { emoji: '🍟', name: '3-in-1 Box of Fries', sub: 'Family-size, triple portion', price: '$12.99' },
  { emoji: '🧅', name: '12-pc Onion Rings', sub: 'Crispy battered onion rings', price: '$5.20' },
  { emoji: '🥔', name: '10-pc Potato Wedges', sub: 'Seasoned crispy wedges', price: '$5.20' },
  { emoji: '🍔', name: 'Beef Patty', sub: 'Plain seasoned beef patty', price: '$3.88' },
  { emoji: '🧀', name: 'Mac & Cheese', sub: 'Creamy cheesy macaroni', price: '$2.60' },
  { emoji: '🥣', name: 'Mashed Potatoes', sub: 'Buttery mashed potatoes', price: '$2.60' },
  { emoji: '🥗', name: 'Coleslaw', sub: 'Fresh creamy coleslaw', price: '$3.88' },
]

const MARQUEE_ITEMS = ['Halal Certified', '186 Locust Ave, West Long Branch NJ', 'Open 10AM – 9:45PM', 'Free Delivery on Orders $50+', 'Grubhub · Uber Eats · Seamless', 'Lamb Gyro · Italian Cheeseburger · Chicken Platter']

const HALAL_ART = [
  'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=600&q=80',
  'https://images.unsplash.com/photo-1606131731446-5568d87113aa?w=600&q=80',
  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
  'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&q=80',
]

export default function App() {
  const loaderRef  = useRef(null)
  const barFillRef = useRef(null)
  const curtainRef = useRef(null)
  const cursorRef  = useRef(null)

  /* ── Cursor ── */
  useEffect(() => {
    const el = cursorRef.current
    const onMove = e => gsap.to(el, { x: e.clientX, y: e.clientY, duration: 0.06, ease: 'none' })
    const expand  = () => el.classList.add('expanded')
    const shrink  = () => el.classList.remove('expanded')
    window.addEventListener('mousemove', onMove)
    document.querySelectorAll('button,a,.cat-card,.dish-card,.review-card,.combo-card,.food-row')
      .forEach(n => { n.addEventListener('mouseenter', expand); n.addEventListener('mouseleave', shrink) })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  /* ── Loader ── */
  useEffect(() => {
    const fill = barFillRef.current
    const loader = loaderRef.current
    let prog = 0
    const iv = setInterval(() => {
      prog = Math.min(prog + Math.random() * 18, 100)
      gsap.to(fill, { width: `${prog}%`, duration: 0.15 })
      if (prog >= 100) {
        clearInterval(iv)
        gsap.timeline()
          .to(loader, { yPercent: -100, duration: 0.9, ease: 'power3.inOut', delay: 0.2 })
          .set(loader, { display: 'none' })
      }
    }, 80)
    return () => clearInterval(iv)
  }, [])

  /* ── Lenis ── */
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    const raf = time => { lenis.raf(time); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.lagSmoothing(0)
    return () => lenis.destroy()
  }, [])

  /* ── Scroll reveals ── */
  useEffect(() => {
    document.querySelectorAll('.reveal').forEach(el =>
      gsap.fromTo(el,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' } }
      )
    )
  }, [])

  /* ── Marquee ── */
  useEffect(() => {
    gsap.to('.marquee-track', { xPercent: -50, repeat: -1, duration: 22, ease: 'none' })
  }, [])

  /* ── Hero parallax ── */
  useEffect(() => {
    gsap.to('.hero-img', {
      yPercent: 20, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    })
  }, [])

  return (
    <>
      {/* Cursor */}
      <div id="cursor" ref={cursorRef} />

      {/* Loader */}
      <div id="loader" ref={loaderRef}>
        <div className="loader-word">
          FRESH<br /><em>HALAL</em><br />BITE
        </div>
        <div className="loader-bar"><div className="loader-bar-fill" ref={barFillRef} /></div>
      </div>

      {/* Curtain */}
      <div id="curtain" ref={curtainRef} />

      {/* Top accent border */}
      <div className="oax-border" />

      {/* Nav */}
      <nav>
        <a href="#" className="nav-logo">
          Fresh Halal Bite
          <span>186 Locust Ave · West Long Branch, NJ</span>
        </a>
        <ul className="nav-links">
          <li><a href="#menu">Menu</a></li>
          <li><a href="#platters">Platters</a></li>
          <li><a href="#sandwiches">Sandwiches</a></li>
          <li><a href="#specials">Specials</a></li>
          <li><a href="#hours">Hours</a></li>
          <li><a href="tel:" className="nav-cta">Order Online</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-img" />
        <div className="hero-bg" />
        <div className="hero-pattern" />
        <div className="hero-content">
          <div className="hero-rating">
            <span className="hero-stars">100%</span>
            <span>Halal Certified · West Long Branch, NJ</span>
          </div>
          <h1 className="hero-title">
            FRESH
            <em>HALAL</em>
            BITE
          </h1>
          <div className="hero-meta">
            <span className="hero-meta-item"><span className="icon">📍</span> 186 Locust Ave, West Long Branch, NJ</span>
            <span className="hero-meta-item"><span className="icon">🕗</span> Open Daily · 10:00 AM – 9:45 PM</span>
            <span className="hero-meta-item"><span className="icon">🚗</span> Grubhub · Uber Eats · Seamless</span>
          </div>
          <div className="hero-sub">
            <button className="hero-cta">View Menu ↓</button>
            <button className="hero-cta-outline">Order for Delivery →</button>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span className="marquee-item" key={i}>
              <span className="marquee-dot" />{item}
            </span>
          ))}
        </div>
      </div>

      {/* Menu Categories */}
      <section className="section" id="menu">
        <div className="menu-intro">
          <div>
            <p className="section-label reveal">Halal-Friendly Fast Casual</p>
            <h2 className="section-title reveal">Burgers, Bowls<br />&amp; <em>Platters.</em></h2>
          </div>
          <p className="menu-intro-right reveal">
            Classic American fast food — burgers, sandwiches, gyros & platters — made halal without sacrificing taste. Everything fresh, every day.
          </p>
        </div>
        <div className="categories-grid">
          {MENU_CATS.map(c => (
            <div className={`cat-card ${c.cls}`} key={c.num}>
              <div className="cat-bg" />
              <div className="cat-overlay" />
              <div className="steam">
                <div className="steam-line" />
                <div className="steam-line" />
                <div className="steam-line" />
              </div>
              <div className="cat-info">
                <p className="cat-num">{c.num}</p>
                <p className="cat-name">{c.name}</p>
                <p className="cat-count">{c.count}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Art Strip */}
      <div className="art-strip">
        {HALAL_ART.map((src, i) => (
          <div key={i} className="art-tile" style={{ backgroundImage: `url(${src})` }} />
        ))}
      </div>

      {/* Platters */}
      <section className="section menu-section" id="platters">
        <p className="section-label reveal">Halal Certified</p>
        <h2 className="section-title reveal">The Platters.</h2>
        <div className="dish-grid">
          {PLATTERS.map((d, i) => (
            <div className="dish-card reveal" key={i}>
              <div className="dish-img" style={{ backgroundImage: `url(${d.img})` }} />
              <div className="dish-body">
                <span className={`dish-tag ${d.tagStyle}`}>{d.tag}</span>
                <p className="dish-name">{d.name}</p>
                <p className="dish-sub">{d.sub}</p>
                <span className="dish-price">{d.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Burgers */}
      <section className="section menu-section">
        <p className="section-label reveal">Flame-Grilled</p>
        <h2 className="section-title reveal">Burgers &amp;<br /><em>Cheeseburgers.</em></h2>
        <div className="food-list">
          {BURGERS.map((f, i) => (
            <div className="food-row reveal" key={i}>
              <span className="food-emoji">🍔</span>
              <div className="food-text">
                <p className="food-name">{f.name} {f.tag && <span className={`dish-tag ${f.tagStyle}`} style={{marginLeft:8, verticalAlign:'middle'}}>{f.tag}</span>}</p>
                <p className="food-sub">{f.sub}</p>
              </div>
              <div className="food-right">
                <span className="food-price">{f.price}</span>
                <button className="prod-add">+</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sandwiches */}
      <section className="section menu-section" id="sandwiches">
        <p className="section-label reveal">Made Fresh to Order</p>
        <h2 className="section-title reveal">Sandwiches &amp;<br /><em>Gyros.</em></h2>
        <div className="dish-grid">
          {SANDWICHES.map((d, i) => (
            <div className="dish-card reveal" key={i}>
              <div className="dish-img" style={{ backgroundImage: `url(${d.img})` }} />
              <div className="dish-body">
                {d.tag && <span className={`dish-tag ${d.tagStyle}`}>{d.tag}</span>}
                <p className="dish-name">{d.name}</p>
                <p className="dish-sub">{d.sub}</p>
                <span className="dish-price">{d.price}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="food-list" style={{marginTop: 64}}>
          {MORE_SANDWICHES.map((f, i) => (
            <div className="food-row reveal" key={i}>
              <span className="food-emoji">🥪</span>
              <div className="food-text">
                <p className="food-name">{f.name}</p>
                <p className="food-sub">{f.sub}</p>
              </div>
              <div className="food-right">
                <span className="food-price">{f.price}</span>
                <button className="prod-add">+</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Specials */}
      <section className="section menu-section" id="specials">
        <div className="food-split-header">
          <div>
            <p className="section-label reveal">Best Value</p>
            <h2 className="section-title reveal">Combo<br /><em>Specials.</em></h2>
          </div>
          <p className="food-split-desc reveal">Every special comes with fries &amp; a soda — the easiest way to order.</p>
        </div>
        <div className="combo-grid">
          {SPECIALS.map((s, i) => (
            <div className="combo-card reveal" key={i}>
              <div>
                <p className="combo-name">{s.name}</p>
                <p className="combo-sub">{s.sub}</p>
              </div>
              <span className="combo-price">{s.price}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Sides */}
      <section className="section menu-section">
        <p className="section-label reveal">On The Side</p>
        <h2 className="section-title reveal">Fries, Wedges<br />&amp; <em>More.</em></h2>
        <div className="food-list">
          {SIDES.map((f, i) => (
            <div className="food-row reveal" key={i}>
              <span className="food-emoji">{f.emoji}</span>
              <div className="food-text">
                <p className="food-name">{f.name}</p>
                <p className="food-sub">{f.sub}</p>
              </div>
              <div className="food-right">
                <span className="food-price">{f.price}</span>
                <button className="prod-add">+</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hours, Location & Delivery */}
      <div className="info-strip" id="hours">
        <div className="info-left">
          <p className="info-open">We're open</p>
          <h2 className="info-big">10AM<br />–<br />9:45PM</h2>
        </div>
        <div className="info-right">
          <div className="hours-list">
            {[
              ['Monday – Sunday', '10:00 AM – 9:45 PM'],
            ].map(([day, time]) => (
              <div className="hours-row" key={day}>
                <span className="hours-day">{day}</span>
                <span>{time}</span>
              </div>
            ))}
          </div>
          <div className="location-block">
            <span className="location-label">Address</span>
            <span className="location-value">186 Locust Ave<br />West Long Branch, NJ</span>
          </div>
          <div className="location-block">
            <span className="location-label">Order For Delivery</span>
            <div className="delivery-badges">
              <span className="delivery-badge">Grubhub</span>
              <span className="delivery-badge">Uber Eats</span>
              <span className="delivery-badge">Seamless</span>
            </div>
            <span className="location-value" style={{marginTop: 8, opacity: 0.6, fontWeight: 400, fontSize: '0.85rem'}}>
              Free delivery on orders $50+ · 15% service fee (max $14)
            </span>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="about-strip" id="about">
        <div className="about-left">
          <div className="about-left-img" />
          <p className="section-label reveal" style={{position:'relative',zIndex:1}}>Why Try Us</p>
          <h2 className="about-big reveal">
            HALAL.<br />FRESH.<br /><em>FAST.</em>
          </h2>
        </div>
        <div className="about-right">
          <p className="about-body reveal">
            Fresh Halal Bite brings classic American fast food — burgers, sandwiches, platters & gyros — with halal-certified options that don't sacrifice taste. Popular picks include the Italian Cheeseburger, Chicken Platter, and Lamb Gyro. Order online via Grubhub, Uber Eats, or Seamless, or stop by for pickup.
          </p>
          <div className="stat-row">
            {[['100%','Halal Certified'],['$50+','Free Delivery'],['7','Days a Week']].map(([n,l]) => (
              <div className="stat-block reveal" key={l}>
                <span className="stat-num">{n}</span>
                <span className="stat-label">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer>
        <div className="footer-top">
          <div className="footer-brand">
            Fresh<br /><span>Halal Bite</span>
          </div>
          <nav className="footer-nav">
            <div className="footer-col">
              <h4>Menu</h4>
              <ul>
                <li>Platters</li>
                <li>Burgers</li>
                <li>Sandwiches</li>
                <li>Specials</li>
                <li>Sides</li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Visit</h4>
              <ul>
                <li>186 Locust Ave</li>
                <li>West Long Branch, NJ</li>
                <li>10:00 AM – 9:45 PM</li>
                <li>Open Daily</li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Order</h4>
              <ul>
                <li>Grubhub</li>
                <li>Uber Eats</li>
                <li>Seamless</li>
                <li>Pickup In-Store</li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Fresh Halal Bite · 186 Locust Ave, West Long Branch NJ</span>
          <span>100% Halal Certified</span>
        </div>
      </footer>

      {/* Bottom accent border */}
      <div className="oax-border" />
    </>
  )
}
