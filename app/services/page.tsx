export default function ServicesPage() {
  const services = [
    {
      title: 'AI Strategy Consulting',
      description: 'Strategic planning and implementation of AI solutions for your business needs.',
      details: 'I work with you to develop a comprehensive AI strategy that aligns with your business goals, identifies opportunities for AI implementation, and creates a roadmap for successful execution.',
      icon: '🤖',
    },
    {
      title: 'Custom AI Development',
      description: 'Tailored AI applications and systems built specifically for your requirements.',
      details: 'From concept to deployment, I develop custom AI solutions that address your specific challenges and integrate seamlessly with your existing systems and workflows.',
      icon: '⚙️',
    },
    {
      title: 'AI Integration',
      description: 'Seamless integration of AI technologies into your existing infrastructure.',
      details: 'I help you integrate AI capabilities into your current systems, ensuring smooth operation and maximizing the value of your existing technology investments.',
      icon: '🔗',
    },
    {
      title: 'AI Training & Support',
      description: 'Comprehensive training and ongoing support for your AI initiatives.',
      details: 'I provide training for your team on AI technologies and offer ongoing support to ensure your AI solutions continue to deliver value and evolve with your needs.',
      icon: '📚',
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive AI solutions tailored to your business needs
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition-all duration-300">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
              <p className="text-muted-foreground mb-4">{service.description}</p>
              <p className="text-foreground">{service.details}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
