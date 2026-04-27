# portfolio

Personal Portfolio Website (VLSI / Embedded Focus)

Create a fully responsive, modern personal portfolio website for an Electronics & Telecommunications Engineer specializing in VLSI, FPGA, and Embedded Systems.

The website must be clean, recruiter-focused, and technically structured, not a generic portfolio.

🔹 Core Technical Requirements
Use Flexbox for ALL layouts (strict requirement; avoid CSS Grid unless absolutely necessary)
Fully responsive (desktop, tablet, mobile)
Use component-based architecture
Maintain consistent spacing, alignment, and hierarchy
No fixed heights — all sections must be content-driven (auto-adjusting)
Use semantic HTML
Ensure smooth UX with subtle transitions
🔹 Tech Stack
Framework: React or Next.js
Styling: Tailwind CSS (preferred) or clean CSS modules
Animations: optional but minimal (e.g., Framer Motion)
🔹 Navigation Structure

Navbar (fixed or sticky):

Home
Education
Projects
Experience
Contact
🔹 Home Page

Include:

Name: Kushaan Bhat
Title: Electronics Engineer | VLSI | FPGA | Embedded Systems
Short professional summary
Skills (grouped):
RTL Design, FPGA, RISC-V, AXI DMA
Verilog, SystemVerilog, HLS, C, Python
CTA buttons:
View Projects
Download Resume
GitHub + LinkedIn

Layout:

Flex-based hero section (text + optional illustration/image)
Clean alignment and spacing
🔹 Education Page

Display:

B.Tech (EXTC, Hons. AIML), K J Somaiya Institute of Technology
CGPA: 9.09
Duration: 2021–2025

Include certifications section:

Machine Learning – Stanford
C-Based VLSI – IIT-G
RTL to GDS – IIIT-D
HLS for FPGA
Linux – IIT-B

Use card-based flex layout

🔹 Experience Page

Use vertical timeline (flex-based):

Electronics Engineer – Senergy Intellution Pvt. Ltd. (2026–Present)
RISC-V Developer – VLSI System Design (2024)

Each entry:

Role
Organization
Key responsibilities (bullet points)
🔹 Projects Page (Main Listing)
Display projects as flex cards
Each card includes:
Title
Short description
Tech stack
Clicking a card → opens dedicated project page

Projects:

Hardware Accelerator for Object Detection
RISC-V Processor (Single Cycle)
SDRAM Controller
FIR Filter (4-tap pipelined)
Sobel Filter (HLS)
Brain Stroke Detection (CNN)
🔥 Project Detail Page (CRITICAL SECTION)

This must strictly follow a flexbox-based two-column layout.

🔸 Layout Structure

Main container:

display: flex
Left column (≈65–70% width)
Right column (≈30–35% width)
Gap between columns
🔸 Left Column (Primary Content)

Stack vertically using flex column:

About Project
Description of Project
Code Snippet Section

Requirements:

Each section is a card
No fixed height — expand based on content
Code block:
Syntax highlighting
Scrollable horizontally
Monospace font
Optional expand/collapse
🔸 Right Column (Secondary Content)

Stack vertically:

Diagram (Schematic / Architecture)
Timing Diagram (if applicable)
Result / Output
GitHub Repository Link (button)

Requirements:

Images must be responsive
Maintain aspect ratio
Cards align perfectly with left column visually
🔸 Card Design Rules
Padding inside each card
Subtle border or shadow
Clear section headings
Uniform spacing between cards
Consistent typography
🔸 Responsiveness (STRICT)

On smaller screens:

Switch to single column layout
Order MUST be:
About Project
Description
Diagram
Timing Diagram
Result
Code Snippet
GitHub Link
🔸 Behavior Rules
Layout must adapt dynamically to content size
No overflow breaking layout
Maintain alignment even with uneven content lengths
🔹 Contact Page

Include:

Email
Phone
GitHub
LinkedIn
Contact form (Name, Email, Message)

Use flex layout for alignment

🔹 UI/UX Guidelines
Dark theme preferred
Minimal color palette (tech-focused)
Avoid clutter
Maintain strong visual hierarchy
Use icons where appropriate
Smooth hover effects (buttons/cards)
🔹 Quality Constraints (VERY IMPORTANT)
Do NOT generate generic portfolio layout
Do NOT use rigid or fixed-height components
Do NOT break responsiveness
Ensure clean engineering-style presentation
Code should be modular and production-ready
Maintain consistent spacing system
🔥 Final Instruction

The output must look like a serious hardware engineer’s portfolio, showcasing RTL design, FPGA systems, and architecture-level thinking, not a generic frontend showcase.

The Projects Detail Page layout is the highest priority and must strictly follow the defined flex structure and responsiveness rules.

---
Made by [Mini App Factory](https://github.com/Aditya190803/mini-app-factory)