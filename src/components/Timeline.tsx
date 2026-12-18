import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { content as c } from '../content';
import { events, Ev } from '../events';

const f = (s: string) => s.replace(/[-:]/g, '') + '00';

const ics = (e: Ev) => {
  const b = new Blob([`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nUID:${e.id}@st\r\nDTSTAMP:20260101T000000Z\r\nDTSTART:${f(e.start)}\r\nDTEND:${f(e.end)}\r\nSUMMARY:${e.name} · ${c.bride} & ${c.groom}\r\nLOCATION:${c.venues.find(v => v.id === e.venueId)?.name}\r\nEND:VEVENT\r\nEND:VCALENDAR`], { type: 'text/calendar' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(b);
  a.download = `${e.id}.ics`;
  a.click();
};

export default function Timeline() {
  const reducedMotion = useReducedMotion();
  const [openEvent, setOpenEvent] = useState<string | null>(null);

  return (
    <section id="events" className="page-section">
      <div className="section-inner">
        <header className="text-center">
          <p className="eyebrow">Wedding Celebrations</p>
          <h2 className="section-title">Wedding Festivities</h2>
          <p className="section-intro">Tap any celebration for timings, dress code, directions and a calendar reminder.</p>
        </header>

        <ol className="event-list">
          {events.map(e => {
            const venue = c.venues.find(item => item.id === e.venueId)!;
            const isOpen = openEvent === e.id;
            const dateLabel = `${e.date}${e.when ? ` · ${e.when}` : ''}`;

            return (
              <motion.li
                key={e.id}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: .5, ease: 'easeOut' }}
                className={`event-item ${e.grand ? 'is-grand' : ''}`}
              >
                <div className="event-image-wrap">
                  <img className="event-image" src={e.image} alt={e.imageAlt} loading="lazy" decoding="async" />
                  <span className="event-date-badge">{dateLabel}</span>
                </div>

                <div className="event-card-content">
                  <div className="event-card-heading">
                    <h3 className="event-name">{e.name}</h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`d-${e.id}`}
                      aria-label={`${isOpen ? 'Hide' : 'Show'} ${e.name} details`}
                      onClick={() => setOpenEvent(isOpen ? null : e.id)}
                      className="event-toggle"
                    >
                      <svg aria-hidden="true" className={`event-arrow ${isOpen ? 'is-open' : ''}`} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                  </div>
                  <p className="event-description">{e.desc}</p>

                  <dl className="event-meta">
                    <div>
                      <dt>Time</dt>
                      <dd>{e.time}</dd>
                    </div>
                    <div>
                      <dt>Venue</dt>
                      <dd>{venue.name}, {venue.city}</dd>
                    </div>
                  </dl>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`d-${e.id}`}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: .25 }}
                        className="event-details"
                      >
                        <p><b>Dress code:</b> {e.dress}</p>
                        <div className="event-actions">
                          <a className="btn btn-secondary" href={venue.mapsUrl} target="_blank" rel="noreferrer">Directions</a>
                          <button className="btn" onClick={() => ics(e)}>Add to calendar</button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
