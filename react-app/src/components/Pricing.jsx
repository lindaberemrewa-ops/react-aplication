export default function Pricing() {
  const pricingPlans = [
    {
      name: 'Starter',
      price: '$29',
      period: '/month',
      description: 'Perfect for getting started',
      features: [
        '✓ Up to 10 projects',
        '✓ Basic support',
        '✓ 5GB storage',
        '✗ Advanced analytics',
        '✗ Team collaboration'
      ],
      featured: false,
      buttonText: 'Choose Plan'
    },
    {
      name: 'Professional',
      price: '$79',
      period: '/month',
      description: 'Most popular choice',
      features: [
        '✓ Unlimited projects',
        '✓ Priority support',
        '✓ 500GB storage',
        '✓ Advanced analytics',
        '✓ Team collaboration'
      ],
      featured: true,
      buttonText: 'Choose Plan'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'For large organizations',
      features: [
        '✓ Everything in Pro',
        '✓ Dedicated support',
        '✓ Unlimited storage',
        '✓ Custom integration',
        '✓ SLA guarantee'
      ],
      featured: false,
      buttonText: 'Contact Sales'
    }
  ];

  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <h2 className="section-title">Simple, Transparent Pricing</h2>
        <p className="section-subtitle">Choose the perfect plan for your needs</p>
        <div className="pricing-grid">
          {pricingPlans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.featured ? 'featured' : ''}`}>
              <h3>{plan.name}</h3>
              <div className="price">
                {plan.price}
                <span className="price-period">{plan.period}</span>
              </div>
              <p style={{ marginBottom: '1.5rem' }}>{plan.description}</p>
              <ul className="pricing-features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              <button className="cta-button">{plan.buttonText}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
