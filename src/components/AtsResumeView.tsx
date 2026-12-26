import { Download, Gamepad2, Printer } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';

interface AtsResumeViewProps {
  data: PortfolioData;
  onExitAts: () => void;
}

export function AtsResumeView({ data, onExitAts }: AtsResumeViewProps) {
  const { profile, skillCategories, campaign, quests, achievements } = data;

  return (
    <main id="main-content" className="ats-shell">
      <div className="ats-toolbar no-print">
        <span className="mono" style={{ fontSize: '0.76rem', color: '#334155' }}>
          <strong>Recruiter / ATS Mode</strong> — Flat, zero-motion executive summary
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          <button
            type="button"
            className="btn btn-sm"
            style={{ background: '#ffffff', color: '#0f172a', borderColor: '#64748b' }}
            onClick={() => window.print()}
          >
            <Printer size={14} aria-hidden="true" />
            Print / Save PDF
          </button>
          <a
            href={profile.resumePdfUrl}
            download="Alexander_Dsouza_Resume.pdf"
            className="btn btn-sm"
            style={{ background: '#1e40af', color: '#ffffff', borderColor: '#1e40af' }}
          >
            <Download size={14} aria-hidden="true" />
            Download PDF
          </a>
          <button
            type="button"
            className="btn btn-sm"
            style={{ background: '#0f172a', color: '#ffffff', borderColor: '#0f172a' }}
            onClick={onExitAts}
          >
            <Gamepad2 size={14} aria-hidden="true" />
            Interactive Mode
          </button>
        </div>
      </div>

      <header className="ats-header">
        <h1>{profile.name}</h1>
        <p className="ats-headline">
          {profile.roleClass} · Python, Distributed Systems, DevOps &amp; AI-First Engineering
        </p>
        <div className="ats-contact-line">
          <span>{profile.location} ({profile.targetMarkets})</span>
          <a href={profile.phoneHref}>{profile.phone}</a>
          <a href={profile.emailHref}>{profile.email}</a>
          {profile.links.map((link) => (
            <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer">
              {link.handle}
            </a>
          ))}
        </div>
      </header>

      <section className="ats-section">
        <h2>Professional Summary</h2>
        <p className="ats-summary">{profile.atsSummary}</p>
      </section>

      <section className="ats-section">
        <h2>Technical Skills</h2>
        <ul className="ats-skill-list">
          {skillCategories.map((cat) => (
            <li key={cat.id}>
              <strong>{cat.label}:</strong> {cat.skills.map((s) => s.name).join(', ')}
            </li>
          ))}
        </ul>
      </section>

      <section className="ats-section">
        <h2>Professional Experience</h2>
        {campaign.map((role) => (
          <article key={role.id} className="ats-role">
            <div className="ats-role-head">
              <h3>
                {role.role} — {role.company}
              </h3>
              <span className="ats-role-date">{role.period}</span>
            </div>
            <div className="ats-role-sub">
              {role.location}
              {role.promotionTrack
                ? ` · Promoted twice: ${role.promotionTrack.join(' → ')}`
                : ''}
            </div>
            <ul className="ats-list">
              {role.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {role.subRoles && (
              <ul className="ats-list" style={{ marginTop: '0.45rem' }}>
                {role.subRoles.map((sub) => (
                  <li key={sub.company}>
                    <strong>
                      {sub.company} ({sub.title}):
                    </strong>{' '}
                    {sub.highlights.join(' ')}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </section>

      <section className="ats-section">
        <h2>Selected Projects &amp; Open Source</h2>
        {quests.map((quest) => (
          <article key={quest.id} className="ats-project">
            <div className="ats-project-head">
              <h3>
                {quest.title} ({quest.year})
              </h3>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {quest.links.map((link) => (
                  <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
            <p>{quest.summary}</p>
            {quest.architectureNote && (
              <p style={{ fontStyle: 'italic', marginTop: '0.2rem' }}>{quest.architectureNote}</p>
            )}
          </article>
        ))}
      </section>

      <section className="ats-section">
        <h2>Open Source &amp; Key Achievements</h2>
        <ul className="ats-list">
          {achievements.map((item) => (
            <li key={item.id}>
              <strong>{item.title}:</strong> {item.detail}
            </li>
          ))}
        </ul>
      </section>

      <section className="ats-section">
        <h2>Education</h2>
        <p className="ats-summary">
          <strong>{profile.education.degree}</strong> — {profile.education.institution}
        </p>
      </section>
    </main>
  );
}
