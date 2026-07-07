import { ShieldCheck, Lock, MessagesSquare, BadgeCheck, Building2 } from 'lucide-react';
import './TrustStrip.css';

const ITEMS = [
  { icon: ShieldCheck, label: 'Trained Officers' },
  { icon: Lock, label: 'Secure Intake' },
  { icon: MessagesSquare, label: 'Clear Coordination' },
  { icon: BadgeCheck, label: 'Compliance-Focused' },
  { icon: Building2, label: 'Built for Real-World Protection' },
];

export default function TrustStrip() {
  return (
    <div className="oa-trust">
      <div className="oa-container oa-trust__inner">
        {ITEMS.map(({ icon: Icon, label }) => (
          <div className="oa-trust__item" key={label}>
            <Icon size={18} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
