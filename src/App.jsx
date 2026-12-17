import { useEffect, useRef } from 'react';
import packaging from './assets/store-packaging.jpg';

const storeUrl = 'https://ms5pi2-y0.myshopify.com/';
const whatsappUrl = 'https://wa.me/923495024778';

const specialties = [
  { title: 'E-commerce', icon: 'bag', description: 'Managing and growing my Shopify store so customers can find what they need and shop with ease.' },
  { title: 'Branding', icon: 'spark', description: 'Building a clear, memorable identity for my online brand.' },
  { title: 'Customer care', icon: 'chat', description: 'Helping shoppers with prompt answers and friendly support.' },
];

const contacts = [
  { title: 'Email', detail: 'm.abrar4491@gmail.com', href: 'mailto:m.abrar4491@gmail.com' },
  { title: 'WhatsApp', detail: '+92 349 5024778', href: whatsappUrl },
  { title: 'LinkedIn', detail: 'Muhammad Abrar Fida', href: 'https://www.linkedin.com/in/muhammad-abrar-fida-9abb5726b' },
  { title: 'Instagram', detail: '@muhammadabrar.07', href: 'https://www.instagram.com/muhammadabrar.07' },
];

const icons = {
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  external: 'M6 18 18 6M8 6h10v10',
  down: 'M12 5v14m-6-6 6 6 6-6',
  up: 'M12 19V5m-6 6 6-6 6 6',
  bag: 'M5 8h14l1 13H4L5 8Zm4 2V6a3 3 0 0 1 6 0v4',
  spark: 'M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z',
  chat: 'M20 11.5a7.9 7.9 0 0 1-8 7.8 8 8 0 0 1-3.1-.6L4 20l1.3-4.3A7.6 7.6 0 0 1 4 11.5a8 8 0 0 1 16 0Z',
};

function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

function ExternalLink({ href, className, children }) {
  const opensNewTab = href.startsWith('https:');
  return (
    <a href={href} className={className} target={opensNewTab ? '_blank' : undefined} rel={opensNewTab ? 'noopener' : undefined}>
      {children}
    </a>
  );
}

function Reveal({ as: Component = 'div', children, ...props }) {
  const element = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('entered');
      observer.disconnect();
    }, { threshold: 0.12 });

    observer.observe(element.current);
    return () => observer.disconnect();
  }, []);

  return <Component {...props} ref={element}>{children}</Component>;
}

function Header() {
  return (
    <header className="site-header" id="top">
      <nav className="shell nav" aria-label="Main navigation">
        <a className="wordmark" href="#top" aria-label="Muhammad Abrar home">MA<span>.</span></a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#store">Store</a>
          <a className="nav-contact" href="#contact">Contact <Icon name="external" /></a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="eyebrow">Store owner &amp; entrepreneur</p>
        <h1 id="hero-title">Muhammad <em>Abrar.</em></h1>
        <p className="hero-description">I’m building my own online brand and Shopify store, with a focus on quality products and a smooth shopping experience.</p>
        <div className="hero-actions">
          <ExternalLink className="button button-dark" href={storeUrl}>Visit my store <Icon name="external" /></ExternalLink>
          <ExternalLink className="text-link" href={whatsappUrl}>WhatsApp me <Icon name="external" /></ExternalLink>
        </div>
        <a className="hero-scroll" href="#about" aria-label="Scroll to About"><Icon name="down" /></a>
      </div>
      <figure className="hero-visual">
        <div className="image-frame">
          <img src={packaging} width="1122" height="1402" fetchPriority="high" alt="A kraft parcel tied with olive ribbon in warm sunlight" />
        </div>
        <figcaption>
          <a href="#store"><span>Featured work</span> My Shopify store <Icon name="arrow" /></a>
        </figcaption>
      </figure>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="shell">
        <Reveal className="about-intro">
          <div>
            <p className="eyebrow">About me</p>
            <h2 id="about-title">Behind the store.</h2>
          </div>
          <p>I’m Muhammad Abrar, an online store owner and creator. I enjoy shaping how my brand looks, making it easier for people to shop, and helping customers when they have questions.</p>
        </Reveal>
        <div className="specialties">
          {specialties.map(({ title, icon, description }) => (
            <Reveal as="article" className="specialty" key={title}>
              <span className="specialty-icon"><Icon name={icon} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Store() {
  return (
    <section className="store" id="store" aria-labelledby="store-title">
      <Reveal className="shell store-panel">
        <div>
          <p className="eyebrow">Featured project</p>
          <h2 id="store-title">My Shopify store.</h2>
          <p className="store-description">I’m getting my store ready for launch. You can sign up for updates on the storefront.</p>
          <ExternalLink className="button button-light" href={storeUrl}>Open storefront <Icon name="external" /></ExternalLink>
        </div>
        <div className="store-art" aria-hidden="true"><Icon name="bag" /></div>
      </Reveal>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact shell" id="contact" aria-labelledby="contact-title">
      <Reveal className="contact-intro">
        <p className="eyebrow">Get in touch</p>
        <h2 id="contact-title">Let’s talk.</h2>
        <p>Have a question about the store or an idea to share? Send me a message.</p>
      </Reveal>
      <Reveal className="contact-links">
        {contacts.map(({ title, detail, href }) => (
          <ExternalLink className="contact-link" href={href} key={title}>
            <strong>{title}</strong><span>{detail}</span><Icon name="external" />
          </ExternalLink>
        ))}
      </Reveal>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Store />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <p>© 2026 Muhammad Abrar</p>
          <a href="#top">Back to top <Icon name="up" /></a>
        </div>
      </footer>
    </>
  );
}
