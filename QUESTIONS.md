# Portfolio Upgrade — Open Questions & Content Gaps

Please provide answers to the items below when convenient. Safe `TODO:` placeholders or fallback states are currently in place where information is missing.

1. **Contact Form Hosted Endpoint (`VITE_CONTACT_FORM_ENDPOINT`)**
   - *Where used:* [Contact.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/sections/Contact/Contact.tsx) and [.github/workflows/deploy.yml](file:///Users/aeo/StudioProjects/Personal/Portfolio/.github/workflows/deploy.yml)
   - *Current behavior:* Uses honeypot anti-spam validation and opens a pre-formatted `mailto:` draft cleanly until `VITE_CONTACT_FORM_ENDPOINT` is configured.
   - *GitHub Actions CI Setup:* Once you create a Formspree (`https://formspree.io/f/<id>`) or Web3Forms endpoint, add it in your GitHub repository under **Settings → Secrets and variables → Actions → Variables → New repository variable** with name `VITE_CONTACT_FORM_ENDPOINT` so production builds automatically embed the live form endpoint (and `.env.local` for local dev).
   - *Question:* Would you like to use **Web3Forms** or **Formspree**? Share the public endpoint or add the Actions Variable above so the contact form submits directly without opening an email client.

2. **LOTEW Repository or Case Study Link**
   - *Where used:* [projects.ts](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/data/projects.ts)
   - *Current behavior:* Previously linked generically to `https://github.com/onlykrishna`; now marked **`In development`** per audit cleanup.
   - *Question:* Do you have a public GitHub repository, demo video, or technical write-up URL for **LOTEW**? If it stays private, confirming `"In development / Private client architecture"` is accurate.

3. **Real Measurable Outcomes per Flagship Project**
   - *Where used:* [projects.ts](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/data/projects.ts) (Phase 2 project card outcomes)
   - *Current behavior:* Synthetic HUD numbers (`9.4/10`, `99.2%`, `42ms`, `28.4 tokens/sec`, etc.) have been removed from [ProjectVisual.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/components/ProjectCard/ProjectVisual.tsx).
   - *Question:* Please share **one real, verifiable outcome or scale metric** (if publicly shareable) for each flagship project:
     - **AI Launch Path (ALP):** Active candidate assessments, completion rate, or verified response throughput?
     - **AI Interview Platform (SkillJudge AI):** Screening interviews conducted, report generation time saved, or concurrent sessions?
     - **Offline AI Assistant (`local_llms`):** Tested Android hardware / quantized model size (e.g., `Qwen 2.5 1.5B Q4`) / PDF document count tested?
     - **Lollipop:** Play Store downloads, supported cities, or release version?
     - **Runmate:** Play Store downloads or concurrent active runners tested?
     - **LOTEW:** Supported Polar sensors (`H10` / `Verity Sense`) or session duration validated?

4. **Resume PDF (`public/Krishna_Maurya_Resume.pdf`)**
   - *Question:* Is [Krishna_Maurya_Resume.pdf](file:///Users/aeo/StudioProjects/Personal/Portfolio/public/Krishna_Maurya_Resume.pdf) (`106 KB`, dated Nov 2026) up to date with your Associate Software Engineer title and latest AI / Flutter projects, or would you like to replace it with an updated PDF?

5. **3D Hero Decision & Scope Notes (Phase 3 Completed)**
   - Per your Phase 3c direction, the skippable intro overlay and optional external `.glb` hero model were skipped; the site uses a single lean lazy R3F neural constellation (`InstancedMesh` + `LineSegments` + additive glow sprites) paired with your WebP portrait (`20.7 KB`).
   - Confirm whether you have any preferred preview hosting target (`Vercel` preview, `Cloudflare Pages` branch preview, or `Netlify` preview) for testing `feat/3d-portfolio` live before merging.
