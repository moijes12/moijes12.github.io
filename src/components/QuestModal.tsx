import { useEffect, useRef } from 'react';
import { ExternalLink, GitPullRequest, X } from 'lucide-react';
import type { Quest } from '../data/portfolioData';

interface QuestModalProps {
  quest: Quest | null;
  onClose: () => void;
}

export function QuestModal({ quest, onClose }: QuestModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!quest) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [quest, onClose]);

  if (!quest) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quest-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel bracket-frame">
        <div className="modal-head">
          <div>
            <div className="quest-badges" style={{ marginBottom: '0.45rem' }}>
              <span className="quest-code">{quest.code}</span>
              <span className="badge-rank">{quest.rank}</span>
              <span className="badge-status">{quest.status}</span>
              <span className="quest-year">{quest.year}</span>
            </div>
            <h3 id="quest-modal-title" className="quest-title" style={{ fontSize: '1.45rem' }}>
              {quest.title}
            </h3>
            <p className="quest-subtitle" style={{ marginTop: '0.25rem' }}>
              {quest.subtitle}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close quest dossier"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-body">
          {quest.architectureFlow && (
            <div className="modal-block">
              <h4>Pipeline Architecture</h4>
              <div className="arch-flow">
                {quest.architectureFlow.map((stage, idx) => (
                  <div key={stage.label} className="arch-node">
                    <div className="arch-node-step">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <div className="arch-node-label">{stage.label}</div>
                    <div className="arch-node-detail">{stage.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {quest.architectureNote && (
            <div className="arch-note-box">{quest.architectureNote}</div>
          )}

          <div className="modal-block">
            <h4>Mission Brief (Problem)</h4>
            <p>{quest.problem}</p>
          </div>

          <div className="modal-block">
            <h4>Engineering Approach</h4>
            <p>{quest.solution}</p>
          </div>

          <div className="modal-block">
            <h4>Verified Outcomes</h4>
            <ul>
              {quest.impact.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {quest.featuredPRs && quest.featuredPRs.length > 0 && (
            <div className="modal-block">
              <h4>Featured Merged Pull Requests (Verified via GitHub API)</h4>
              <div className="pr-list">
                {quest.featuredPRs.map((pr) => (
                  <a
                    key={pr.url}
                    href={pr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pr-row"
                  >
                    <span>
                      <GitPullRequest
                        size={13}
                        aria-hidden="true"
                        style={{ verticalAlign: '-2px', marginRight: '0.4rem', color: 'var(--mint)' }}
                      />
                      <strong>
                        {pr.repo}#{pr.number}
                      </strong>{' '}
                      — {pr.title}
                    </span>
                    <span className="pr-meta">{pr.date}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="modal-block">
            <h4>Stack &amp; Skills</h4>
            <div className="quest-tags">
              {quest.skills.map((skill) => (
                <span key={skill} className="tag-mini">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="quest-footer">
            <div className="quest-links">
              {quest.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-mint"
                >
                  {link.kind === 'prs' ? (
                    <GitPullRequest size={13} aria-hidden="true" />
                  ) : (
                    <ExternalLink size={13} aria-hidden="true" />
                  )}
                  {link.label}
                </a>
              ))}
            </div>
            <button type="button" className="btn btn-sm" onClick={onClose}>
              Close (Esc)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
