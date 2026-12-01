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

In **Site Settings & Backup**, use **Publish draft** to save the public content to `src/data/published.json`. Run `npm run build` and deploy `dist` when you are ready to make it live. Keep the published JSON with the source if builds run elsewhere. The hosted admin can also publish directly using Vercel Blob.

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

The deployment source is the `main` branch of
[`royestheking-a11y/Imran-portfolio`](https://github.com/royestheking-a11y/Imran-portfolio).
The existing `imranhossainn.vercel.app` project was connected to a different
repository, `rizqaratech/imranhossain`. Redeploying its old Git commit will not
pick up this version.

- **From the Vercel dashboard:** Import the portfolio repository or connect it
  to the existing project under **Settings → Git**. Select `main` for Production
  and leave **Root Directory** at the repository root.
- **Keep the existing Git connection and domain:** Check out this repository
  and run `npx vercel link --project imranhossain --scope rizqs-projects-25b94b8e`
  from its root. After completing the hosted admin setup below, run
  `npx vercel deploy --prod`.

The checked-in `vercel.json` sets the Vite preset, runs `npm ci` and
`npm run build`, and serves `dist` together with the `api/portfolio.ts`
Vercel Function. Deploy the source repository, since a deployment of the
`dist` folder by itself cannot run the admin API. The public showcase can
run before hosted admin configuration is complete.

### Hosted admin setup

1. In the Vercel project’s **Storage** settings, create and connect a **Private Blob** store to **Production**. This supplies `BLOB_READ_WRITE_TOKEN`. Keep preview deployments on a separate store or leave editing disabled there.
2. Under **Settings → Environment Variables**, add these server-side values for **Production**:
   - `PORTFOLIO_ADMIN_USERNAME` (for example, `imran-admin`).
   - `PORTFOLIO_ADMIN_PASSWORD` (use a fresh, randomly generated password of at least 16 characters).
   - `PORTFOLIO_SESSION_SECRET` (use a separate random value of at least 32 characters, for example generated with `openssl rand -hex 32`).
3. Deploy the updated `main` branch to **Production**, then open `/admin` on the deployed domain and sign in with the new hosted credentials.
4. Verify that `/__portfolio/auth/session` returns HTTP 200 and shows `"needsSetup": false` when signed out. Then use **Publish Draft** under **Site Settings & Backup** to update the live site without a new deployment.

Hosted drafts are saved in the current browser until published. Published content and uploaded images persist in Vercel Blob. Hosted uploads accept images up to 4 MB. After importing a local backup, commit any referenced local images to `public/uploads` or re-upload them through the hosted editor. The inquiry archive stays in the browser.
