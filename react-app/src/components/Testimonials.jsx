export default function Testimonials() {
  const testimonials = [
    {
      stars: '★★★★★',
      text: '"This app completely transformed how I work. It\'s intuitive, powerful, and the support team is absolutely wonderful!"',
      author: '— Sarah Johnson, Designer'
    },
    {
      stars: '★★★★★',
      text: '"Best investment we made for our team. The ROI has been incredible. Highly recommended for any growing business."',
      author: '— Mike Chen, CEO'
    },
    {
      stars: '★★★★★',
      text: '"The user experience is outstanding. My entire workflow has become 10x more efficient. Cannot imagine going back."',
      author: '— Emma Rodriguez, Developer'
    }
  ];

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <h2 className="section-title">What Viewers Say</h2>
        <p className="section-subtitle">Real feedback from real customers</p>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="stars">{testimonial.stars}</div>
              <p className="testimonial-text">{testimonial.text}</p>
              <p className="testimonial-author">{testimonial.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
