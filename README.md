# Imran Hossain — Climate Leadership & Innovation Portfolio & CMS

A high-performance personal brand website and production Content Management System (CMS) designed for **Imran Hossain** — Climate Leader, President of Environmental Shapers Network (ESN), and United Nations Climate Delegate (COP27, COP28, UNGA 79).

Built in accordance with the **Complete A–Z Website Blueprint: Nature-Led Editorial Minimalism**.

---

## 🌿 1. Design Identity & Color Tokens

- **Forest Green (`#153D32` & `#0E2821`)**: Primary brand identity, editorial dark panels, authority indicators.
- **Warm Ivory (`#F5F2E9`)**: Main canvas, breathable editorial whitespace.
- **Pure White (`#FFFFFF`)**: Elevation cards, case studies, and reading containers.
- **Sage (`#B8C8B0`)**: Secondary accent, badges, and subtle borders.
- **Muted Gold (`#C7A96B`)**: Milestones, distinctions, impact numerals, and highlights.
- **Charcoal (`#26312D`)**: High-legibility body typography.
- **Typography**: 
  - Headings & Hero Titles: **DM Serif Display**
  - Navigation, Body & CMS: **Manrope**

---

## 🗺️ 2. Complete Page Architecture & Routes

| Page | URL Route | Description |
|---|---|---|
| **Home** | `/` | Editorial intro, impact metrics (16+ districts, 30k+ beneficiaries), focus areas, global representation, selected projects, awards, latest dispatches, and collaboration CTA. |
| **About Imran** | `/about` | Long-form biography, mission, vision, values, leadership philosophy, and downloadable executive profile. |
| **Experience** | `/experience` | Vertical career timeline with filter tabs (ESN, Policy, Fellowships, Consultancies), role responsibilities, and verified outcomes. |
| **Global Representation** | `/global-representation` | Detailed documentation of UNFCCC COP28 (Dubai), COP27 (Sharm el-Sheikh), UNGA 79 (New York), and UNEP INC OEWG-3 (Nairobi). |
| **Projects & Impact** | `/projects` | Case studies on Coastal Mangrove Shield, Riverine Plastic Interceptor, and Climate Shapers in Classrooms with verified metrics and partners. |
| **Awards & Fellowships** | `/awards-fellowships` | Best Innovation Award, CVF Youth Fellowship, Outstanding Environmental Champion, and evaluation criteria. |
| **Education & Training** | `/education-training` | B.Sc. in Environmental Science, dissertation thesis, and UNITAR/ADPC executive masterclasses. |
| **Leadership & Volunteering** | `/leadership-volunteering` | Volunteer for Bangladesh, Rongtuli Youth Foundation, UNICEF Youth Taskforce records. |
| **Media & Publications** | `/media-publications` | Searchable policy briefs, keynote speeches, DW interviews, and opinion editorials. |
| **Photo Gallery** | `/gallery` | Accessible documentary photo grid with categories and full-screen lightbox modal. |
| **Contact & Collaborate** | `/contact` | Validated inquiry form with categorized dispatch options, delivering directly to the CMS inbox. |
| **Admin CMS Panel** | `/admin` | Complete content studio to manage all sections, records, and inquiries live without touching code. |

---

## 🛠️ 3. The Admin CMS Dashboard (`/admin`)

The website includes an administrative dashboard that puts Imran in total control of his online presence:

1. **Dashboard Overview**: Instant bird’s-eye view of records, inquiries, and quick creation shortcuts.
2. **Page Builder**: Reorder homepage sections (up/down), customize section headings, and toggle visibility.
3. **About & Profile**: Edit headlines, bio narrative, mission, vision, and contact channels.
4. **Experience Manager**: Add new positions, update descriptions, toggle active roles, and archive records.
5. **Global Representation Manager**: Add international summits, delegation roles, dates, and negotiation highlights.
6. **Projects & Impact Manager**: Publish field case studies, enter beneficiary numbers, and highlight partners.
7. **Awards Manager**: Maintain verified distinctions, issuers, and credential links.
8. **Education & Certifications**: Update degrees, thesis topics, and professional training certificates.
9. **Media & Publications**: Publish new dispatches, policy briefs, and speeches.
10. **Documentary Gallery**: Upload and organize photography into albums.
11. **Collaboration Inbox**: Review incoming keynote and partnership requests, change status (`New`, `Read`, `Replied`, `Archived`), and manage correspondence.
12. **Settings & JSON Backup**: Toggle top announcement banner, download a full JSON snapshot of all records for backup, or restore to default verified data.

---

## 💻 4. Running Locally

The app is built with **Vite + React 19 + TypeScript + Tailwind CSS**:

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The dev server will run on `http://localhost:5173/`.
