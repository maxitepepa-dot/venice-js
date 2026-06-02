import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from '@studio-freight/lenis'

gsap.registerPlugin(ScrollTrigger)

/* ── Real business data ── */
const RATINGS = [
  { platform: 'Yelp',       score: '4.5', max: '5', count: '53 reviews' },
  { platform: 'DoorDash',   score: '4.7', max: '5', count: '500+ reviews' },
  { platform: 'Tripadvisor',score: '5.0', max: '5', count: '1 review' },
]

const MENU_CATS = [
  { cls: 'cat-c1', name: 'Tacos',     count: 'Al pastor · Chorizo · Shrimp', num: '01' },
  { cls: 'cat-c2', name: 'Tostadas',  count: 'Carnitas · Al pastor · Fish',  num: '02' },
  { cls: 'cat-c3', name: 'Empanadas', count: 'Beef · Cheese · Chicken',      num: '03' },
  { cls: 'cat-c4', name: 'Bebidas',   count: 'Agua fresca · Horchata',       num: '04' },
  { cls: 'cat-c5', name: 'Postres',   count: 'Flan · Churros · Tres leches', num: '05' },
]

const TACOS = [
  {
    img: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=600&q=80',
    tag: 'Fan Favourite', tagStyle: '',
    name: 'Al Pastor',
    sub: 'Marinated pork, pineapple, cilantro & onion on fresh corn tortilla',
    price: '$3.50'
  },
  {
    img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80',
    tag: 'Fresh Catch', tagStyle: 'green',
    name: 'Shrimp Taco',
    sub: 'Grilled shrimp, avocado crema, shredded cabbage & pico de gallo',
    price: '$4.50'
  },
  {
    img: 'https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?w=600&q=80',
    tag: 'Hecho a Mano', tagStyle: 'gold',
    name: 'Chorizo',
    sub: 'House-made chorizo, queso fresco, salsa roja & lime',
    price: '$3.50'
  },
  {
    img: 'https://images.unsplash.com/photo-1531039349065-7b99f7539ea6?w=600&q=80',
    tag: 'De la Casa', tagStyle: '',
    name: 'Tripa',
    sub: 'Crispy beef tripe, cilantro, onion & salsa verde',
    price: '$3.50'
  },
  {
    img: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=600&q=80',
    tag: 'Traditional', tagStyle: 'green',
    name: 'Lengua',
    sub: 'Slow-braised beef tongue, soft corn tortilla, cilantro & onion',
    price: '$4.00'
  },
  {
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
    tag: 'Tuesday Special', tagStyle: 'gold',
    name: 'Carnitas',
    sub: 'Slow-cooked pulled pork, pickled red onion & habanero salsa',
    price: '$3.50'
  },
]

const TOSTADAS = [
  {
    img: 'https://images.unsplash.com/photo-1629209674261-44fa4e89da9a?w=600&q=80',
    tag: 'Popular', tagStyle: '',
    name: 'Carnitas Tostada',
    sub: 'Crispy tortilla, refried beans, pulled pork, crema & cotija',
    price: '$6.00'
  },
  {
    img: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&q=80',
    tag: 'Hecho a Mano', tagStyle: 'gold',
    name: 'Al Pastor Tostada',
    sub: 'Marinated pork, pineapple salsa & queso fresco on crispy tostada',
    price: '$6.00'
  },
  {
    img: 'https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=600&q=80',
    tag: 'Fresh Catch', tagStyle: 'green',
    name: 'Fish Ensenada',
    sub: 'Battered fish, chipotle mayo, cabbage slaw & pico on tostada',
    price: '$7.00'
  },
]

const REVIEWS = [
  {
    stars: '★★★★★',
    text: 'Everything is so delicious and fresh! Had beef empanadas, Carnitas and Al Pastor tostadas, and fish ensenadas. Absolutely amazing — have enjoyed their Taco Tuesday deals with all varieties of tacos.',
    author: 'Verified Yelp Review',
    date: 'Apr 2026'
  },
  {
    stars: '★★★★★',
    text: 'Best Mexican spot in the area, some of the best Mexican food I\'ve ever had. Very authentic, great portions and prices. Rare to find good food at good prices nowadays. New regular spot for the family.',
    author: 'Verified Yelp Review',
    date: 'Feb 2026'
  },
  {
    stars: '★★★★☆',
    text: 'I have been going to this place for 2 years — the food is genuinely great. Al Pastor and Carnitas are must-orders every time. Taco Tuesday is unbeatable value.',
    author: 'Verified Yelp Review',
    date: 'May 2026'
  },
]

const MARQUEE_ITEMS = ['Taco Tuesday Specials', 'Hecho a Mano', 'Al Pastor · Chorizo · Shrimp', 'Open 7 Days', '122 N Main St Milltown NJ', 'Call (732) 317-4464']

const OAX_ART = [
  'https://images.unsplash.com/photo-1605472952163-e0c72b1c0e2a?w=600&q=80',
  'https://images.unsplash.com/photo-1531904922400-abb3e8c5becd?w=600&q=80',
  'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80',
  'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=600&q=80',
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
    document.querySelectorAll('button,a,.cat-card,.dish-card,.review-card')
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
    gsap.to('.marquee-track', { xPercent: -50, repeat: -1, duration: 20, ease: 'none' })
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
          MILLTOWN<br /><em>TEX MEX</em><br />&amp; GRILL
        </div>
        <div className="loader-bar"><div className="loader-bar-fill" ref={barFillRef} /></div>
      </div>

      {/* Curtain */}
      <div id="curtain" ref={curtainRef} />

      {/* Oaxacan top border */}
      <div className="oax-border" />

      {/* Nav */}
      <nav>
        <a href="#" className="nav-logo">
          Milltown Tex Mex &amp; Grill
          <span>122 N Main St · Milltown, NJ</span>
        </a>
        <ul className="nav-links">
          <li><a href="#menu">Menu</a></li>
          <li><a href="#tacos">Tacos</a></li>
          <li><a href="#tostadas">Tostadas</a></li>
          <li><a href="#reviews">Reviews</a></li>
          <li><a href="#hours">Hours</a></li>
          <li><a href="tel:7323174464" className="nav-cta">(732) 317-4464</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-img" />
        <div className="hero-bg" />
        <div className="hero-pattern" />
        <div className="hero-content">
          <div className="hero-rating">
            <span className="hero-stars">★★★★½</span>
            <span>4.5 / 5 · 53 Reviews on Yelp</span>
          </div>
          <h1 className="hero-title">
            MILLTOWN
            <em>TEX MEX</em>
            &amp; GRILL
          </h1>
          <div className="hero-meta">
            <span className="hero-meta-item"><span className="icon">📍</span> 122 N Main St, Milltown, NJ 08850</span>
            <span className="hero-meta-item"><span className="icon">📞</span> (732) 317-4464</span>
            <span className="hero-meta-item"><span className="icon">🕗</span> Open · Closes 8 PM</span>
          </div>
          <div className="hero-sub">
            <button className="hero-cta">View Menu ↓</button>
            <button className="hero-cta-outline">Get Directions →</button>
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
            <p className="section-label reveal">Lo Mejor de Milltown</p>
            <h2 className="section-title reveal">Authentic<br /><em>Mexican</em> Food.</h2>
          </div>
          <p className="menu-intro-right reveal">
            We have the best authentic Mexican food in town. Every dish is made fresh daily — from our hecho a mano tortillas to our slow-braised meats.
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

      {/* Oaxacan Art Strip */}
      <div className="art-strip">
        {OAX_ART.map((src, i) => (
          <div key={i} className="art-tile" style={{ backgroundImage: `url(${src})` }} />
        ))}
      </div>

      {/* Tacos */}
      <section className="section menu-section" id="tacos">
        <p className="section-label reveal">Nuestros Tacos</p>
        <h2 className="section-title reveal">The Tacos.</h2>
        <div className="dish-grid">
          {TACOS.map((d, i) => (
            <div className="dish-card reveal" key={i}>
              <div className="dish-img" style={{ backgroundImage: `url(${d.img})` }} />
              <div className="dish-body">
                <span className={`dish-tag ${d.tagStyle}`}>{d.tag}</span>
                <p className="dish-name">{d.name}</p>
                <p className="dish-sub">{d.sub}</p>
                <span className="dish-price">{d.price} each</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tostadas */}
      <section className="section menu-section" id="tostadas">
        <p className="section-label reveal">De la Casa</p>
        <h2 className="section-title reveal">Tostadas &amp;<br /><em>Empanadas.</em></h2>
        <div className="dish-grid">
          {TOSTADAS.map((d, i) => (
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

      {/* Reviews */}
      <section className="section reviews-section" id="reviews">
        <p className="section-label reveal">Lo que dicen</p>
        <h2 className="section-title reveal">What People<br /><em>Are Saying.</em></h2>
        <div className="ratings-bar">
          {RATINGS.map(r => (
            <div className="rating-pill reveal" key={r.platform}>
              <div>
                <p className="rating-platform">{r.platform}</p>
                <p className="rating-score">{r.score}<span style={{fontSize:'1rem',opacity:.4}}>/{r.max}</span></p>
                <p className="rating-count">{r.count}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="reviews-grid">
          {REVIEWS.map((r, i) => (
            <div className="review-card reveal" key={i}>
              <p className="review-stars">{r.stars}</p>
              <p className="review-text">"{r.text}"</p>
              <p className="review-author">{r.author}</p>
              <p className="review-date">{r.date}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Hours & Location */}
      <div className="info-strip" id="hours">
        <div className="info-left">
          <p className="info-open">We're open</p>
          <h2 className="info-big">HOURS<br />&amp;<br />VISIT.</h2>
        </div>
        <div className="info-right">
          <div className="hours-list">
            {[
              ['Monday – Thursday', '11:00 AM – 8:00 PM'],
              ['Friday',            '11:00 AM – 9:00 PM'],
              ['Saturday',          '10:00 AM – 9:00 PM'],
              ['Sunday',            '10:00 AM – 8:00 PM'],
            ].map(([day, time]) => (
              <div className="hours-row" key={day}>
                <span className="hours-day">{day}</span>
                <span>{time}</span>
              </div>
            ))}
          </div>
          <div className="location-block">
            <span className="location-label">Address</span>
            <span className="location-value">122 N Main St<br />Milltown, NJ 08850</span>
          </div>
          <div className="location-block">
            <span className="location-label">Phone</span>
            <a href="tel:7323174464" className="location-phone" style={{color:'var(--marigold)',textDecoration:'none'}}>(732) 317-4464</a>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="about-strip" id="about">
        <div className="about-left">
          <div className="about-left-img" />
          <p className="section-label reveal" style={{position:'relative',zIndex:1}}>Nuestra Historia</p>
          <h2 className="about-big reveal">
            REAL<br />FOOD.<br /><em>REAL FLAVOUR.</em>
          </h2>
        </div>
        <div className="about-right">
          <p className="about-body reveal">
            We have the best authentic Mexican food in town. Every tortilla is pressed by hand, every salsa made fresh daily. From the al pastor on the trompo to the slow-braised lengua — this is the real thing, right here in Milltown, NJ.
          </p>
          <div className="stat-row">
            {[['4.5★','Yelp Rating'],['500+','DoorDash Reviews'],['#1','Mexican in Milltown']].map(([n,l]) => (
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
            Milltown<br /><span>Tex Mex &amp; Grill</span>
          </div>
          <nav className="footer-nav">
            <div className="footer-col">
              <h4>Menu</h4>
              <ul>
                <li>Tacos</li>
                <li>Tostadas</li>
                <li>Empanadas</li>
                <li>Bebidas</li>
                <li>Postres</li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Visit</h4>
              <ul>
                <li>122 N Main St</li>
                <li>Milltown, NJ 08850</li>
                <li>(732) 317-4464</li>
                <li>Open Daily</li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Order</h4>
              <ul>
                <li>DoorDash</li>
                <li>Taco Tuesday</li>
                <li>Catering</li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Milltown Tex Mex &amp; Grill · 122 N Main St, Milltown NJ 08850</span>
          <span>Made with ❤️ in New Jersey</span>
        </div>
      </footer>

      {/* Bottom Oaxacan border */}
      <div className="oax-border" />
    </>
  )
}
