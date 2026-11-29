import { useState } from 'react';
import { projectsData } from '../data/projects.js';

const SAMPLE_MAP_NODES = [
  {
    id: 'node-01',
    cx: 138,
    cy: 112,
    tag: 'IoT Sensor Trigger',
    title: 'Drainage & Waterlogging Alert',
    source: 'Arduino UNO + Ultrasonic Sensor',
    status: 'Geo-Pinned · Active',
    coords: '28.5355° N, 77.3910° E',
  },
  {
    id: 'node-02',
    cx: 274,
    cy: 158,
    tag: 'Multilingual Citizen Report',
    title: 'Streetlight Outage Cluster',
    source: 'Sarvam AI Voice/Text Intake',
    status: 'AI Categorized · Mapped',
    coords: '28.5492° N, 77.3684° E',
  },
  {
    id: 'node-03',
    cx: 208,
    cy: 76,
    tag: 'Civic Infrastructure Pin',
    title: 'Road Surface Grievance',
    source: 'Qualcomm AI Hub Triage',
    status: 'Verified on Leaflet Layer',
    coords: '28.5621° N, 77.3812° E',
  },
];

export default function WorkSection() {
  const { eyebrow, featured } = projectsData;
  const [selectedNodeId, setSelectedNodeId] = useState(SAMPLE_MAP_NODES[0].id);

  const activeNode =
    SAMPLE_MAP_NODES.find((n) => n.id === selectedNodeId) || SAMPLE_MAP_NODES[0];

  const hasVercelUrl = Boolean(featured.links.vercel && featured.links.vercel.trim());

  return (
    <section id="work" className="portfolio-section section-bg-primary">
      <div className="section-container">
        {/* Editorial Section Header */}
        <div className="section-header-row reveal-item">
          <div>
            <p className="section-eyebrow">{eyebrow}</p>
            <h2 className="project-hero-title">{featured.title}</h2>
            <p className="project-category-line">{featured.categoryLabel}</p>
          </div>

          <div className="project-links-cluster">
            <a
              href={featured.links.github}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic=""
              className="pill-btn pill-btn-solid"
            >
              <span>GitHub Repository</span>
              <span aria-hidden="true">↗</span>
            </a>

            {hasVercelUrl ? (
              <a
                href={featured.links.vercel}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic=""
                className="pill-btn pill-btn-glass"
              >
                <span>Vercel Live Demo</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <div
                className="vercel-placeholder-slot"
                title="Add your Vercel URL in src/data/projects.js"
              >
                <span className="vercel-triangle" aria-hidden="true">
                  ▲
                </span>
                <span>Vercel Deployment — Link Coming Soon</span>
              </div>
            )}
          </div>
        </div>

        {/* Hackathon Fact Strip */}
        <div className="project-meta-strip reveal-item">
          <div className="meta-cell">
            <span className="meta-label">Event</span>
            <span className="meta-value">{featured.event}</span>
          </div>
          <div className="meta-cell">
            <span className="meta-label">Duration</span>
            <span className="meta-value">{featured.duration}</span>
          </div>
          <div className="meta-cell">
            <span className="meta-label">Project Focus</span>
            <span className="meta-value">{featured.focus}</span>
          </div>
        </div>

        {/* Problem Statement & Proposed Solution */}
        <div className="editorial-two-col reveal-item">
          <div className="editorial-block">
            <h3 className="block-heading">Problem Statement</h3>
            <p className="block-copy">{featured.problemStatement}</p>
          </div>
          <div className="editorial-block">
            <h3 className="block-heading">Proposed Solution</h3>
            <p className="block-copy">{featured.proposedSolution}</p>
          </div>
        </div>

        {/* Mapping Concept + Interactive Geospatial Schematic */}
        <div className="mapping-showcase-grid reveal-item">
          <div className="mapping-narrative">
            <p className="sub-kicker">Core Architecture</p>
            <h3 className="subsection-title">{featured.mappingConcept.title}</h3>
            <p className="block-copy">{featured.mappingConcept.summary}</p>

            <ul className="mapping-highlights">
              {featured.mappingConcept.highlights.map((item, idx) => (
                <li key={item.label} className="mapping-highlight-item">
                  <span className="highlight-index">0{idx + 1}</span>
                  <div>
                    <strong className="highlight-label">{item.label}</strong>
                    <p className="highlight-detail">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mapping-diagram-frame" aria-label="Interactive civic mapping schematic">
            <div className="diagram-top-bar">
              <span className="diagram-title">Leaflet Civic Geo-Grid · Concept View</span>
              <span className="diagram-hint">Select a pin to inspect</span>
            </div>

            <svg
              viewBox="0 0 400 230"
              className="civic-map-svg"
              role="img"
              aria-label="Conceptual Leaflet map showing geo-tagged civic issue pins"
            >
              {/* Wine-red architectural street & sector grid */}
              <g stroke="#8F1728" strokeWidth="0.85" opacity="0.55">
                <line x1="0" y1="46" x2="400" y2="46" />
                <line x1="0" y1="96" x2="400" y2="96" />
                <line x1="0" y1="148" x2="400" y2="148" />
                <line x1="0" y1="196" x2="400" y2="196" />
                <line x1="78" y1="0" x2="78" y2="230" />
                <line x1="164" y1="0" x2="164" y2="230" />
                <line x1="256" y1="0" x2="256" y2="230" />
                <line x1="338" y1="0" x2="338" y2="230" />
              </g>

              {/* Arterial civic routes */}
              <path
                d="M18 186 C 95 150, 165 130, 240 112 S 345 64, 388 38"
                fill="none"
                stroke="#A92C3C"
                strokeWidth="1.6"
                strokeDasharray="4 4"
                opacity="0.85"
              />
              <path
                d="M52 24 C 118 78, 178 118, 312 198"
                fill="none"
                stroke="#C4777D"
                strokeWidth="1.2"
                opacity="0.45"
              />

              {/* Cluster radius rings & interactive glowing white/accent-red pins */}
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
                      r={isSelected ? 26 : 16}
                      fill={isSelected ? '#FFFFFF' : '#A92C3C'}
                      opacity={isSelected ? 0.2 : 0.16}
                    />
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r={isSelected ? 8.5 : 6}
                      fill={isSelected ? '#FFFFFF' : '#A92C3C'}
                      stroke="#2A0509"
                      strokeWidth="2"
                    />
                  </g>
                );
              })}
            </svg>

            <div className="diagram-inspector-bar">
              <div className="inspector-meta">
                <span className="inspector-tag">{activeNode.tag}</span>
                <span className="inspector-coords">{activeNode.coords}</span>
              </div>
              <div className="inspector-title">{activeNode.title}</div>
              <div className="inspector-sub">
                <span>{activeNode.source}</span>
                <span>·</span>
                <span>{activeNode.status}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Stage Project Workflow */}
        <div className="workflow-section reveal-item">
          <div className="subsection-header">
            <p className="sub-kicker">System Pipeline</p>
            <h3 className="subsection-title">Project Workflow</h3>
          </div>

          <div className="workflow-grid">
            {featured.workflow.map((stage) => (
              <div key={stage.step} className="workflow-step">
                <span className="workflow-number">{stage.step}</span>
                <h4 className="workflow-title">{stage.title}</h4>
                <p className="workflow-desc">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* My Contribution & Design Process */}
        <div className="editorial-two-col reveal-item">
          <div className="editorial-block">
            <h3 className="block-heading">My Contribution</h3>
            <p className="block-copy">{featured.myContribution}</p>
          </div>
          <div className="editorial-block">
            <h3 className="block-heading">Design Process</h3>
            <p className="block-copy">{featured.designProcess}</p>
          </div>
        </div>

        {/* Technology Ecosystem */}
        <div className="ecosystem-section reveal-item">
          <div className="subsection-header">
            <p className="sub-kicker">Architecture Stack</p>
            <h3 className="subsection-title">Technology Ecosystem</h3>
          </div>

          <div className="ecosystem-grid">
            {featured.technologyEcosystem.map((tech) => (
              <div key={tech.name} className="ecosystem-item">
                <span className="ecosystem-name">{tech.name}</span>
                <span className="ecosystem-role">{tech.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
