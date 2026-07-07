import { useState } from 'react';
import { UserRound, ShieldCheck, ClipboardList, Check } from 'lucide-react';
import Reveal from '../Reveal/Reveal';
import './PlatformRoles.css';

const ROLES = [
  {
    key: 'clients',
    label: 'Clients',
    icon: UserRound,
    copy: 'Request protection services, share key details, and stay confident that your needs are routed clearly.',
    features: ['Submit a service request', 'Share requirements securely', 'Stay informed on next steps'],
  },
  {
    key: 'officers',
    label: 'Officers',
    icon: ShieldCheck,
    copy: 'Access assignments, manage availability, and stay organized through a simple app-based experience.',
    features: ['View assignment details', 'Manage availability', 'Check in and check out on site'],
  },
  {
    key: 'coordinators',
    label: 'Coordinators',
    icon: ClipboardList,
    copy: 'Review requests, coordinate resources, manage assignments, and reduce operational friction.',
    features: ['Review incoming requests', 'Coordinate qualified resources', 'Track coverage in one place'],
  },
] as const;

export default function PlatformRoles() {
  const [active, setActive] = useState<(typeof ROLES)[number]['key']>('clients');
  const activeRole = ROLES.find((r) => r.key === active)!;

  return (
    <section id="platform" className="oa-section oa-roles">
      <div className="oa-container">
        <Reveal className="oa-section-head oa-section-head--center">
          <span className="oa-eyebrow">One Platform</span>
          <h2 className="oa-title">A Unified Platform for Every Role</h2>
        </Reveal>

        <div className="oa-roles__layout">
          <Reveal className="oa-roles__diagram">
            <div className="oa-roles__hub">
              <ShieldCheck size={26} />
            </div>
            <svg className="oa-roles__lines" viewBox="0 0 320 320" aria-hidden="true">
              <line x1="160" y1="160" x2="160" y2="42" />
              <line x1="160" y1="160" x2="270" y2="222" />
              <line x1="160" y1="160" x2="50" y2="222" />
            </svg>
            {ROLES.map((role, i) => {
              const positions = ['oa-roles__node--top', 'oa-roles__node--right', 'oa-roles__node--left'];
              const Icon = role.icon;
              return (
                <button
                  type="button"
                  key={role.key}
                  className={`oa-roles__node ${positions[i]}${active === role.key ? ' is-active' : ''}`}
                  onClick={() => setActive(role.key)}
                >
                  <Icon size={18} />
                  <span>{role.label}</span>
                </button>
              );
            })}
          </Reveal>

          <Reveal delay={80} className="oa-roles__panel">
            <div className="oa-roles__tabs" role="tablist" aria-label="Platform roles">
              {ROLES.map((role) => (
                <button
                  key={role.key}
                  role="tab"
                  aria-selected={active === role.key}
                  className={`oa-roles__tab${active === role.key ? ' is-active' : ''}`}
                  onClick={() => setActive(role.key)}
                >
                  {role.label}
                </button>
              ))}
            </div>

            <div className="oa-roles__content">
              <p className="oa-roles__copy">{activeRole.copy}</p>
              <ul className="oa-roles__features">
                {activeRole.features.map((f) => (
                  <li key={f}>
                    <Check size={16} /> {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
