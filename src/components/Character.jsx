import { memo } from "react";

const STATUS_CONFIG = {
  Alive: {
    color: "#00ff88",
    glow: "rgba(0,255,136,0.4)",
    bg: "rgba(0,255,136,0.08)",
    label: "ALIVE",
  },
  Dead: {
    color: "#ff4757",
    glow: "rgba(255,71,87,0.4)",
    bg: "rgba(255,71,87,0.08)",
    label: "DECEASED",
  },
  unknown: {
    color: "#7a9cb8",
    glow: "rgba(122,156,184,0.4)",
    bg: "rgba(122,156,184,0.08)",
    label: "UNKNOWN",
  },
};

/**
 * Character — displays a single Rick and Morty character card.
 * Props: character (object with id, name, image, status, species, location)
 *
 * Wrapped in memo to prevent unnecessary re-renders when parent re-renders
 * but this character's data hasn't changed.
 */
const Character = memo(({ character }) => {
  const { name, image, status, species, location, origin } = character;
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.unknown;

  return (
    <article
      className="character-card"
      style={{
        "--status-color": cfg.color,
        "--status-glow": cfg.glow,
        "--status-bg": cfg.bg,
        animationDelay: `${(character.id % 20) * 40}ms`,
      }}
    >
      {/* Holographic shimmer overlay */}
      <div className="card-shimmer" aria-hidden="true" />

      {/* Character image */}
      <div className="card-image-wrapper">
        <img
          src={image}
          alt={name}
          className="card-image"
          loading="lazy"
          decoding="async"
        />
        <div className="card-image-overlay" aria-hidden="true" />
      </div>

      {/* Card body */}
      <div className="card-body">
        {/* Status badge */}
        <div className="status-badge">
          <span className="status-dot" />
          <span className="status-label">{cfg.label}</span>
        </div>

        {/* Name */}
        <h2 className="card-name" title={name}>
          {name}
        </h2>

        {/* Species */}
        <p className="card-species">{species}</p>

        {/* Divider */}
        <div className="card-divider" />

        {/* Details */}
        <div className="card-details">
          <div className="detail-row">
            <span className="detail-label">Last Seen</span>
            <span className="detail-value" title={location?.name}>
              {location?.name || "Unknown"}
            </span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Origin</span>
            <span className="detail-value" title={origin?.name}>
              {origin?.name || "Unknown"}
            </span>
          </div>
        </div>
      </div>

      {/* Dimensional ID badge */}
      <div className="card-id">#{character.id.toString().padStart(3, "0")}</div>
    </article>
  );
});

Character.displayName = "Character";

export default Character;
