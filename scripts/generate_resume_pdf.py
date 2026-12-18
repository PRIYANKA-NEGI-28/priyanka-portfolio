"""
Generates a clean, well-typeset one-page PDF resume at `public/resume/Priyanka_Negi_Resume.pdf`
featuring VESH (first) and JanSetu Multiverse (second), verified to fit on 1 A4 page.
"""

import os
from pypdf import PdfReader
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, Table, TableStyle

OUT_DIR = "public/resume"
OUT_PDF = os.path.join(OUT_DIR, "Priyanka_Negi_Resume.pdf")
os.makedirs(OUT_DIR, exist_ok=True)

MAROON = HexColor("#4A080F")
WINE = HexColor("#8F1728")
CHARCOAL = HexColor("#2A0509")
BORDER = HexColor("#C4777D")
MUTED_TEXT = HexColor("#5C4346")

doc = SimpleDocTemplate(
    OUT_PDF,
    pagesize=A4,
    leftMargin=42,
    rightMargin=42,
    topMargin=34,
    bottomMargin=32,
    title="Priyanka Negi - Resume",
    author="Priyanka Negi",
)

name_style = ParagraphStyle(
    "Name",
    fontName="Helvetica-Bold",
    fontSize=20.5,
    leading=24,
    textColor=MAROON,
    spaceAfter=2,
)
sub_style = ParagraphStyle(
    "Sub",
    fontName="Helvetica",
    fontSize=10,
    leading=13,
    textColor=WINE,
    spaceAfter=5,
)
contact_style = ParagraphStyle(
    "Contact",
    fontName="Helvetica",
    fontSize=8.8,
    leading=12,
    textColor=MUTED_TEXT,
    spaceAfter=9,
)
sec_style = ParagraphStyle(
    "Section",
    fontName="Helvetica-Bold",
    fontSize=9.2,
    leading=12,
    textColor=MAROON,
    spaceBefore=8,
    spaceAfter=3,
)
body_style = ParagraphStyle(
    "Body",
    fontName="Helvetica",
    fontSize=9.2,
    leading=13.2,
    textColor=CHARCOAL,
    spaceAfter=3,
)
bold_title = ParagraphStyle(
    "BoldTitle",
    fontName="Helvetica-Bold",
    fontSize=9.8,
    leading=13,
    textColor=CHARCOAL,
    spaceBefore=3,
)
meta_style = ParagraphStyle(
    "Meta",
    fontName="Helvetica-Oblique",
    fontSize=8.7,
    leading=12,
    textColor=MUTED_TEXT,
    spaceAfter=3,
)
bullet_style = ParagraphStyle(
    "Bullet",
    fontName="Helvetica",
    fontSize=9.0,
    leading=12.8,
    leftIndent=11,
    bulletIndent=2,
    textColor=CHARCOAL,
    spaceAfter=2.2,
)

story = []

story.append(Paragraph("PRIYANKA NEGI", name_style))
story.append(
    Paragraph(
        "Computer Science &amp; Engineering Undergraduate (Artificial Intelligence &amp; Machine Learning)",
        sub_style,
    )
)
story.append(
    Paragraph(
        'priyankaviveknegi@gmail.com &nbsp;|&nbsp; '
        '<a href="https://github.com/PRIYANKA-NEGI-28" color="#4A080F">github.com/PRIYANKA-NEGI-28</a> &nbsp;|&nbsp; '
        '<a href="https://www.linkedin.com/in/priyanka-negi-bb4a48380/" color="#4A080F">linkedin.com/in/priyanka-negi-bb4a48380</a>',
        contact_style,
    )
)
story.append(HRFlowable(width="100%", thickness=1, color=BORDER, spaceBefore=0, spaceAfter=6))

# Profile Summary
story.append(Paragraph("PROFILE", sec_style))
story.append(
    Paragraph(
        "Computer Science student specializing in Artificial Intelligence and Machine Learning. "
        "Interested in exploring how technology, creativity, and intelligent systems come together to solve meaningful problems "
        "across AI product development, full-stack web engineering, and human-centered UI/UX design.",
        body_style,
    )
)

# Education
story.append(Paragraph("EDUCATION", sec_style))
story.append(HRFlowable(width="100%", thickness=0.5, color=BORDER, spaceBefore=0, spaceAfter=5))
edu_table = Table(
    [
        [
            Paragraph("<b>B.Tech – Computer Science and Engineering (AI &amp; ML)</b>", body_style),
            Paragraph("Expected May 2029", meta_style),
        ],
        [
            Paragraph(
                "MIRAI School of Technology &middot; Hi-Tech Institute of Engineering<br/>"
                "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
                body_style,
            ),
            Paragraph("", meta_style),
        ],
    ],
    colWidths=[375, 136],
)
edu_table.setStyle(
    TableStyle(
        [
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("ALIGN", (1, 0), (1, -1), "RIGHT"),
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 1),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
        ]
    )
)
story.append(edu_table)

# Projects (1. VESH, 2. JanSetu Multiverse)
story.append(Paragraph("PROJECTS", sec_style))
story.append(HRFlowable(width="100%", thickness=0.5, color=BORDER, spaceBefore=0, spaceAfter=5))

# 1. VESH
story.append(
    Paragraph(
        "VESH &mdash; AI-Powered Personal Wardrobe &amp; Styling Assistant (AI | FashionTech | Full Stack)",
        bold_title,
    )
)
story.append(
    Paragraph(
        "Independent Developer &mdash; Product Design, UI/UX, Frontend, Backend &amp; AI Integration "
        "(React, Python, FastAPI, Gemini AI, MongoDB)",
        meta_style,
    )
)
for pt in [
    "Built an AI-powered fashion platform for automated clothing recognition, digital wardrobe organisation, and saved looks management.",
    "Integrated Gemini AI with a Python &amp; FastAPI backend and MongoDB to deliver personalised, culture-aware outfit combinations, with weather-based styling automation planned.",
]:
    story.append(Paragraph(f"&bull; {pt}", bullet_style))

story.append(Spacer(1, 4))

# 2. JanSetu Multiverse
story.append(Paragraph("JanSetu Multiverse &mdash; Civic Technology | AI | IoT", bold_title))
story.append(
    Paragraph(
        'Snapdragon Multiverse Hackathon, Qualcomm, Noida (24-Hour Hackathon) &nbsp;|&nbsp; '
        '<a href="https://github.com/PRIYANKA-NEGI-28/JANSETU-MULTIVERSE" color="#4A080F">GitHub Repository</a>',
        meta_style,
    )
)
for pt in [
    "Designed and built a civic issue reporting and public grievance management solution focused on bridging citizen reports and municipal visibility.",
    "Implemented a live geospatial mapping concept with Leaflet Maps alongside Qualcomm AI Hub, Sarvam AI, Arduino UNO, IoT sensors, and CodeMate AI.",
]:
    story.append(Paragraph(f"&bull; {pt}", bullet_style))

# Technical Skills
story.append(Paragraph("SKILLS &amp; TECHNOLOGY", sec_style))
story.append(HRFlowable(width="100%", thickness=0.5, color=BORDER, spaceBefore=0, spaceAfter=5))

skills_rows = [
    ["Frontend:", "HTML5, CSS3, JavaScript, React.js, React Router"],
    ["Backend & APIs:", "Python, FastAPI, Node.js, Express.js"],
    ["Database:", "MongoDB, Mongoose"],
    ["Tools:", "Git, GitHub, Postman, VS Code"],
    ["AI & Emerging Tech:", "Gemini AI, Generative AI, Retrieval-Augmented Generation (RAG), Prompt Engineering, AI Tools"],
    ["Design:", "UI/UX Design, Visual Design, User Experience"],
]
for cat, items in skills_rows:
    story.append(Paragraph(f"<b>{cat}</b> {items}", body_style))

# Areas of Interest
story.append(Paragraph("AREAS OF INTEREST", sec_style))
story.append(HRFlowable(width="100%", thickness=0.5, color=BORDER, spaceBefore=0, spaceAfter=5))
story.append(
    Paragraph(
        "Artificial Intelligence &amp; Generative AI &middot; AI Product Development &middot; "
        "UI/UX &amp; Product Design &middot; Data Analysis &middot; Emerging Technologies &middot; Creative Problem Solving",
        body_style,
    )
)

doc.build(story)
reader = PdfReader(OUT_PDF)
print(f"Generated {OUT_PDF} ({len(reader.pages)} page)")
assert len(reader.pages) == 1, f"Expected 1 page, got {len(reader.pages)}"
