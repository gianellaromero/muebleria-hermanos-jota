import ContactForm from './ContactForm';

// Sección "Contacto": título, texto de presentación y formulario
export default function ContactSection() {
  return (
    <section id="contacto" className="seccion-contacto">
      <header className="encabezado-contacto">
        <p className="etiqueta">Estamos para ayudarte</p>
        <h2>Contacto</h2>
        <p className="intro-contacto">
          ¿Buscás un mueble a medida, tenés dudas sobre un producto o querés saber
          el estado de tu pedido? Escribinos y te respondemos dentro de las 48 horas
          hábiles.
        </p>
      </header>

      <ul className="datos-contacto">
        <li>
          <span className="dato-titulo">Showroom</span>
          Av. Corrientes 1234, Buenos Aires
        </li>
        <li>
          <span className="dato-titulo">Email</span>
          <a href="mailto:contacto@hermanosjota.com.ar">contacto@hermanosjota.com.ar</a>
        </li>
        <li>
          <span className="dato-titulo">Teléfono</span>
          <a href="tel:+541112345678">(011) 1234-5678</a>
        </li>
      </ul>

      <ContactForm />
    </section>
  );
}
