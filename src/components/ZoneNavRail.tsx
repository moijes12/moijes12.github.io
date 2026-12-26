import type { ProfileData, ZoneId } from '../data/portfolioData';

interface ZoneNavRailProps {
  zones: ProfileData['zones'];
  activeZone: ZoneId;
  visitedZones: Set<ZoneId>;
  onNavigateZone: (zoneId: ZoneId) => void;
}

export function ZoneNavRail({
  zones,
  activeZone,
  visitedZones,
  onNavigateZone,
}: ZoneNavRailProps) {
  return (
    <aside className="zone-rail no-print" aria-label="Zone quick jump">
      {zones.map((zone) => {
        const isActive = activeZone === zone.id;
        const isVisited = visitedZones.has(zone.id);
        return (
          <a
            key={zone.id}
            href={`#${zone.id}`}
            className={`rail-dot ${isActive ? 'active' : ''} ${isVisited ? 'visited' : ''}`}
            title={`${zone.key}: ${zone.rpgLabel}${isVisited ? ' (Explored)' : ''}`}
            aria-label={`Jump to ${zone.rpgLabel} (Key ${zone.key})`}
            aria-current={isActive ? 'location' : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigateZone(zone.id);
            }}
          >
            {zone.key}
          </a>
        );
      })}
    </aside>
  );
}
