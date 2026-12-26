import { useState } from 'react';
import {
  FileText,
  Gamepad2,
  Github,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { ProfileData, ZoneId } from '../data/portfolioData';

interface HudHeaderProps {
  profile: ProfileData;
  atsMode: boolean;
  soundEnabled: boolean;
  xp: number;
  maxXp: number;
  activeZone: ZoneId;
  onToggleAtsMode: () => void;
  onToggleSound: () => void;
  onNavigateZone: (zoneId: ZoneId) => void;
}

export function HudHeader({
  profile,
  atsMode,
  soundEnabled,
  xp,
  maxXp,
  activeZone,
  onToggleAtsMode,
  onToggleSound,
  onNavigateZone,
}: HudHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const xpPct = Math.min(100, Math.round((xp / Math.max(1, maxXp)) * 100));
  const linkedin = profile.links.find((l) => l.id === 'linkedin');
  const github = profile.links.find((l) => l.id === 'github');

  const handleNavClick = (zoneId: ZoneId) => {
    setMenuOpen(false);
    onNavigateZone(zoneId);
  };

  return (
    <header className="hud-header" role="banner">
      <div className="hud-inner">
        <a
          href="#spawn"
          className="hud-brand"
          onClick={(e) => {
            if (!atsMode) {
              e.preventDefault();
              handleNavClick('spawn');
            }
          }}
          aria-label={`${profile.name} — Home`}
        >
          <span className="hud-emblem" aria-hidden="true">
            AD
          </span>
          <span className="hud-identity">
            <span className="hud-name">{profile.name}</span>
            <span className="hud-meta">
              <span className="accent-mint">{profile.roleClass}</span> · {profile.location}
            </span>
          </span>
        </a>

        {!atsMode && (
          <>
            <nav className="hud-nav" aria-label="Primary zones">
              {profile.zones.map((zone) => {
                const shortLabel =
                  zone.id === 'spawn'
                    ? 'Spawn'
                    : zone.id === 'skills'
                    ? 'Skills'
                    : zone.id === 'quests'
                    ? 'Quests'
                    : zone.id === 'campaign'
                    ? 'Campaign'
                    : 'Contact';
                return (
                  <a
                    key={zone.id}
                    href={`#${zone.id}`}
                    className={`hud-nav-link ${activeZone === zone.id ? 'active' : ''}`}
                    title={zone.rpgLabel}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(zone.id);
                    }}
                  >
                    {shortLabel}
                  </a>
                );
              })}
            </nav>

            <div className="hud-xp" aria-label={`Exploration progress: ${xp} of ${maxXp} XP`}>
              <div className="hud-xp-text">
                <div className="hud-xp-row">
                  <span>LVL 15</span>
                  <strong>
                    {xp}/{maxXp} XP
                  </strong>
                </div>
                <div className="xp-track" role="progressbar" aria-valuenow={xpPct} aria-valuemin={0} aria-valuemax={100}>
                  <div className="xp-fill" style={{ width: `${xpPct}%` }} />
                </div>
              </div>
            </div>
          </>
        )}

        <div className="hud-actions">
          <a
            href={profile.phoneHref}
            className="icon-btn hud-social-desktop"
            title={`Call ${profile.phone}`}
            aria-label={`Call ${profile.phone}`}
          >
            <Phone size={15} aria-hidden="true" />
          </a>
          <a
            href={profile.emailHref}
            className="icon-btn hud-social-desktop"
            title={`Email ${profile.email}`}
            aria-label={`Email ${profile.email}`}
          >
            <Mail size={15} aria-hidden="true" />
          </a>
          {linkedin && (
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn hud-social-desktop"
              title="LinkedIn Profile"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={15} aria-hidden="true" />
            </a>
          )}
          {github && (
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn hud-social-desktop"
              title="GitHub Profile"
              aria-label="GitHub Profile"
            >
              <Github size={15} aria-hidden="true" />
            </a>
          )}

          {!atsMode && (
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Mute retro sound effects' : 'Enable retro sound effects'}
              title={soundEnabled ? 'Sound: ON (click to mute)' : 'Sound: OFF (muted by default)'}
            >
              {soundEnabled ? (
                <Volume2 size={15} aria-hidden="true" />
              ) : (
                <VolumeX size={15} aria-hidden="true" />
              )}
            </button>
          )}

          <button
            type="button"
            className="mode-toggle"
            onClick={onToggleAtsMode}
            aria-pressed={atsMode}
            title="Shortcut: Press R to switch modes"
          >
            {atsMode ? (
              <>
                <Gamepad2 size={14} aria-hidden="true" />
                <span className="mode-label-full">RPG Mode</span>
              </>
            ) : (
              <>
                <FileText size={14} aria-hidden="true" />
                <span className="mode-label-full">Recruiter / ATS</span>
              </>
            )}
          </button>

          {!atsMode && (
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            </button>
          )}
        </div>
      </div>

      {!atsMode && menuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile zone navigation">
          {profile.zones.map((zone) => (
            <a
              key={zone.id}
              href={`#${zone.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(zone.id);
              }}
            >
              [{zone.key}] {zone.rpgLabel}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
