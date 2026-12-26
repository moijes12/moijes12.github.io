import { useMemo, useState } from 'react';
import { ExternalLink, GitPullRequest, X } from 'lucide-react';
import type { Quest, QuestCategory } from '../data/portfolioData';

interface QuestLogProps {
  quests: Quest[];
  selectedSkill: string | null;
  onClearSkill: () => void;
  onOpenQuest: (quest: Quest) => void;
}

const CATEGORIES: QuestCategory[] = [
  'All',
  'Data & Cloud',
  'Open Source',
  'Full-Stack',
  'Systems',
];

export function QuestLog({
  quests,
  selectedSkill,
  onClearSkill,
  onOpenQuest,
}: QuestLogProps) {
  const [activeCategory, setActiveCategory] = useState<QuestCategory>('All');

  const filteredQuests = useMemo(
    () =>
      activeCategory === 'All'
        ? quests
        : quests.filter((q) => q.category === activeCategory),
    [activeCategory, quests]
  );

  return (
    <section id="quests" className="zone" aria-labelledby="quests-heading">
      <div className="container">
        <div className="zone-header">
          <div>
            <p className="zone-kicker">Z-03 // Projects &amp; Open Source</p>
            <h2 id="quests-heading" className="zone-title">
              Quest Log
            </h2>
            <p className="zone-subtitle">
              Production systems, live cloud pipelines, and verified open-source contributions
              reconciled directly against public GitHub repositories.
            </p>
          </div>
          {selectedSkill && (
            <button type="button" className="btn btn-sm btn-mint" onClick={onClearSkill}>
              Filtered by: {selectedSkill}
              <X size={13} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="filter-bar" role="tablist" aria-label="Quest category filter">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="quest-grid">
          {filteredQuests.map((quest) => {
            const isMatch = Boolean(selectedSkill && quest.skills.includes(selectedSkill));
            const isDimmed = Boolean(selectedSkill && !isMatch);

            return (
              <article
                key={quest.id}
                className={`quest-card ${isMatch ? 'highlighted' : ''} ${
                  isDimmed ? 'dimmed' : ''
                }`}
              >
                <div className="quest-top-row">
                  <div className="quest-badges">
                    <span className="quest-code">{quest.code}</span>
                    <span className="badge-rank">{quest.rank}</span>
                    <span className="badge-status">{quest.status}</span>
                  </div>
                  <span className="quest-year">{quest.year}</span>
                </div>

                <h3 className="quest-title">{quest.title}</h3>
                <p className="quest-subtitle">{quest.subtitle}</p>
                <p className="quest-summary">{quest.summary}</p>

                <div className="quest-tags" aria-label="Technologies used">
                  {quest.skills.slice(0, 7).map((skill) => (
                    <span
                      key={skill}
                      className={`tag-mini ${selectedSkill === skill ? 'match' : ''}`}
                    >
                      {skill}
                    </span>
                  ))}
                  {quest.skills.length > 7 && (
                    <span className="tag-mini">+{quest.skills.length - 7} more</span>
                  )}
                </div>

                <div className="quest-footer">
                  <div className="quest-links">
                    {quest.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-ext-link"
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
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() => onOpenQuest(quest)}
                  >
                    Open Dossier
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
