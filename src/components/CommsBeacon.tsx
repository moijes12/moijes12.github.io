import {
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Printer,
} from 'lucide-react';
import type { ProfileData } from '../data/portfolioData';

interface CommsBeaconProps {
  profile: ProfileData;
  onCopy: (value: string, label: string) => void;
  onPrintResume: () => void;
}

export function CommsBeacon({
  profile,
  onCopy,
  onPrintResume,
}: CommsBeaconProps) {
  return (
    <section id="comms" className="zone" aria-labelledby="comms-heading">
      <div className="container">
        <div className="zone-header">
          <div>
            <p className="zone-kicker">Z-05 // Direct Channels</p>
            <h2 id="comms-heading" className="zone-title">
              Comms Beacon
            </h2>
            <p className="zone-subtitle">
              Hiring for Senior, Staff, Principal, Technical Lead, Full-Stack (Python + React/TS),
              Platform, or Data Engineering? Reach out directly below.
            </p>
          </div>
        </div>

        <div className="comms-grid">
          <div className="comms-panel bracket-frame">
            <h3 className="mono" style={{ margin: 0, fontSize: '0.78rem', color: 'var(--amber)' }}>
              // DIRECT CONTACT (PUBLIC)
            </h3>

            <div className="comms-row">
              <div className="comms-row-info">
                <span className="comms-row-label">
                  <Mail size={11} aria-hidden="true" style={{ verticalAlign: '-1px', marginRight: '0.3rem' }} />
                  Email
                </span>
                <a href={profile.emailHref} className="comms-row-value">
                  {profile.email}
                </a>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-mint"
                onClick={() => onCopy(profile.email, 'Email')}
              >
                <Copy size={13} aria-hidden="true" />
                Copy
              </button>
            </div>

            <div className="comms-row">
              <div className="comms-row-info">
                <span className="comms-row-label">
                  <Phone size={11} aria-hidden="true" style={{ verticalAlign: '-1px', marginRight: '0.3rem' }} />
                  Phone
                </span>
                <a href={profile.phoneHref} className="comms-row-value">
                  {profile.phone}
                </a>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-mint"
                onClick={() => onCopy(profile.phone, 'Phone number')}
              >
                <Copy size={13} aria-hidden="true" />
                Copy
              </button>
            </div>

            <div className="comms-row">
              <div className="comms-row-info">
                <span className="comms-row-label">
                  <MapPin size={11} aria-hidden="true" style={{ verticalAlign: '-1px', marginRight: '0.3rem' }} />
                  Base &amp; Availability
                </span>
                <span className="comms-row-value">{profile.location}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {profile.targetMarkets}
                </span>
              </div>
            </div>
          </div>

          <div className="comms-panel">
            <h3 className="mono" style={{ margin: 0, fontSize: '0.78rem', color: 'var(--amber)' }}>
              // NETWORK &amp; DOSSIER
            </h3>

            <div className="social-grid">
              {profile.links.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-tile"
                >
                  <span className="social-tile-name">
                    {link.label}{' '}
                    <ExternalLink size={12} aria-hidden="true" style={{ verticalAlign: '-1px' }} />
                  </span>
                  <span className="social-tile-handle">{link.handle}</span>
                </a>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '0.25rem' }}>
              <a
                href={profile.resumePdfUrl}
                download="Alexander_Dsouza_Resume.pdf"
                className="btn btn-primary"
              >
                <Download size={15} aria-hidden="true" />
                Download Resume PDF
              </a>
              <button type="button" className="btn" onClick={onPrintResume}>
                <Printer size={15} aria-hidden="true" />
                Open ATS / Print View
              </button>
            </div>

            <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Keyboard shortcuts: <kbd className="kbd">1</kbd>–<kbd className="kbd">5</kbd> jump
              zones · <kbd className="kbd">R</kbd> toggle Recruiter/ATS Mode ·{' '}
              <kbd className="kbd">↑</kbd>/<kbd className="kbd">↓</kbd> or{' '}
              <kbd className="kbd">W</kbd>/<kbd className="kbd">S</kbd> step zones ·{' '}
              <kbd className="kbd">Esc</kbd> close dossier.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
