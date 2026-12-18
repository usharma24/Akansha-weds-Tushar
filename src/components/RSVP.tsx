import { content as c } from '../content';
import { Reveal } from './Reveal';

export default function RSVP() {
  return (
    <section id="rsvp" className="page-section rsvp-section">
      <Reveal className="rsvp-card">
        <header className="text-center">
          <h2 className="section-title">RSVP</h2>
          <p className="rsvp-copy">Kindly confirm your attendance by calling either family.</p>
        </header>
        <div className="rsvp-contacts" aria-label="RSVP contacts">
          {c.contacts.map(contact => (
            <div className="rsvp-contact" key={contact.tel}>
              <span className="rsvp-contact-label">{contact.label}</span>
              <a className="btn btn-secondary" href={`tel:${contact.tel}`}>{contact.tel}</a>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
