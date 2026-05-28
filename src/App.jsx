import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from '@studio-freight/lenis'

gsap.registerPlugin(ScrollTrigger)

const CATEGORIES = [
  { cls: 'cat-c1', name: 'Chips & Snacks', count: '80+ items', num: '01' },
  { cls: 'cat-c2', name: 'Cold Drinks', count: '60+ items', num: '02' },
  { cls: 'cat-c3', name: 'Hot Coffee', count: '12 drinks', num: '03' },
  { cls: 'cat-c4', name: 'Hot Food', count: 'Ready to go', num: '04' },
  { cls: 'cat-c5', name: 'Cold Food', count: 'Grab & go', num: '05' },
]

const LAYS = [
  { emoji: '🟡', name: "Lay's Classic", sub: 'Original salted', price: '$1.99', badge: 'Fan Fav' },
  { emoji: '🧅', name: "Lay's Sour Cream & Onion", sub: 'Creamy & tangy', price: '$1.99', badge: '' },
  { emoji: '🍋', name: "Lay's Limón", sub: 'Zesty lime twist', price: '$1.99', badge: 'Spicy' },
  { emoji: '🧀', name: "Lay's Cheddar & Sour Cream", sub: 'Double cheese hit', price: '$2.29', badge: '' },
  { emoji: '🥓', name: "Lay's BBQ", sub: 'Smoky & sweet', price: '$1.99', badge: '' },
  { emoji: '🌶️', name: "Lay's Flamin' Hot", sub: 'Turn up the heat', price: '$2.29', badge: 'Hot 🔥' },
]

const DORITOS = [
  { emoji: '🔴', name: 'Doritos Nacho Cheese', sub: 'The original', price: '$2.29', badge: 'Classic' },
  { emoji: '🌮', name: 'Doritos Cool Ranch', sub: 'Cool & bold', price: '$2.29', badge: '' },
  { emoji: '🔥', name: 'Doritos Flamin\' Hot', sub: 'Seriously hot', price: '$2.49', badge: 'Hot 🔥' },
  { emoji: '🟠', name: 'Doritos Spicy Nacho', sub: 'Extra kick', price: '$2.29', badge: '' },
  { emoji: '🫙', name: 'Doritos Salsa Verde', sub: 'Tangy green salsa', price: '$2.49', badge: 'New' },
  { emoji: '💜', name: 'Doritos 3D Crunch', sub: 'Big crunch energy', price: '$2.79', badge: 'New' },
]

const COFFEE = [
  { emoji: '☕', name: 'Drip Coffee', sub: 'Fresh brewed, any size', price: '$1.50', tag: 'Small' },
  { emoji: '☕', name: 'Drip Coffee', sub: 'Fresh brewed, any size', price: '$1.99', tag: 'Large' },
  { emoji: '🧋', name: 'Iced Latte', sub: 'Espresso + cold milk', price: '$3.49', tag: 'Cold' },
  { emoji: '🍵', name: 'Cappuccino', sub: 'Double shot, foamy', price: '$3.99', tag: 'Hot' },
  { emoji: '🍫', name: 'Hot Chocolate', sub: 'Rich & creamy', price: '$2.99', tag: 'Hot' },
  { emoji: '🧃', name: 'Cold Brew Bottle', sub: 'Nitro-style, 12oz', price: '$4.49', tag: 'Cold' },
]

const HOT_FOOD = [
  { emoji: '🌭', name: 'Roller Hot Dog', sub: 'Classic beef dog — always on the grill', price: '$1.99' },
  { emoji: '🍕', name: 'Pizza Slice', sub: 'Pepperoni or cheese, heated fresh', price: '$2.99' },
  { emoji: '🌯', name: 'Breakfast Burrito', sub: 'Egg, cheese & sausage', price: '$3.49' },
  { emoji: '🍟', name: 'Tater Wedges', sub: 'Crispy seasoned potato wedges', price: '$2.49' },
  { emoji: '🥙', name: 'Chicken Wrap', sub: 'Grilled chicken, lettuce & sauce', price: '$4.99' },
  { emoji: '🥞', name: 'Pancake Stack', sub: '3-pack, maple syrup included', price: '$3.29' },
]

const COLD_FOOD = [
  { emoji: '🥗', name: 'Caesar Salad', sub: 'Romaine, croutons, parmesan', price: '$5.49' },
  { emoji: '🥪', name: 'Turkey Club Sandwich', sub: 'On sourdough, chilled', price: '$5.99' },
  { emoji: '🍱', name: 'Sushi Bento Box', sub: '8-piece assorted rolls', price: '$7.99' },
  { emoji: '🧀', name: 'Cheese & Cracker Pack', sub: 'Cheddar, gouda, crackers', price: '$4.29' },
  { emoji: '🍦', name: 'Yogurt Parfait', sub: 'Granola, berries, honey', price: '$3.99' },
  { emoji: '🥩', name: 'Protein Box', sub: 'Hard boiled eggs, cheese, deli meat', price: '$6.49' },
]

const MARQUEE_ITEMS = ['Open 24/7', "Lay's & Doritos", 'Hot Coffee', 'Ready-to-Go Food', 'Cold Grab & Go', 'Fresh Daily']

export default function App() {
  const loaderRef = useRef(null)
  const barFillRef = useRef(null)
  const curtainRef = useRef(null)
  const cursorRef = useRef(null)

  /* ── Cursor ── */
  useEffect(() => {
    const el = cursorRef.current
    const onMove = (e) => {
      gsap.to(el, { x: e.clientX, y: e.clientY, duration: 0.06, ease: 'none' })
    }
    const onEnter = () => el.classList.add('expanded')
    const onLeave = () => el.classList.remove('expanded')
    window.addEventListener('mousemove', onMove)
    document.querySelectorAll('button, a, .cat-card, .prod-card').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })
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
        const tl = gsap.timeline()
        tl.to(loader, { yPercent: -100, duration: 0.9, ease: 'power3.inOut', delay: 0.2 })
          .set(loader, { display: 'none' })
      }
    }, 80)
    return () => clearInterval(iv)
  }, [])

  /* ── Lenis smooth scroll ── */
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.lagSmoothing(0)
    return () => lenis.destroy()
  }, [])

  /* ── Scroll reveals ── */
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    els.forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
        }
      )
    })
  }, [])

  /* ── Marquee ── */
  useEffect(() => {
    gsap.to('.marquee-track', {
      xPercent: -50,
      repeat: -1,
      duration: 18,
      ease: 'none',
    })
  }, [])

  /* ── Hero parallax ── */
  useEffect(() => {
    gsap.to('.hero-grid', {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    })
  }, [])

  return (
    <>
      {/* Cursor */}
      <div id="cursor" ref={cursorRef} />

      {/* Loader */}
      <div id="loader" ref={loaderRef}>
        <div className="loader-word"><span>NORTH</span></div>
        <div className="loader-bar"><div className="loader-bar-fill" ref={barFillRef} /></div>
      </div>

      {/* Curtain */}
      <div id="curtain" ref={curtainRef} />

      {/* Nav */}
      <nav>
        <a href="#" className="nav-logo">NORTH</a>
        <ul className="nav-links">
          <li><a href="#categories">Shop</a></li>
          <li><a href="#chips">Chips</a></li>
          <li><a href="#coffee">Coffee</a></li>
          <li><a href="#hotfood">Hot Food</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#hours">Hours</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-content">
          <p className="hero-eyebrow">Open All Hours — Est. 2010</p>
          <h1 className="hero-title">
            YOUR<br />
            <em>CORNER</em>
            STORE
          </h1>
          <div className="hero-sub">
            <p className="hero-desc">
              Everything you need, any time you need it. Fresh food, cold drinks, and everyday essentials — right around the corner.
            </p>
            <button className="hero-cta">
              Shop Now <span>→</span>
            </button>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span className="marquee-item" key={i}>
              <span className="marquee-dot" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Categories */}
      <section className="section" id="categories">
        <p className="section-label reveal">Browse by category</p>
        <h2 className="section-title reveal">What are you<br />looking for?</h2>
        <div className="categories-grid">
          {CATEGORIES.map((c) => (
            <div className={`cat-card ${c.cls}`} key={c.num}>
              <div className="cat-bg" />
              <div className="cat-overlay" />
              <div className="cat-info">
                <p className="cat-num">{c.num}</p>
                <p className="cat-name">{c.name}</p>
                <p className="cat-count">{c.count}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Chips: Lay's ── */}
      <section className="section" id="chips" style={{ paddingTop: 0 }}>
        <div className="chip-brand-header reveal">
          <div className="chip-brand-badge lays-badge">LAY'S</div>
          <div>
            <p className="section-label">Classic flavours</p>
            <h2 className="section-title" style={{ marginBottom: 0 }}>Every Lay's<br />in the house.</h2>
          </div>
        </div>
        <div className="chip-grid">
          {LAYS.map((p, i) => (
            <div className="chip-card reveal" key={i}>
              <div className="chip-emoji">{p.emoji}</div>
              <div className="chip-info">
                <div className="chip-top">
                  <p className="chip-name">{p.name}</p>
                  {p.badge && <span className="chip-tag">{p.badge}</span>}
                </div>
                <p className="chip-sub">{p.sub}</p>
              </div>
              <div className="chip-price-row">
                <span className="chip-price">{p.price}</span>
                <button className="prod-add">+</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Chips: Doritos ── */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="chip-brand-header reveal">
          <div className="chip-brand-badge doritos-badge">DORITOS</div>
          <div>
            <p className="section-label">Bold & crunchy</p>
            <h2 className="section-title" style={{ marginBottom: 0 }}>All the<br />Doritos flavours.</h2>
          </div>
        </div>
        <div className="chip-grid">
          {DORITOS.map((p, i) => (
            <div className="chip-card reveal" key={i}>
              <div className="chip-emoji">{p.emoji}</div>
              <div className="chip-info">
                <div className="chip-top">
                  <p className="chip-name">{p.name}</p>
                  {p.badge && <span className="chip-tag">{p.badge}</span>}
                </div>
                <p className="chip-sub">{p.sub}</p>
              </div>
              <div className="chip-price-row">
                <span className="chip-price">{p.price}</span>
                <button className="prod-add">+</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Coffee ── */}
      <section className="section coffee-section" id="coffee">
        <div className="coffee-header">
          <div>
            <p className="section-label reveal">Freshly brewed</p>
            <h2 className="section-title reveal">Hot Coffee<br /><em style={{color:'var(--blue)'}}>& Cold Drinks.</em></h2>
          </div>
          <p className="coffee-sub reveal">Brewed to order, any size, any time. Because a good day starts with a great cup.</p>
        </div>
        <div className="coffee-grid">
          {COFFEE.map((c, i) => (
            <div className="coffee-card reveal" key={i}>
              <div className="coffee-emoji">{c.emoji}</div>
              <span className="coffee-temp-tag">{c.tag}</span>
              <p className="coffee-name">{c.name}</p>
              <p className="coffee-sub-text">{c.sub}</p>
              <div className="chip-price-row" style={{ marginTop: 'auto', paddingTop: 12 }}>
                <span className="chip-price">{c.price}</span>
                <button className="prod-add">+</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Hot Food ── */}
      <section className="section hot-food-section" id="hotfood">
        <div className="food-split-header">
          <div>
            <p className="section-label reveal">Ready right now</p>
            <h2 className="section-title reveal">Hot Food.<br />No Wait.</h2>
          </div>
          <p className="food-split-desc reveal">Made fresh throughout the day — grab it hot and go.</p>
        </div>
        <div className="food-list">
          {HOT_FOOD.map((f, i) => (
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

      {/* ── Cold Food ── */}
      <section className="section cold-food-section" id="coldfood">
        <div className="food-split-header">
          <div>
            <p className="section-label reveal">Grab & go</p>
            <h2 className="section-title reveal">Cold Food.<br />Always Fresh.</h2>
          </div>
          <p className="food-split-desc reveal">Prepped daily, kept cold, ready when you are.</p>
        </div>
        <div className="food-list">
          {COLD_FOOD.map((f, i) => (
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

      {/* Hours */}
      <div className="hours-banner" id="hours">
        <div>
          <h2 className="hours-title">ALWAYS<br />OPEN.</h2>
        </div>
        <div className="hours-list">
          {[
            ['Monday – Friday', '6:00 AM – 12:00 AM'],
            ['Saturday', '7:00 AM – 1:00 AM'],
            ['Sunday', '8:00 AM – 11:00 PM'],
            ['Public Holidays', 'Open as usual'],
          ].map(([day, time]) => (
            <div className="hours-row" key={day}>
              <span className="hours-day">{day}</span>
              <span>{time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* About */}
      <div className="about-strip" id="about">
        <div className="about-left">
          <p className="section-label reveal">Our Story</p>
          <h2 className="about-big reveal">
            MORE THAN<br />JUST A<br /><em>STORE.</em>
          </h2>
        </div>
        <div className="about-right">
          <p className="about-body reveal">
            NORTH was born from a simple idea: a neighbourhood store that never sleeps. Since 2010 we've been the first stop on the morning commute and the last stop on a late night. We stock local, we think fresh, and we keep the lights on — always.
          </p>
          <div className="stat-row">
            {[
              ['14+', 'Years Open'],
              ['2,400+', 'Products'],
              ['6', 'Locations'],
            ].map(([num, label]) => (
              <div className="stat-block reveal" key={label}>
                <span className="stat-num">{num}</span>
                <span className="stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer>
        <div className="footer-top">
          <div className="footer-brand">NORTH</div>
          <nav className="footer-nav">
            <div className="footer-col">
              <h4>Shop</h4>
              <ul>
                <li>Lay's Chips</li>
                <li>Doritos</li>
                <li>Hot Coffee</li>
                <li>Hot Food</li>
                <li>Cold Food</li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li>About Us</li>
                <li>Careers</li>
                <li>Press</li>
                <li>Sustainability</li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Help</h4>
              <ul>
                <li>Contact</li>
                <li>Find a Store</li>
                <li>Loyalty Card</li>
                <li>Returns</li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© 2026 NORTH Convenience Store. All rights reserved.</span>
          <span>Privacy · Terms · Cookies</span>
        </div>
      </footer>
    </>
  )
}
