import { ShieldCheck, Lock, MapPin, CheckCircle2, Clock3, Radio } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="oa-hero">
      <div className="oa-hero__backdrop" aria-hidden="true" />
      <div className="oa-container oa-hero__inner">
        <div className="oa-hero__copy">
          <span className="oa-eyebrow oa-eyebrow--light">
            <ShieldCheck size={14} strokeWidth={2.5} />
            Professional Protection Platform
          </span>

          <h1 className="oa-hero__title">
            Professional Protection. <br className="oa-hero__break" />
            Simplified Coordination. <br className="oa-hero__break" />
            Built on Trust.
          </h1>

          <p className="oa-hero__subtitle">
            Officers Assist helps clients, coordinators, and law enforcement professionals manage
            off-duty security services with clarity, confidence, and secure digital workflows.
          </p>

          <p className="oa-hero__micro">
            From guard services to dignitary protection and platform-based coordination, we make
            it easier to request, organize, and manage trusted officer support.
          </p>

          <div className="oa-hero__ctas">
            <a href="#contact" className="oa-btn oa-btn--gold">
              Request Information
            </a>
            <a href="#services" className="oa-btn oa-btn--on-dark">
              Explore Services
            </a>
          </div>
        </div>

        <div className="oa-hero__visual" aria-hidden="true">
          <div className="oa-hero__glow" />

          <div className="oa-hero__card oa-hero__card--dashboard">
            <div className="oa-hero__card-head">
              <span className="oa-hero__live">
                <span className="oa-hero__live-dot" /> Live Coordination
              </span>
              <Radio size={15} />
            </div>

            <ul className="oa-hero__rows">
              <li>
                <span className="oa-hero__row-label">
                  <MapPin size={14} /> Downtown Venue — Event Security
                </span>
                <span className="oa-hero__badge oa-hero__badge--confirmed">Confirmed</span>
              </li>
              <li>
                <span className="oa-hero__row-label">
                  <MapPin size={14} /> Corporate Campus — Executive Escort
                </span>
                <span className="oa-hero__badge oa-hero__badge--enroute">En Route</span>
              </li>
              <li>
                <span className="oa-hero__row-label">
                  <MapPin size={14} /> Retail Property — Business Patrol
                </span>
                <span className="oa-hero__badge oa-hero__badge--scheduled">Scheduled</span>
              </li>
            </ul>

            <div className="oa-hero__card-foot">
              <span>
                <CheckCircle2 size={14} /> Compliance-Verified Roster
              </span>
            </div>
          </div>

          <div className="oa-hero__card oa-hero__card--phone">
            <div className="oa-hero__phone-notch" />
            <p className="oa-hero__phone-eyebrow">Today&rsquo;s Shift</p>
            <p className="oa-hero__phone-loc">
              <MapPin size={13} /> Downtown Financial District
            </p>
            <p className="oa-hero__phone-time">
              <Clock3 size={13} /> 6:00 PM – 12:00 AM
            </p>
            <button type="button" className="oa-hero__phone-btn">
              Check In
            </button>
          </div>

          <div className="oa-hero__chip oa-hero__chip--top">
            <ShieldCheck size={15} /> Certified Officers
          </div>
          <div className="oa-hero__chip oa-hero__chip--bottom">
            <Lock size={15} /> Secure Intake
          </div>
        </div>
      </div>
    </section>
  );
}
