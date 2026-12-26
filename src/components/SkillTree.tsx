import { useMemo, useState } from 'react';
import { ArrowDownRight, X } from 'lucide-react';
import type {
  CampaignRole,
  Quest,
  SkillCategory,
  SkillCategoryId,
  ZoneId,
} from '../data/portfolioData';

interface SkillTreeProps {
  categories: SkillCategory[];
  quests: Quest[];
  campaign: CampaignRole[];
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
  onNavigateZone: (zoneId: ZoneId) => void;
}

export function SkillTree({
  categories,
  quests,
  campaign,
  selectedSkill,
  onSelectSkill,
  onNavigateZone,
}: SkillTreeProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | SkillCategoryId>('all');

  const visibleCategories = useMemo(
    () =>
      activeCategory === 'all'
        ? categories
        : categories.filter((c) => c.id === activeCategory),
    [activeCategory, categories]
  );

  const selectedMeta = useMemo(() => {
    if (!selectedSkill) return null;
    for (const cat of categories) {
      const found = cat.skills.find((s) => s.name === selectedSkill);
      if (found) {
        return { category: cat.label, note: found.note };
      }
    }
    return null;
  }, [categories, selectedSkill]);

  const matchedQuests = useMemo(
    () =>
      selectedSkill ? quests.filter((q) => q.skills.includes(selectedSkill)) : [],
    [quests, selectedSkill]
  );

  const matchedRoles = useMemo(
    () =>
      selectedSkill ? campaign.filter((r) => r.skills.includes(selectedSkill)) : [],
    [campaign, selectedSkill]
  );

  return (
    <section id="skills" className="zone" aria-labelledby="skills-heading">
      <div className="container">
        <div className="zone-header">
          <div>
            <p className="zone-kicker">Z-02 // Inventory &amp; Loadout</p>
            <h2 id="skills-heading" className="zone-title">
              Skill Tree
            </h2>
            <p className="zone-subtitle">
              Filter by domain or click any skill to highlight matching projects in the Quest Log and
              roles in the Campaign Timeline.
            </p>
          </div>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Skill category filter">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            className={`filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            All Categories ({categories.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {selectedSkill && (
          <div className="skill-match-banner" role="status" aria-live="polite">
            <div className="skill-match-info">
              <span className="skill-match-title">
                Active Filter: {selectedSkill} ({matchedQuests.length} quest
                {matchedQuests.length === 1 ? '' : 's'} · {matchedRoles.length} role
                {matchedRoles.length === 1 ? '' : 's'})
              </span>
              {selectedMeta?.note && (
                <span className="skill-match-note">
                  {selectedMeta.category} — {selectedMeta.note}
                </span>
              )}
            </div>
            <div className="skill-match-actions">
              {matchedQuests.length > 0 && (
                <button
                  type="button"
                  className="btn btn-sm btn-mint"
                  onClick={() => onNavigateZone('quests')}
                >
                  View Quests
                  <ArrowDownRight size={13} aria-hidden="true" />
                </button>
              )}
              {matchedRoles.length > 0 && (
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onNavigateZone('campaign')}
                >
                  View Roles
                  <ArrowDownRight size={13} aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => onSelectSkill(null)}
                aria-label="Clear selected skill filter"
              >
                <X size={13} aria-hidden="true" />
                Clear
              </button>
            </div>
          </div>
        )}

        <div className="skill-grid">
          {visibleCategories.map((cat) => (
            <article key={cat.id} className="skill-category-card">
              <div className="skill-cat-head">
                <div>
                  <span className="skill-cat-slot">{cat.rpgSlot}</span>
                  <h3 className="skill-cat-title">{cat.label}</h3>
                </div>
                <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  {cat.skills.length} nodes
                </span>
              </div>
              <p className="skill-cat-desc">{cat.description}</p>
              <div className="skill-chips">
                {cat.skills.map((skill) => {
                  const isSelected = selectedSkill === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      className={`skill-chip ${isSelected ? 'selected' : ''}`}
                      aria-pressed={isSelected}
                      title={skill.note ? `${skill.note} — click to highlight matches` : 'Click to highlight matches'}
                      onClick={() => onSelectSkill(isSelected ? null : skill.name)}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
