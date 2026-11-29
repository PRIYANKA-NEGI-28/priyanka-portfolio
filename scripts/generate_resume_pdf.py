"""
Generates a clean, well-typeset one-page PDF resume at `public/resume/Priyanka_Negi_Resume.pdf`
using strictly verified user information (zero fabricated items).
Priyanka can replace `public/resume/Priyanka_Negi_Resume.pdf` anytime with her own PDF.
"""

import os
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, Table, TableStyle

OUT_DIR = "public/resume"
OUT_PDF = os.path.join(OUT_DIR, "Priyanka_Negi_Resume.pdf")
os.makedirs(OUT_DIR, exist_ok=True)

MAROON = HexColor("#4A101F")
MUTED_RED = HexColor("#762A3A")
CHARCOAL = HexColor("#302722")
DUSTY = HexColor("#D6B9B4")
MUTED_TEXT = HexColor("#5C4F49")

doc = SimpleDocTemplate(
    OUT_PDF,
    pagesize=A4,
    leftMargin=44,
    rightMargin=44,
    topMargin=40,
    bottomMargin=38,
    title="Priyanka Negi - Resume",
    author="Priyanka Negi",
)

name_style = ParagraphStyle(
    "Name",
    fontName="Helvetica-Bold",
    fontSize=22,
    leading=26,
    textColor=MAROON,
    spaceAfter=3,
)
sub_style = ParagraphStyle(
    "Sub",
    fontName="Helvetica",
    fontSize=10.5,
    leading=14,
    textColor=MUTED_RED,
    spaceAfter=6,
)
contact_style = ParagraphStyle(
    "Contact",
    fontName="Helvetica",
    fontSize=9,
    leading=13,
    textColor=MUTED_TEXT,
    spaceAfter=12,
)
sec_style = ParagraphStyle(
    "Section",
    fontName="Helvetica-Bold",
    fontSize=9.5,
    leading=13,
    textColor=MAROON,
    spaceBefore=10,
    spaceAfter=4,
)
body_style = ParagraphStyle(
    "Body",
    fontName="Helvetica",
    fontSize=9.6,
    leading=14.2,
    textColor=CHARCOAL,
    spaceAfter=4,
)
bold_title = ParagraphStyle(
    "BoldTitle",
    fontName="Helvetica-Bold",
    fontSize=10.2,
    leading=14,
    textColor=CHARCOAL,
)
meta_style = ParagraphStyle(
    "Meta",
    fontName="Helvetica-Oblique",
    fontSize=9,
    leading=13,
    textColor=MUTED_TEXT,
    spaceAfter=4,
)
bullet_style = ParagraphStyle(
    "Bullet",
    fontName="Helvetica",
    fontSize=9.4,
    leading=13.8,
    leftIndent=12,
    bulletIndent=2,
    textColor=CHARCOAL,
    spaceAfter=3,
)

story = []

story.append(Paragraph("PRIYANKA NEGI", name_style))
story.append(Paragraph("Computer Science &amp; Engineering Undergraduate (Artificial Intelligence &amp; Machine Learning)", sub_style))
story.append(
    Paragraph(
        'priyankaviveknegi@gmail.com &nbsp;|&nbsp; '
        '<a href="https://github.com/PRIYANKA-NEGI-28" color="#4A101F">github.com/PRIYANKA-NEGI-28</a> &nbsp;|&nbsp; '
        '<a href="https://www.linkedin.com/in/priyanka-negi-bb4a48380/" color="#4A101F">linkedin.com/in/priyanka-negi-bb4a48380</a>',
        contact_style,
    )
)
story.append(HRFlowable(width="100%", thickness=1, color=DUSTY, spaceBefore=0, spaceAfter=8))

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
story.append(HRFlowable(width="100%", thickness=0.5, color=DUSTY, spaceBefore=0, spaceAfter=6))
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
    colWidths=[370, 137],
)
edu_table.setStyle(
    TableStyle(
        [
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("ALIGN", (1, 0), (1, -1), "RIGHT"),
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 1),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
        ]
    )
)
story.append(edu_table)

# Featured Project
story.append(Paragraph("FEATURED PROJECT", sec_style))
story.append(HRFlowable(width="100%", thickness=0.5, color=DUSTY, spaceBefore=0, spaceAfter=6))
story.append(Paragraph("JanSetu Multiverse &mdash; Civic Technology | AI | IoT", bold_title))
story.append(
    Paragraph(
        'Snapdragon Multiverse Hackathon, Qualcomm, Noida (24-Hour Hackathon) &nbsp;|&nbsp; '
        '<a href="https://github.com/PRIYANKA-NEGI-28/JANSETU-MULTIVERSE" color="#4A101F">GitHub Repository</a>',
        meta_style,
    )
)
for pt in [
    "Designed and built a civic issue reporting and public grievance management solution focused on bridging citizen reports and municipal visibility.",
    "Implemented a live geospatial mapping concept with Leaflet Maps to plot geo-tagged civic complaints and IoT sensor alerts for clear spatial awareness.",
    "Integrated Qualcomm AI Hub, Sarvam AI, Arduino UNO, IoT sensors, and CodeMate AI within a cohesive 24-hour hackathon workflow.",
]:
    story.append(Paragraph(f"&bull; {pt}", bullet_style))

# Technical Skills
story.append(Paragraph("SKILLS &amp; TECHNOLOGY", sec_style))
story.append(HRFlowable(width="100%", thickness=0.5, color=DUSTY, spaceBefore=0, spaceAfter=6))

skills_rows = [
    ["Frontend:", "HTML5, CSS3, JavaScript, React.js, React Router"],
    ["Backend:", "Node.js, Express.js"],
    ["Database:", "MongoDB, Mongoose"],
    ["Programming:", "Python"],
    ["Tools:", "Git, GitHub, Postman, VS Code"],
    ["AI & Emerging Tech:", "Generative AI, Retrieval-Augmented Generation (RAG), Prompt Engineering, AI Tools"],
    ["Design:", "UI/UX Design, Visual Design, User Experience"],
]
for cat, items in skills_rows:
    story.append(Paragraph(f"<b>{cat}</b> {items}", body_style))

# Areas of Interest
story.append(Paragraph("AREAS OF INTEREST", sec_style))
story.append(HRFlowable(width="100%", thickness=0.5, color=DUSTY, spaceBefore=0, spaceAfter=6))
story.append(
    Paragraph(
        "Artificial Intelligence &amp; Generative AI &middot; AI Product Development &middot; "
        "UI/UX &amp; Product Design &middot; Data Analysis &middot; Emerging Technologies &middot; Creative Problem Solving",
        body_style,
    )
)

doc.build(story)
print(f"Generated {OUT_PDF}")
