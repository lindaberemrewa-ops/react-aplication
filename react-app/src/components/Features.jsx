export default function Features() {
  const features = [
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Optimized performance ensures your work never slows down. Experience blazing-fast speeds.'
    },
    {
      icon: '🔒',
      title: 'Secure & Safe',
      description: 'Bank-level security keeps your data protected. We take privacy seriously.'
    },
    {
      icon: '🎨',
      title: 'Beautiful Design',
      description: 'Stunning user interface crafted for your enjoyment and productivity.'
    },
    {
      icon: '📱',
      title: 'Mobile Responsive',
      description: 'Works seamlessly across all devices - desktop, tablet, and mobile.'
    },
    {
      icon: '🚀',
      title: 'Easy Integration',
      description: 'Integrate with your favorite tools in just a few clicks.'
    },
    {
      icon: '👥',
      title: 'Great Support',
      description: '24/7 customer support team ready to help you succeed.'
    }
  ];

  return (
    <section className="features" id="features">
      <div className="container">
        <h2 className="section-title">Why Choose Us?</h2>
        <p className="section-subtitle">Powerful features to supercharge your workflow</p>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
