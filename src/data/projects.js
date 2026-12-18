/**
 * Editable projects configuration.
 * Ordered with VESH first (01) and JanSetu Multiverse second (02).
 * Add or update `links.github` or `links.vercel` anytime — the UI updates automatically.
 */
export const projectsData = {
  eyebrow: '03 / Selected Projects',
  sectionTitle: 'Featured Work',
  sectionLead:
    'Swipe left or use the card controls to explore projects across AI-Powered FashionTech and Civic AI & IoT.',

  projects: [
    {
      id: 'vesh-ai-wardrobe',
      number: '01',
      type: 'vesh',
      title: 'VESH',
      subtitle: 'AI-Powered Personal Wardrobe & Styling Assistant',
      categoryLabel: 'AI | FashionTech | Full Stack Development',
      metaStrip: [
        { label: 'Category', value: 'AI / FashionTech / Full Stack Development' },
        {
          label: 'My Role',
          value:
            'Independent Developer — Product Design, UI/UX, Frontend, Backend and AI Integration',
        },
        {
          label: 'Core Technologies',
          value: 'React · Python · FastAPI · Gemini AI · MongoDB',
        },
      ],
      // Editable links — paste VESH GitHub or live URL here anytime:
      links: {
        github: '',
        vercel: '',
      },
      overview:
        'VESH is an AI-powered fashion platform designed to transform how people manage their wardrobes and choose outfits. It uses AI to recognise and categorise clothing, generate personalised outfit combinations, and provide intelligent styling recommendations based on individual preferences.',
      keyHighlights: [
        'Automated clothing recognition and wardrobe organisation.',
        'AI-generated outfit combinations.',
        'Personalised styling preferences.',
        'Culture-aware outfit recommendations.',
        'Saved looks and digital wardrobe management.',
        'Planned weather-based styling automation.',
      ],
      roleDetails:
        'Independent Developer — owning end-to-end Product Design, UI/UX architecture, React frontend interface, Python & FastAPI backend services, MongoDB wardrobe persistence, and Gemini AI styling integration.',
      technologyEcosystem: [
        { name: 'React', role: 'Interactive digital wardrobe & styling UI' },
        { name: 'Python', role: 'Core AI logic & backend orchestration' },
        { name: 'FastAPI', role: 'High-performance REST API & inference routes' },
        { name: 'Gemini AI', role: 'Clothing recognition & culture-aware outfit pairing' },
        { name: 'MongoDB', role: 'Wardrobe items, preferences & saved looks storage' },
      ],
    },

    {
      id: 'jansetu-multiverse',
      number: '02',
      type: 'jansetu',
      title: 'JanSetu Multiverse',
      subtitle: 'Civic Issue Reporting & Public Grievance Platform',
      categoryLabel: 'Civic Technology | AI | IoT',
      metaStrip: [
        { label: 'Event', value: 'Snapdragon Multiverse Hackathon, Qualcomm, Noida' },
        { label: 'Duration', value: '24-hour hackathon' },
        {
          label: 'Project Focus',
          value: 'Improving civic issue reporting and public grievance management.',
        },
      ],
      links: {
        github: 'https://github.com/PRIYANKA-NEGI-28/JANSETU-MULTIVERSE',
        vercel: '', // <-- Paste your JanSetu Vercel link here anytime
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
        { name: 'Qualcomm AI Hub', role: 'On-device & edge AI model integration' },
        { name: 'Sarvam AI', role: 'Multilingual Indian language accessibility' },
        { name: 'Arduino UNO', role: 'Microcontroller hardware prototyping' },
        { name: 'Leaflet Maps', role: 'Interactive geospatial issue mapping' },
        { name: 'Sensors and IoT', role: 'Automated physical civic-issue detection' },
        { name: 'CodeMate AI', role: 'AI-assisted rapid engineering & debugging' },
      ],
    },
  ],
};
