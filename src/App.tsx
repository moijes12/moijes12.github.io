import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { portfolioData, type Quest, type ZoneId } from './data/portfolioData';
import { soundEngine } from './utils/sound';
import { HudHeader } from './components/HudHeader';
import { SpawnHero } from './components/SpawnHero';
import { SkillTree } from './components/SkillTree';
import { QuestLog } from './components/QuestLog';
import { QuestModal } from './components/QuestModal';
import { CampaignTimeline } from './components/CampaignTimeline';
import { CommsBeacon } from './components/CommsBeacon';
import { AtsResumeView } from './components/AtsResumeView';
import { ZoneNavRail } from './components/ZoneNavRail';

const STORAGE_MODE_KEY = 'moijes12_portfolio_mode';

function getInitialAtsMode(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('mode') === 'ats') return true;
  if (params.get('mode') === 'rpg') return false;
  try {
    return window.localStorage.getItem(STORAGE_MODE_KEY) === 'ats';
  } catch {
    return false;
  }
}

export default function App() {
  const { profile, skillCategories, quests, campaign, achievements } = portfolioData;
  const zoneIds = useMemo(() => profile.zones.map((z) => z.id), [profile.zones]);
  const maxXp = useMemo(
    () => profile.zones.reduce((sum, z) => sum + z.xp, 0),
    [profile.zones]
  );

  const [atsMode, setAtsMode] = useState<boolean>(getInitialAtsMode);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [activeZone, setActiveZone] = useState<ZoneId>('spawn');
  const [visitedZones, setVisitedZones] = useState<Set<ZoneId>>(
    () => new Set<ZoneId>(['spawn'])
  );
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [activeQuest, setActiveQuest] = useState<Quest | null>(null);
  const [toast, setToast] = useState<{ label: string; text: string } | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const leveledUpRef = useRef<boolean>(false);

  const xp = useMemo(() => {
    let total = 0;
    for (const z of profile.zones) {
      if (visitedZones.has(z.id)) total += z.xp;
    }
    return total;
  }, [profile.zones, visitedZones]);

  const showToast = useCallback((label: string, text: string) => {
    setToast({ label, text });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  }, []);

  // Apply data-mode attribute for instant CSS theme switch
  useEffect(() => {
    document.documentElement.setAttribute('data-mode', atsMode ? 'ats' : 'rpg');
    try {
      window.localStorage.setItem(STORAGE_MODE_KEY, atsMode ? 'ats' : 'rpg');
    } catch {
      // ignore storage quota / privacy mode errors
    }
  }, [atsMode]);

  // Cleanup toast timer
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Track zone visibility & award exploration XP
  useEffect(() => {
    if (atsMode) return;
    const elements = zoneIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as ZoneId;
            setActiveZone(id);
            setVisitedZones((prev) => {
              if (prev.has(id)) return prev;
              const next = new Set(prev);
              next.add(id);
              if (next.size === zoneIds.length && !leveledUpRef.current) {
                leveledUpRef.current = true;
                soundEngine.play('levelup');
                showToast('100% EXPLORED', 'All zones discovered — full XP earned.');
              }
              return next;
            });
          }
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [atsMode, showToast, zoneIds]);

  const navigateZone = useCallback(
    (zoneId: ZoneId) => {
      soundEngine.play('select');
      if (atsMode) {
        setAtsMode(false);
        requestAnimationFrame(() => {
          document.getElementById(zoneId)?.scrollIntoView({ behavior: 'smooth' });
        });
        return;
      }
      setActiveZone(zoneId);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document
        .getElementById(zoneId)
        ?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    },
    [atsMode]
  );

  const toggleAtsMode = useCallback(() => {
    soundEngine.play('toggle');
    setActiveQuest(null);
    setAtsMode((prev) => {
      const next = !prev;
      showToast(
        next ? 'ATS MODE' : 'RPG MODE',
        next ? 'Switched to flat executive resume view.' : 'Returned to interactive command deck.'
      );
      window.scrollTo({ top: 0, behavior: 'auto' });
      return next;
    });
  }, [showToast]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      showToast('AUDIO', next ? 'Retro sound effects enabled.' : 'Sound muted.');
      return next;
    });
  }, [showToast]);

  const handleCopy = useCallback(
    async (value: string, label: string) => {
      try {
        await navigator.clipboard.writeText(value);
        soundEngine.play('copy');
        showToast('COPIED', `${label} copied to clipboard.`);
      } catch {
        showToast('COPY', value);
      }
    },
    [showToast]
  );

  const handleSelectSkill = useCallback((skill: string | null) => {
    soundEngine.play('filter');
    setSelectedSkill(skill);
  }, []);

  const handleOpenQuest = useCallback((quest: Quest) => {
    soundEngine.play('select');
    setActiveQuest(quest);
  }, []);

  const handleCloseQuest = useCallback(() => {
    soundEngine.play('close');
    setActiveQuest(null);
  }, []);

  const handlePrintResume = useCallback(() => {
    soundEngine.play('toggle');
    setAtsMode(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Optional keyboard navigation (1-5, Arrow/WASD zone stepping, R toggle)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeQuest) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const lower = e.key.toLowerCase();
      if (lower === 'r') {
        e.preventDefault();
        toggleAtsMode();
        return;
      }

      if (atsMode) return;

      const byKey = profile.zones.find((z) => z.key === e.key);
      if (byKey) {
        e.preventDefault();
        navigateZone(byKey.id);
        return;
      }

      if (lower === 'w' || (e.key === 'ArrowUp' && e.shiftKey)) {
        const idx = zoneIds.indexOf(activeZone);
        if (idx > 0) {
          e.preventDefault();
          navigateZone(zoneIds[idx - 1]);
        }
      } else if (lower === 's' || (e.key === 'ArrowDown' && e.shiftKey)) {
        const idx = zoneIds.indexOf(activeZone);
        if (idx >= 0 && idx < zoneIds.length - 1) {
          e.preventDefault();
          navigateZone(zoneIds[idx + 1]);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeQuest, activeZone, atsMode, navigateZone, profile.zones, toggleAtsMode, zoneIds]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="crt-overlay" aria-hidden="true" />

      <HudHeader
        profile={profile}
        atsMode={atsMode}
        soundEnabled={soundEnabled}
        xp={xp}
        maxXp={maxXp}
        activeZone={activeZone}
        onToggleAtsMode={toggleAtsMode}
        onToggleSound={toggleSound}
        onNavigateZone={navigateZone}
      />

      {atsMode ? (
        <AtsResumeView data={portfolioData} onExitAts={toggleAtsMode} />
      ) : (
        <>
          <ZoneNavRail
            zones={profile.zones}
            activeZone={activeZone}
            visitedZones={visitedZones}
            onNavigateZone={navigateZone}
          />

          <main id="main-content">
            <SpawnHero
              profile={profile}
              onNavigateZone={navigateZone}
              onCopy={handleCopy}
              onPrintResume={handlePrintResume}
            />

            <SkillTree
              categories={skillCategories}
              quests={quests}
              campaign={campaign}
              selectedSkill={selectedSkill}
              onSelectSkill={handleSelectSkill}
              onNavigateZone={navigateZone}
            />

            <QuestLog
              quests={quests}
              selectedSkill={selectedSkill}
              onClearSkill={() => handleSelectSkill(null)}
              onOpenQuest={handleOpenQuest}
            />

            <CampaignTimeline
              roles={campaign}
              achievements={achievements}
              education={profile.education}
              selectedSkill={selectedSkill}
              onClearSkill={() => handleSelectSkill(null)}
              onExpandRole={() => soundEngine.play('xp')}
            />

            <CommsBeacon
              profile={profile}
              onCopy={handleCopy}
              onPrintResume={handlePrintResume}
            />
          </main>

          <footer className="site-footer">
            <div className="container footer-inner">
              <span>
                © {new Date().getFullYear()} {profile.name} · {profile.location}
              </span>
              <span>
                Built with React, TypeScript &amp; Vite · Deployed via GitHub Actions
              </span>
            </div>
          </footer>

          <QuestModal quest={activeQuest} onClose={handleCloseQuest} />
        </>
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <Sparkles size={14} aria-hidden="true" style={{ color: 'var(--amber)' }} />
          <span>
            <strong>{toast.label}:</strong> {toast.text}
          </span>
        </div>
      )}
    </>
  );
}
