import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, HRFlowable
)

def create_portfolio_pdf(output_paths):
    for out_path in output_paths:
        os.makedirs(os.path.dirname(out_path), exist_ok=True)

    doc = SimpleDocTemplate(
        output_paths[0],
        pagesize=letter,
        rightMargin=40,
        leftMargin=40,
        topMargin=40,
        bottomMargin=40
    )

    styles = getSampleStyleSheet()
    
    # Custom styles
    primary_color = colors.HexColor("#4f46e5")
    dark_bg = colors.HexColor("#0f172a")
    heading_color = colors.HexColor("#0f172a")
    text_color = colors.HexColor("#334155")
    accent_blue = colors.HexColor("#2563eb")
    accent_green = colors.HexColor("#059669")
    gray_sub = colors.HexColor("#64748b")
    card_bg = colors.HexColor("#f8fafc")
    border_color = colors.HexColor("#e2e8f0")

    title_style = ParagraphStyle(
        'MainTitle',
        parent=styles['Heading1'],
        fontSize=24,
        leading=28,
        textColor=heading_color,
        fontName='Helvetica-Bold'
    )

    subtitle_style = ParagraphStyle(
        'Subtitle',
        parent=styles['Normal'],
        fontSize=12,
        leading=16,
        textColor=primary_color,
        fontName='Helvetica-Bold'
    )

    section_heading = ParagraphStyle(
        'SectionHeading',
        parent=styles['Heading2'],
        fontSize=13,
        leading=17,
        textColor=primary_color,
        fontName='Helvetica-Bold',
        spaceBefore=10,
        spaceAfter=6
    )

    body_style = ParagraphStyle(
        'BodyDark',
        parent=styles['Normal'],
        fontSize=9.5,
        leading=14,
        textColor=text_color,
        fontName='Helvetica'
    )

    card_title_style = ParagraphStyle(
        'CardTitle',
        parent=styles['Normal'],
        fontSize=10.5,
        leading=14,
        textColor=heading_color,
        fontName='Helvetica-Bold'
    )

    badge_style = ParagraphStyle(
        'ScoreBadge',
        parent=styles['Normal'],
        fontSize=8.5,
        leading=11,
        textColor=accent_green,
        fontName='Helvetica-Bold'
    )

    meta_style = ParagraphStyle(
        'MetaText',
        parent=styles['Normal'],
        fontSize=8.5,
        leading=12,
        textColor=gray_sub,
        fontName='Helvetica'
    )

    story = []

    # ==================== HEADER SECTION ====================
    header_data = [
        [
            Paragraph("<b>RAHUL KUMAR</b>", title_style),
            Paragraph("<b>PORTFOLIO & PROFILE</b><br/><font color='#64748b'>Full-Stack & Python Developer</font>", ParagraphStyle('RightMeta', parent=styles['Normal'], fontSize=9, leading=12, alignment=2, textColor=primary_color))
        ]
    ]
    t_header = Table(header_data, colWidths=[340, 190])
    t_header.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(t_header)

    story.append(Spacer(1, 4))
    story.append(Paragraph("B.Tech Computer Science & Engineering • Lovely Professional University (LPU), Punjab", subtitle_style))
    story.append(Spacer(1, 4))

    contact_text = (
        "<b>Email:</b> kumarrahul19648@gmail.com &nbsp;|&nbsp; "
        "<b>GitHub:</b> github.com/rahulkumar &nbsp;|&nbsp; "
        "<b>LinkedIn:</b> linkedin.com/in/rahulkumar &nbsp;|&nbsp; "
        "<b>Location:</b> Punjab / Bihar, India"
    )
    story.append(Paragraph(contact_text, meta_style))
    story.append(Spacer(1, 8))
    story.append(HRFlowable(width="100%", thickness=1.5, color=primary_color, spaceAfter=8))

    # ==================== EXECUTIVE SUMMARY ====================
    story.append(Paragraph("EXECUTIVE SUMMARY", section_heading))
    summary_text = (
        "Dedicated and analytically rigorous <b>Computer Science Undergraduate</b> at Lovely Professional University (8.2 CGPA) "
        "with strong foundational mastery in data structures, algorithms, automated test engineering, and full-stack software development. "
        "Proficient in Python, C/C++, React 18, Node.js, Express, and SQLite. Experienced in building production-ready web platforms, "
        "automation verification engines, and Generative AI prompt workflows with verified certifications."
    )
    story.append(Paragraph(summary_text, body_style))
    story.append(Spacer(1, 8))

    # ==================== ACADEMIC QUALIFICATIONS ====================
    story.append(Paragraph("ACADEMIC QUALIFICATIONS & EDUCATION", section_heading))
    
    edu_data = [
        [
            Paragraph("<b>B.Tech in Computer Science & Engineering</b><br/><font color='#64748b'>Lovely Professional University (LPU), Punjab</font>", card_title_style),
            Paragraph("<b>CGPA: 8.2 / 10</b><br/><font color='#64748b'>2025 — 2029</font>", ParagraphStyle('ScoreR', parent=badge_style, alignment=2))
        ],
        [
            Paragraph("• Core Disciplines: Data Structures, Object-Oriented Programming (C++/Python), Database Systems, Web Architectures.<br/>• Focus Areas: System Design, Automated Test Verification, Generative AI integration.", meta_style),
            ""
        ],
        [
            Paragraph("<b>Class 12th — Senior Secondary (Science)</b><br/><font color='#64748b'>R M College, Saharsa, Bihar</font>", card_title_style),
            Paragraph("<b>90% Distinction (92% Math)</b><br/><font color='#64748b'>2022 — 2024</font>", ParagraphStyle('ScoreR2', parent=badge_style, alignment=2, textColor=accent_blue))
        ],
        [
            Paragraph("• Graduated with high merit in Science stream; cultivated strong mathematical and logical reasoning foundations.", meta_style),
            ""
        ],
        [
            Paragraph("<b>Class 10th — Secondary School</b><br/><font color='#64748b'>Kiran Public School, Madhepura, Bihar</font>", card_title_style),
            Paragraph("<b>89.2% Score</b><br/><font color='#64748b'>2021 — 2022</font>", ParagraphStyle('ScoreR3', parent=badge_style, alignment=2, textColor=gray_sub))
        ]
    ]

    t_edu = Table(edu_data, colWidths=[380, 150])
    t_edu.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), card_bg),
        ('BOX', (0,0), (-1,-1), 1, border_color),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('SPAN', (0, 1), (1, 1)),
        ('SPAN', (0, 3), (1, 3)),
        ('LINEBELOW', (0, 1), (-1, 1), 0.5, border_color),
        ('LINEBELOW', (0, 3), (-1, 3), 0.5, border_color),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(t_edu)
    story.append(Spacer(1, 8))

    # ==================== TECHNICAL SKILLS MATRIX ====================
    story.append(Paragraph("TECHNICAL SKILLS & COMPETENCIES", section_heading))
    skills_data = [
        [Paragraph("<b>Programming Languages:</b>", card_title_style), Paragraph("Python, C, C++, JavaScript (ES6+), SQL, HTML5, CSS3", body_style)],
        [Paragraph("<b>Frameworks & Web:</b>", card_title_style), Paragraph("React 18, Node.js, Express.js, REST APIs, JSON Store, SQLite", body_style)],
        [Paragraph("<b>Automation & Tools:</b>", card_title_style), Paragraph("Automation Testing, Quality Assurance, Selenium, Git, GitHub, Vite", body_style)],
        [Paragraph("<b>AI & Core Concepts:</b>", card_title_style), Paragraph("Generative AI, GPT-4 Prompt Engineering, Data Structures, OOP, Mathematics (92%)", body_style)],
    ]
    t_skills = Table(skills_data, colWidths=[150, 380])
    t_skills.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#f1f5f9")),
        ('BOX', (0,0), (-1,-1), 1, border_color),
        ('INNERGRID', (0,0), (-1,-1), 0.5, border_color),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(t_skills)
    story.append(Spacer(1, 8))

    # ==================== FEATURED PROJECTS ====================
    story.append(Paragraph("FEATURED SYSTEMS & PROJECTS", section_heading))

    projects = [
        {
            "title": "1. Fire Automation Testing System",
            "tech": "Python, Automated QA, Safety Logic, Test Suite",
            "metric": "Dec 2025 • Automated Validation",
            "desc": "Engineered an automated script-driven verification framework simulating multi-zone sensor triggers, timing thresholds, and validation pipelines for industrial safety compliance without human hazard risk."
        },
        {
            "title": "2. Full-Stack Interactive React & Node Portfolio",
            "tech": "React 18, Node.js, Express REST API, SQLite, Lenis Motion",
            "metric": "Dec 2025 • Production Architecture",
            "desc": "Architected a high-performance personal portfolio featuring 4-slide presentation mode, dynamic visitor telemetry, persistent SQLite/JSON database inquiry storage, and custom physics animations."
        },
        {
            "title": "3. Python Arithmetic Computation Engine",
            "tech": "Python, GUI Interface, Computational Logic, Error Handling",
            "metric": "Oct 2025 • Arithmetic Utility",
            "desc": "Implemented a calculation engine with precision operator parsing, robust input sanitization, error boundaries, and instant feedback GUI."
        },
        {
            "title": "4. Generative AI & Prompt Automation Workflows",
            "tech": "GPT-4, Generative AI, Python API, Automated Code Synthesis",
            "metric": "Nov 2025 • 32 Hours Certified",
            "desc": "Applied state-of-the-art LLM prompt chaining and automated context templates to accelerate software generation and documentation pipelines."
        }
    ]

    for p in projects:
        p_table_data = [
            [
                Paragraph(f"<b>{p['title']}</b>", card_title_style),
                Paragraph(f"<font color='#4f46e5'><b>{p['metric']}</b></font>", ParagraphStyle('PMetric', parent=meta_style, alignment=2))
            ],
            [
                Paragraph(f"<b>Stack:</b> {p['tech']}<br/>{p['desc']}", body_style),
                ""
            ]
        ]
        t_proj = Table(p_table_data, colWidths=[380, 150])
        t_proj.setStyle(TableStyle([
            ('BACKGROUND', (0,0), (-1,-1), card_bg),
            ('BOX', (0,0), (-1,-1), 0.75, border_color),
            ('SPAN', (0, 1), (1, 1)),
            ('TOPPADDING', (0,0), (-1,-1), 4),
            ('BOTTOMPADDING', (0,0), (-1,-1), 4),
            ('LEFTPADDING', (0,0), (-1,-1), 8),
            ('RIGHTPADDING', (0,0), (-1,-1), 8),
        ]))
        story.append(t_proj)
        story.append(Spacer(1, 4))

    story.append(Spacer(1, 6))

    # ==================== CERTIFICATIONS & CREDENTIALS ====================
    story.append(Paragraph("VERIFIED INDUSTRY CERTIFICATIONS", section_heading))

    certs_data = [
        [
            Paragraph("<b>Certificate of Appreciation — Computer Programming (150 Hours)</b><br/><font color='#64748b'>iamneo (An NIIT Venture) • LPU Punjab</font>", card_title_style),
            Paragraph("<b>21 May 2026</b><br/><font color='#059669'>150 Hours Verified</font>", ParagraphStyle('CDate', parent=meta_style, alignment=2))
        ],
        [
            Paragraph("• Awarded for completing 150 hours of intensive programming and data structures mastery.", meta_style),
            ""
        ],
        [
            Paragraph("<b>Introduction to Generative AI with ChatGPT</b><br/><font color='#64748b'>LinkedIn Learning</font>", card_title_style),
            Paragraph("<b>Nov 10, 2025</b><br/><font color='#2563eb'>32 Hours Verified</font>", ParagraphStyle('CDate2', parent=meta_style, alignment=2))
        ],
        [
            Paragraph("• Certified in Prompt Engineering, GPT-4 application architectures, and AI-assisted workflows.", meta_style),
            ""
        ]
    ]

    t_certs = Table(certs_data, colWidths=[380, 150])
    t_certs.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), card_bg),
        ('BOX', (0,0), (-1,-1), 0.75, border_color),
        ('SPAN', (0, 1), (1, 1)),
        ('SPAN', (0, 3), (1, 3)),
        ('LINEBELOW', (0, 1), (-1, 1), 0.5, border_color),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(t_certs)

    # Build PDF
    doc.build(story)

    # Copy to all target output paths
    with open(output_paths[0], 'rb') as f:
        pdf_bytes = f.read()

    for p in output_paths[1:]:
        with open(p, 'wb') as f:
            f.write(pdf_bytes)

    print(f"[SUCCESS] Portfolio PDF created ({len(pdf_bytes)} bytes) at:")
    for p in output_paths:
        print(f"  -> {p}")

if __name__ == '__main__':
    targets = [
        r'c:\PORTFOLIO\public\assets\rahul_kumar_portfolio.pdf',
        r'c:\PORTFOLIO\assets\rahul_kumar_portfolio.pdf',
        r'c:\PORTFOLIO\dist\assets\rahul_kumar_portfolio.pdf'
    ]
    create_portfolio_pdf(targets)
