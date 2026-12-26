import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  GraduationCap,
  X,
} from 'lucide-react';
import type { Achievement, CampaignRole, ProfileData } from '../data/portfolioData';

interface CampaignTimelineProps {
  roles: CampaignRole[];
  achievements: Achievement[];
  education: ProfileData['education'];
  selectedSkill: string | null;
  onClearSkill: () => void;
  onExpandRole: (roleId: string) => void;
}

export function CampaignTimeline({
  roles,
  achievements,
  education,
  selectedSkill,
  onClearSkill,
  onExpandRole,
}: CampaignTimelineProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    'jeavio-2018': true,
  });

  const toggleRole = (roleId: string) => {
    setExpanded((prev) => {
      const next = !prev[roleId];
      if (next) onExpandRole(roleId);
      return { ...prev, [roleId]: next };
    });
  };

  return (
    <section id="campaign" className="zone" aria-labelledby="campaign-heading">
      <div className="container">
        <div className="zone-header">
          <div>
            <p className="zone-kicker">Z-04 // Experience &amp; Achievements</p>
            <h2 id="campaign-heading" className="zone-title">
              Campaign Timeline
            </h2>
            <p className="zone-subtitle">
              15+ years across open-source CI engineering, enterprise network telemetry, cloud
              architecture, and quality engineering. Expand any act for architecture &amp; impact notes.
            </p>
          </div>
          {selectedSkill && (
            <button type="button" className="btn btn-sm btn-mint" onClick={onClearSkill}>
              Filtered by: {selectedSkill}
              <X size={13} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="timeline">
          {roles.map((role) => {
            const isExpanded = Boolean(expanded[role.id]);
            const isMatch = Boolean(selectedSkill && role.skills.includes(selectedSkill));
            const isDimmed = Boolean(selectedSkill && !isMatch);

            return (
              <article
                key={role.id}
                className={`role-card ${isMatch ? 'highlighted' : ''} ${
                  isDimmed ? 'dimmed' : ''
                }`}
              >
                <div className="role-top">
                  <div>
                    <span className="role-act">{role.code}</span>
                    <h3 className="role-title">{role.role}</h3>
                    <p className="role-company">{role.company}</p>
                  </div>
                  <div className="role-meta-right">
                    <span>{role.period}</span>
                    <span className="role-location">{role.location}</span>
                  </div>
                </div>

                {role.promotionTrack && (
                  <div className="promotion-track" aria-label="Internal promotion progression">
                    {role.promotionTrack.map((step, index) => (
                      <span
                        key={step}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                      >
                        <span
                          className={`promo-step ${
                            index === role.promotionTrack!.length - 1 ? 'current' : ''
                          }`}
                        >
                          {step}
                        </span>
                        {index < role.promotionTrack!.length - 1 && (
                          <ArrowRight size={13} aria-hidden="true" style={{ color: 'var(--text-muted)' }} />
                        )}
                      </span>
                    ))}
                  </div>
                )}

                <p className="role-summary">{role.summary}</p>

                <ul className="role-highlights">
                  {role.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                {role.subRoles && (
                  <div className="subroles-grid">
                    {role.subRoles.map((sub) => (
                      <div key={sub.company} className="subrole-card">
                        <div className="subrole-company">{sub.company}</div>
                        <div className="subrole-title">{sub.title}</div>
                        <ul>
                          {sub.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                        {sub.articleUrl && (
                          <a
                            href={sub.articleUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-ext-link"
                            style={{ marginTop: '0.5rem' }}
                          >
                            <ExternalLink size={12} aria-hidden="true" />
                            Read Medium Tutorial
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <div className="role-expand-row">
                  <div className="quest-tags">
                    {role.skills.slice(0, 8).map((skill) => (
                      <span
                        key={skill}
                        className={`tag-mini ${selectedSkill === skill ? 'match' : ''}`}
                      >
                        {skill}
                      </span>
                    ))}
                    {role.skills.length > 8 && (
                      <span className="tag-mini">+{role.skills.length - 8} more</span>
                    )}
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => toggleRole(role.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`arch-${role.id}`}
                  >
                    {isExpanded ? (
                      <>
                        Hide Architecture Notes
                        <ChevronUp size={14} aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        Architecture &amp; Impact Notes
                        <ChevronDown size={14} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>

                {isExpanded && (
                  <div id={`arch-${role.id}`} className="role-arch-panel">
                    <h4>Architecture &amp; Engineering Notes</h4>
                    <ul>
                      {role.architectureNotes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="achievements-wrap">
          <h3 className="zone-kicker" style={{ marginBottom: '0.9rem' }}>
            Trophies &amp; Recognition
          </h3>
          <div className="achievements-grid">
            {achievements.map((item) => (
              <article key={item.id} className="achievement-card">
                <div className="achievement-top">
                  <span className="achievement-badge">{item.badge}</span>
                  <span className="achievement-metric">{item.metric}</span>
                </div>
                <h4 className="achievement-title">{item.title}</h4>
                <p className="achievement-detail">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="education-bar">
          <div>
            <span className="education-label">
              <GraduationCap
                size={14}
                aria-hidden="true"
                style={{ verticalAlign: '-2px', marginRight: '0.35rem' }}
              />
              Education
            </span>
            <div className="education-degree">{education.degree}</div>
          </div>
          <div className="education-school">{education.institution}</div>
        </div>
      </div>
    </section>
  );
}
