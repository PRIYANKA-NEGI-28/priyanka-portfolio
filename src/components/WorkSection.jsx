import { useEffect, useRef, useState } from 'react';
import { projectsData } from '../data/projects.js';

const SAMPLE_MAP_NODES = [
  {
    id: 'node-01',
    cx: 138,
    cy: 86,
    tag: 'IoT Sensor Trigger',
    title: 'Drainage & Waterlogging Alert',
    source: 'Arduino UNO + Ultrasonic Sensor',
    coords: '28.5355° N, 77.3910° E',
  },
  {
    id: 'node-02',
    cx: 274,
    cy: 122,
    tag: 'Multilingual Report',
    title: 'Streetlight Outage Cluster',
    source: 'Sarvam AI Voice/Text Intake',
    coords: '28.5492° N, 77.3684° E',
  },
  {
    id: 'node-03',
    cx: 208,
    cy: 56,
    tag: 'Civic Pin',
    title: 'Road Surface Grievance',
    source: 'Qualcomm AI Hub Triage',
    coords: '28.5621° N, 77.3812° E',
  },
];

const VESH_LOOK_PRESETS = [
  {
    id: 'cultural',
    label: 'Culture-Aware',
    aiNote: 'Gemini AI · Cultural context & silhouette balance',
    pieces: [
      { slot: 'Top', item: 'Structured Handloom Kurta', tag: 'Ethnic' },
      { slot: 'Bottom', item: 'Tailored Straight Trousers', tag: 'Matched' },
      { slot: 'Accent', item: 'Minimalist Textured Dupatta', tag: 'Look #04' },
    ],
  },
  {
    id: 'everyday',
    label: 'Smart Casual',
    aiNote: 'Gemini AI · Personalised minimal preference profile',
    pieces: [
      { slot: 'Top', item: 'Crisp Cotton Collared Shirt', tag: 'Tops' },
      { slot: 'Bottom', item: 'High-Waist Wide-Leg Denim', tag: 'Paired' },
      { slot: 'Accent', item: 'Structured Watch & Tote', tag: 'Look #11' },
    ],
  },
  {
    id: 'weather',
    label: 'Weather Sync',
    aiNote: 'Planned · Climate-aware layering automation',
    pieces: [
      { slot: 'Base', item: 'Fine-Knit Breathable Top', tag: 'Comfort' },
      { slot: 'Layer', item: 'Tailored Lightweight Trench', tag: 'Chill Layer' },
      { slot: 'Bottom', item: 'Pleated Trousers', tag: 'Planned' },
    ],
  },
];

function CompactLinks({ links, badgeFallback }) {
  const hasGithub = Boolean(links?.github && links.github.trim());
  const hasVercel = Boolean(links?.vercel && links.vercel.trim());

  return (
    <div className="compact-card-links">
      {hasGithub ? (
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          data-magnetic=""
          className="compact-link-btn compact-link-solid"
        >
          <span>GitHub</span>
          <span aria-hidden="true">↗</span>
        </a>
      ) : (
        badgeFallback && <span className="compact-status-chip">{badgeFallback}</span>
      )}

      {hasVercel ? (
        <a
          href={links.vercel}
          target="_blank"
          rel="noopener noreferrer"
          data-magnetic=""
          className="compact-link-btn compact-link-ghost"
        >
          <span>Live</span>
          <span aria-hidden="true">↗</span>
        </a>
      ) : (
        hasGithub && (
          <span
            className="compact-status-chip"
            title="Add Vercel URL in src/data/projects.js"
          >
            ▲ Vercel Soon
          </span>
        )
      )}
    </div>
  );
}

function JanSetuCompactCard({ project }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedNodeId, setSelectedNodeId] = useState(SAMPLE_MAP_NODES[0].id);
  const activeNode =
    SAMPLE_MAP_NODES.find((n) => n.id === selectedNodeId) || SAMPLE_MAP_NODES[0];

  const tabs = [
    { id: 'overview', label: 'Overview & Map' },
    { id: 'workflow', label: 'Workflow & Mapping' },
    { id: 'role', label: 'Role & Ecosystem' },
  ];

  return (
    <article className="compact-card-shell">
      {/* Top Row: Title, Category & Links */}
      <header className="compact-card-header">
        <div>
          <div className="compact-meta-topline">
            <span className="card-number-pill">{project.number}</span>
            <span className="compact-category">{project.categoryLabel}</span>
            <span className="compact-dot">·</span>
            <span className="compact-event-tag">
              Snapdragon Multiverse Hackathon (24h · Qualcomm, Noida)
            </span>
          </div>
          <h3 className="compact-project-title">{project.title}</h3>
        </div>
        <CompactLinks links={project.links} />
      </header>

      {/* In-Card Sub-Navigation Tabs so card stays single-screen height */}
      <div className="in-card-tabs" role="tablist" aria-label="JanSetu project details">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={activeTab === t.id}
            className={`in-card-tab-btn ${activeTab === t.id ? 'is-active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Compact Single-Screen Tab Body */}
      <div className="compact-card-body">
        {activeTab === 'overview' && (
          <div className="compact-two-col">
            <div className="compact-narrative-stack">
              <div>
                <h4 className="compact-subhead">Problem</h4>
                <p className="compact-copy">{project.problemStatement}</p>
              </div>
              <div>
                <h4 className="compact-subhead">Proposed Solution</h4>
                <p className="compact-copy">{project.proposedSolution}</p>
              </div>
            </div>

            <div className="compact-widget-box">
              <div className="compact-widget-head">
                <span>Leaflet Civic Geo-Grid</span>
                <span className="widget-hint">Click pin</span>
              </div>

              <svg
                viewBox="0 0 400 165"
                className="compact-map-svg"
                role="img"
                aria-label="Interactive Leaflet civic issue map preview"
              >
                <g stroke="#8F1728" strokeWidth="0.8" opacity="0.5">
                  <line x1="0" y1="40" x2="400" y2="40" />
                  <line x1="0" y1="84" x2="400" y2="84" />
                  <line x1="0" y1="128" x2="400" y2="128" />
                  <line x1="90" y1="0" x2="90" y2="165" />
                  <line x1="200" y1="0" x2="200" y2="165" />
                  <line x1="310" y1="0" x2="310" y2="165" />
                </g>
                <path
                  d="M18 142 C 105 112, 180 95, 255 80 S 345 46, 386 26"
                  fill="none"
                  stroke="#A92C3C"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                {SAMPLE_MAP_NODES.map((node) => {
                  const isSelected = node.id === activeNode.id;
                  return (
                    <g
                      key={node.id}
                      className="map-pin-group"
                      onClick={() => setSelectedNodeId(node.id)}
                    >
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r={isSelected ? 20 : 12}
                        fill={isSelected ? '#FFFFFF' : '#A92C3C'}
                        opacity={isSelected ? 0.22 : 0.16}
                      />
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r={isSelected ? 7 : 5}
                        fill={isSelected ? '#FFFFFF' : '#A92C3C'}
                        stroke="#2A0509"
                        strokeWidth="2"
                      />
                    </g>
                  );
                })}
              </svg>

              <div className="compact-widget-foot">
                <div className="widget-foot-top">
                  <span>{activeNode.tag}</span>
                  <span>{activeNode.coords}</span>
                </div>
                <strong>{activeNode.title}</strong>
                <span className="widget-foot-sub">{activeNode.source}</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'workflow' && (
          <div className="compact-workflow-pane">
            <div className="compact-four-grid">
              {project.workflow.map((stage) => (
                <div key={stage.step} className="compact-step-box">
                  <span className="compact-step-num">{stage.step}</span>
                  <h5>{stage.title}</h5>
                  <p>{stage.description}</p>
                </div>
              ))}
            </div>
            <div className="compact-mapping-bar">
              {project.mappingConcept.highlights.map((h) => (
                <div key={h.label} className="mapping-mini-pill">
                  <strong>{h.label}:</strong> <span>{h.detail}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'role' && (
          <div className="compact-two-col">
            <div className="compact-narrative-stack">
              <div>
                <h4 className="compact-subhead">My Contribution</h4>
                <p className="compact-copy">{project.myContribution}</p>
              </div>
              <div>
                <h4 className="compact-subhead">Design Process</h4>
                <p className="compact-copy">{project.designProcess}</p>
              </div>
            </div>

            <div className="compact-eco-grid">
              {project.technologyEcosystem.map((tech) => (
                <div key={tech.name} className="compact-eco-cell">
                  <strong>{tech.name}</strong>
                  <span>{tech.role}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Always-Visible Compact Tech Footer */}
      <footer className="compact-card-footer">
        <span className="footer-stack-label">Stack</span>
        <div className="compact-tech-chips">
          {project.technologyEcosystem.map((t) => (
            <span key={t.name} className="mini-tech-pill">
              {t.name}
            </span>
          ))}
        </div>
      </footer>
    </article>
  );
}

function VeshCompactCard({ project }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPresetId, setSelectedPresetId] = useState(VESH_LOOK_PRESETS[0].id);
  const activePreset =
    VESH_LOOK_PRESETS.find((p) => p.id === selectedPresetId) || VESH_LOOK_PRESETS[0];

  const tabs = [
    { id: 'overview', label: 'Overview & AI Studio' },
    { id: 'highlights', label: 'Key Highlights (6)' },
    { id: 'architecture', label: 'Role & Tech Stack' },
  ];

  return (
    <article className="compact-card-shell">
      {/* Top Row: Title, Subtitle & Role Chip */}
      <header className="compact-card-header">
        <div>
          <div className="compact-meta-topline">
            <span className="card-number-pill">{project.number}</span>
            <span className="compact-category">{project.categoryLabel}</span>
            <span className="compact-dot">·</span>
            <span className="compact-event-tag">Independent Developer</span>
          </div>
          <h3 className="compact-project-title">
            {project.title}{' '}
            <span className="compact-title-sub">— {project.subtitle}</span>
          </h3>
        </div>
        <CompactLinks links={project.links} badgeFallback="Full-Stack AI Platform" />
      </header>

      {/* In-Card Sub-Navigation Tabs */}
      <div className="in-card-tabs" role="tablist" aria-label="VESH project details">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={activeTab === t.id}
            className={`in-card-tab-btn ${activeTab === t.id ? 'is-active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Compact Single-Screen Tab Body */}
      <div className="compact-card-body">
        {activeTab === 'overview' && (
          <div className="compact-two-col">
            <div className="compact-narrative-stack">
              <div>
                <h4 className="compact-subhead">About VESH</h4>
                <p className="compact-copy">{project.overview}</p>
              </div>
              <div>
                <h4 className="compact-subhead">My Role</h4>
                <p className="compact-copy">
                  Independent Developer — Product Design, UI/UX, Frontend, Backend and AI
                  Integration.
                </p>
              </div>
            </div>

            {/* Compact Interactive VESH Styling Engine */}
            <div className="compact-widget-box">
              <div className="compact-widget-head">
                <span>VESH Styling Engine · Gemini AI</span>
                <div className="mini-preset-pills">
                  {VESH_LOOK_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      className={`mini-preset-btn ${
                        preset.id === activePreset.id ? 'is-active' : ''
                      }`}
                      onClick={() => setSelectedPresetId(preset.id)}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="compact-vesh-list">
                {activePreset.pieces.map((piece) => (
                  <div key={piece.slot} className="compact-vesh-row">
                    <div>
                      <span className="vesh-slot-mini">{piece.slot}</span>
                      <strong>{piece.item}</strong>
                    </div>
                    <span className="vesh-tag-mini">{piece.tag}</span>
                  </div>
                ))}
              </div>

              <div className="compact-widget-foot">
                <span className="widget-foot-sub">{activePreset.aiNote}</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'highlights' && (
          <div className="compact-highlights-grid">
            {project.keyHighlights.map((highlight, idx) => (
              <div key={highlight} className="compact-highlight-cell">
                <span className="compact-step-num">0{idx + 1}</span>
                <p>{highlight}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'architecture' && (
          <div className="compact-two-col">
            <div className="compact-narrative-stack">
              <div>
                <h4 className="compact-subhead">End-to-End Ownership</h4>
                <p className="compact-copy">{project.roleDetails}</p>
              </div>
              <div>
                <h4 className="compact-subhead">Product Focus</h4>
                <p className="compact-copy">
                  Designed for frictionless digital wardrobe management, culture-aware
                  styling recommendations, and upcoming weather-adaptive outfit automation.
                </p>
              </div>
            </div>

            <div className="compact-eco-grid">
              {project.technologyEcosystem.map((tech) => (
                <div key={tech.name} className="compact-eco-cell">
                  <strong>{tech.name}</strong>
                  <span>{tech.role}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Always-Visible Compact Tech Footer */}
      <footer className="compact-card-footer">
        <span className="footer-stack-label">Stack</span>
        <div className="compact-tech-chips">
          {project.technologyEcosystem.map((t) => (
            <span key={t.name} className="mini-tech-pill">
              {t.name}
            </span>
          ))}
        </div>
      </footer>
    </article>
  );
}

export default function WorkSection() {
  const { eyebrow, sectionTitle, projects } = projectsData;
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0, dragged: false });

  const goToSlide = (index) => {
    const clamped = Math.max(0, Math.min(projects.length - 1, index));
    setActiveIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    const slideEl = track.children[clamped];
    if (slideEl) {
      track.scrollTo({
        left: slideEl.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const handleScroll = () => {
      const scrollCenter = track.scrollLeft + track.clientWidth * 0.45;
      let closestIdx = 0;
      let minDelta = Infinity;
      Array.from(track.children).forEach((child, idx) => {
        const childCenter = child.offsetLeft + child.clientWidth * 0.5;
        const delta = Math.abs(childCenter - scrollCenter);
        if (delta < minDelta) {
          minDelta = delta;
          closestIdx = idx;
        }
      });
      setActiveIndex(closestIdx);
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => track.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseDown = (e) => {
    if (e.target.closest('a, button, .map-pin-group')) return;
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX,
      scrollLeft: track.scrollLeft,
      dragged: false,
    };
    track.classList.add('is-dragging');
  };

  const handleMouseMove = (e) => {
    if (!dragState.current.isDown) return;
    const track = trackRef.current;
    if (!track) return;
    const dx = e.pageX - dragState.current.startX;
    if (Math.abs(dx) > 6) {
      dragState.current.dragged = true;
    }
    track.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const endMouseDrag = (e) => {
    if (!dragState.current.isDown) return;
    const track = trackRef.current;
    const dx = e?.pageX !== undefined ? e.pageX - dragState.current.startX : 0;
    dragState.current.isDown = false;
    if (track) track.classList.remove('is-dragging');

    if (Math.abs(dx) > 60) {
      if (dx < 0 && activeIndex < projects.length - 1) {
        goToSlide(activeIndex + 1);
      } else if (dx > 0 && activeIndex > 0) {
        goToSlide(activeIndex - 1);
      } else {
        goToSlide(activeIndex);
      }
    }
  };

  return (
    <section id="work" className="portfolio-section section-bg-primary work-viewport-fit">
      <div className="section-container">
        {/* Compact Header Bar */}
        <div className="projects-carousel-header reveal-item">
          <div className="projects-title-group">
            <p className="section-eyebrow compact-eyebrow">{eyebrow}</p>
            <h2 className="compact-section-heading">{sectionTitle}</h2>
          </div>

          <div className="carousel-controls-bar">
            <div className="project-Quick-tabs" role="tablist" aria-label="Select project card">
              {projects.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  role="tab"
                  data-magnetic=""
                  aria-selected={activeIndex === idx}
                  className={`project-switch-pill ${activeIndex === idx ? 'is-active' : ''}`}
                  onClick={() => goToSlide(idx)}
                >
                  <span className="switch-pill-num">{proj.number}</span>
                  <span>{proj.title}</span>
                </button>
              ))}
            </div>

            <div className="carousel-arrows">
              <button
                type="button"
                data-magnetic=""
                className="carousel-arrow-btn"
                onClick={() => goToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous project"
              >
                ←
              </button>
              <span className="carousel-counter">
                0{activeIndex + 1} / 0{projects.length}
              </span>
              <button
                type="button"
                data-magnetic=""
                className="carousel-arrow-btn"
                onClick={() => goToSlide(activeIndex + 1)}
                disabled={activeIndex === projects.length - 1}
                aria-label="Next project"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Compact Single-Screen Horizontal Sliding Cards Track */}
        <div
          ref={trackRef}
          className="projects-slider-track reveal-item"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endMouseDrag}
          onMouseLeave={endMouseDrag}
          aria-label="Swipeable project cards"
        >
          {projects.map((proj, idx) => (
            <div
              key={proj.id}
              className={`project-slide-card ${activeIndex === idx ? 'is-active-card' : ''}`}
              onClick={() => {
                if (!dragState.current.dragged && activeIndex !== idx) {
                  goToSlide(idx);
                }
              }}
            >
              {proj.type === 'vesh' ? (
                <VeshCompactCard project={proj} />
              ) : (
                <JanSetuCompactCard project={proj} />
              )}
            </div>
          ))}
        </div>

        {/* Compact Dots & Next Swipe Cue */}
        <div className="carousel-footer-nav">
          <div className="carousel-dots">
            {projects.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                className={`carousel-dot ${activeIndex === idx ? 'is-active' : ''}`}
                onClick={() => goToSlide(idx)}
                aria-label={`Go to ${proj.title}`}
              />
            ))}
          </div>

          <button
            type="button"
            data-magnetic=""
            className="swipe-prompt-btn"
            onClick={() => goToSlide((activeIndex + 1) % projects.length)}
          >
            {activeIndex === 0 ? (
              <span>Swipe left for {projects[1]?.title} →</span>
            ) : (
              <span>← Swipe right for {projects[0]?.title}</span>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
