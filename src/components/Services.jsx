import { services } from '../data/services';

export default function Services() {
  return (
    <section id="services">
      <div className="eyebrow">02 / SERVICES</div>
      <h2>What I <em>do.</em></h2>
      {services.map((service, index) => (
        <div className="service" key={service.name}>
          <small>0{index + 1}</small>
          <h3>{service.name}</h3>
          <p>{service.description}</p>
        </div>
      ))}
    </section>
  );
}
