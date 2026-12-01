# Imran Hossain — Climate Leadership & Innovation Portfolio & CMS

A high-performance personal portfolio and local content preview designed for **Imran Hossain** — Climate Leader, President of Environmental Shapers Network (ESN), and United Nations Climate Delegate (COP27, COP28, UNGA 79).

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
| **Contact & Collaborate** | `/contact` | Direct email link for speaking, partnerships, media, and research inquiries. |
| **Admin CMS Panel** | `/admin` | Development-only content editor with browser-local storage. |

---

## 3. Editing and publishing

Open `http://127.0.0.1:5173/admin` while the development server is running. On the first visit, create a username and password. Use the same credentials on later visits, and use **Sign out** in the admin header to end your session. The account hash stays in the ignored `.portfolio-admin.local` file. Restarting the development server ends active sessions.

Edit profile content, homepage sections, impact metrics, all record collections, and site settings. Save changes to preview the draft in other tabs on the same browser origin.

In **Site Settings & Backup**, use **Publish draft** to save the public content to `src/data/published.json`. Run `npm run build` and deploy `dist` when you are ready to make it live. The public build serves published content and excludes the admin editor. Keep the published JSON with the source if builds run elsewhere.

Use the image pickers to upload JPEG, PNG, WebP, GIF, or AVIF files up to 10 MB. Save the record after the upload finishes. Uploaded files live in `public/uploads` and are copied into the production build. Keep that directory with the source and include it separately when backing up your images.

Download a backup before resetting or restoring content. The backup can include archived inquiries. Publishing excludes inquiries, and new visitor inquiries go to the address configured in Site settings.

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

Deploy the generated `dist` directory on a static host that serves directory index files. Configure the host to serve `404.html` with HTTP status 404 for unknown paths.

## 5. Deploying the showcase on Vercel

In Vercel, add a new project and import the GitHub repository
`royestheking-a11y/Imran-portfolio`. Use the repository root and the `main` branch.
The checked-in `vercel.json` sets the Vite preset, runs `npm ci` and
`npm run build`, and serves `dist`. The showcase requires no environment variables.

The public build includes HTML entry points for portfolio pages and individual
project case studies, including direct links and page-specific share metadata.
The admin editor and its sign-in, upload, and publishing endpoints run locally.
To update the showcase, publish the draft locally, commit the resulting
`src/data/published.json` and any newly referenced files in `public/uploads`,
then push to the connected branch.
