import {
  ArrowDownRight,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  Printer,
} from 'lucide-react';
import type { ProfileData, ZoneId } from '../data/portfolioData';

interface SpawnHeroProps {
  profile: ProfileData;
  onNavigateZone: (zoneId: ZoneId) => void;
  onCopy: (value: string, label: string) => void;
  onPrintResume: () => void;
}

export function SpawnHero({
  profile,
  onNavigateZone,
  onCopy,
  onPrintResume,
}: SpawnHeroProps) {
  return (
    <section id="spawn" className="spawn-section" aria-labelledby="spawn-heading">
      <img
        src={profile.heroGraphicUrl}
        alt=""
        aria-hidden="true"
        className="spawn-bg-graphic"
        loading="eager"
        decoding="async"
      />

      <div className="container">
        <div className="spawn-grid">
          <div>
            <div className="spawn-kicker">
              <span>Z-01 // Spawn Point</span>
              <span className="spawn-location-chip">
                <MapPin size={12} aria-hidden="true" />
                {profile.location} · Remote Global
              </span>
            </div>

            <h1 id="spawn-heading" className="spawn-title">
              {profile.name}
            </h1>
            <p className="spawn-role-line">
              {profile.roleClass} · Python · Distributed Systems · DevOps · AI-First
            </p>
            <p className="spawn-summary">{profile.summary}</p>

            <div className="spawn-targets" aria-label="Target roles">
              {profile.openToRoles.map((role) => (
                <span key={role} className="target-tag">
                  {role}
                </span>
              ))}
            </div>

            <div className="spawn-cta-row">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigateZone('quests')}
              >
                Explore Quest Log
                <ArrowDownRight size={15} aria-hidden="true" />
              </button>
              <a
                href={profile.resumePdfUrl}
                download="Alexander_Dsouza_Resume.pdf"
                className="btn btn-mint"
              >
                <Download size={15} aria-hidden="true" />
                Resume PDF
              </a>
              <button type="button" className="btn" onClick={onPrintResume}>
                <Printer size={15} aria-hidden="true" />
                ATS Print View
              </button>
            </div>

            <div className="spawn-contact-inline">
              <a href={profile.emailHref}>
                <Mail size={14} aria-hidden="true" />
                {profile.email}
              </a>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => onCopy(profile.email, 'Email')}
                aria-label="Copy email address"
              >
                <Copy size={12} aria-hidden="true" />
                Copy Email
              </button>
              <a href={profile.phoneHref}>
                <Phone size={14} aria-hidden="true" />
                {profile.phone}
              </a>
            </div>
          </div>

          <aside className="portrait-card bracket-frame" aria-label="Engineer profile portrait">
            <div className="portrait-img-wrap">
              <img
                src={profile.avatarUrl}
                alt={profile.avatarAlt}
                className="portrait-img"
                width={853}
                height={1280}
                loading="eager"
              />
            </div>
            <div className="portrait-footer">
              <span className="mono">@{profile.handle}</span>
              <span className="status-online">
                <span className="status-dot" aria-hidden="true" />
                Open to Work
              </span>
            </div>
          </aside>
        </div>

        <div className="stats-strip" aria-label="Key career metrics">
          {profile.quickStats.map((stat) => (
            <div key={stat.id} className="stat-card">
              <span className="stat-label">{stat.label}</span>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-detail">{stat.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
