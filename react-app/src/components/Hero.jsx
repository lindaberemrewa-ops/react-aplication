export default function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
     <h1>Welcome to Bootlink Filmings</h1>
<p>
  Capture powerful moments and tell compelling stories with our professional film and media production services.
</p>
<button
  className="cta-button"
  onClick={() => scrollToSection('services')}
>
  Start Your Project
</button>

    </section>
  );
}
