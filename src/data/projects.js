/**
 * Editable projects configuration.
 * Add your live Vercel URL to `links.vercel` whenever ready — the UI updates automatically.
 */
export const projectsData = {
  eyebrow: '03 / Featured Project',
  sectionTitle: 'Featured Project',
  sectionLead:
    'Combining civic technology, edge AI, and spatial mapping to make public grievance reporting clearer and more responsive.',

  featured: {
    id: 'jansetu-multiverse',
    title: 'JanSetu Multiverse',
    categories: ['Civic Technology', 'AI', 'IoT'],
    categoryLabel: 'Civic Technology | AI | IoT',
    event: 'Snapdragon Multiverse Hackathon, Qualcomm, Noida',
    duration: '24-hour hackathon',
    focus: 'Improving civic issue reporting and public grievance management.',

    // Editable official project links — paste your Vercel URL inside `vercel` anytime:
    links: {
      github: 'https://github.com/PRIYANKA-NEGI-28/JANSETU-MULTIVERSE',
      vercel: '', // <-- Paste your Vercel deployment link here (e.g. 'https://jansetu-multiverse.vercel.app')
    },

    problemStatement:
      'Citizens often face high friction when reporting everyday civic issues—ranging from fragmented portals and language barriers to a lack of spatial context—leaving municipal teams with unstructured, duplicate, or hard-to-locate grievances.',

    proposedSolution:
      'JanSetu Multiverse connects citizen-submitted reports with automated AI assistance and IoT environmental triggers on a unified geospatial platform, helping bridge communication between residents and civic authorities.',

    mappingConcept: {
      title: 'Geospatial Mapping Concept',
      summary:
        'At the core of JanSetu Multiverse is a live civic map built with Leaflet Maps that plots every reported issue and IoT sensor alert as a geo-tagged coordinate pin.',
      highlights: [
        {
          label: 'Spatial Pinning',
          detail:
            'Converts citizen reports and Arduino sensor readings into precise latitude-longitude markers for immediate location clarity.',
        },
        {
          label: 'Regional Clustering',
          detail:
            'Groups nearby grievances on the interactive map so recurring neighborhood bottlenecks are visible at a glance.',
        },
        {
          label: 'Transparent Status Layers',
          detail:
            'Distinguishes newly reported, verified, and in-progress civic issues directly on the map interface.',
        },
      ],
    },

    workflow: [
      {
        step: '01',
        title: 'Capture & Sense',
        description:
          'Issues are logged either by citizens through an accessible multilingual interface powered by Sarvam AI or detected via Arduino UNO & IoT sensors.',
      },
      {
        step: '02',
        title: 'AI Understanding & Categorization',
        description:
          'Qualcomm AI Hub and language models structure incoming inputs, extract issue type and context, and organize grievance details.',
      },
      {
        step: '03',
        title: 'Live Leaflet Geo-Mapping',
        description:
          'Structured reports are plotted onto interactive Leaflet Maps with exact location pins so civic hotspots are spatially mapped.',
      },
      {
        step: '04',
        title: 'Grievance Tracking & Action',
        description:
          'Public grievances are surfaced in a clean dashboard workflow for clear visibility, prioritization, and status tracking.',
      },
    ],

    myContribution:
      'Contributed to conceptualizing the civic grievance architecture, designing the user-facing reporting and interactive map experience, and connecting the frontend interface with the AI and IoT workflow during the 24-hour hackathon sprint.',

    designProcess:
      'Started by mapping the friction points citizens encounter while filing public complaints, then structured a low-step reporting flow paired with a map-first interface—prioritizing legibility, calm visual hierarchy, and clear spatial feedback.',

    technologyEcosystem: [
      {
        name: 'Qualcomm AI Hub',
        role: 'On-device & edge AI model integration',
      },
      {
        name: 'Sarvam AI',
        role: 'Multilingual Indian language accessibility',
      },
      {
        name: 'Arduino UNO',
        role: 'Microcontroller hardware prototyping',
      },
      {
        name: 'Leaflet Maps',
        role: 'Interactive geospatial issue mapping',
      },
      {
        name: 'Sensors and IoT',
        role: 'Automated physical civic-issue detection',
      },
      {
        name: 'CodeMate AI',
        role: 'AI-assisted rapid engineering & debugging',
      },
    ],
  },
};
