# Portfolio Upgrade — Open Questions & Content Gaps

Please provide answers to the items below when convenient. Safe `TODO:` placeholders or fallback states are currently in place where information is missing.

1. **Contact Form Hosted Endpoint (`VITE_CONTACT_FORM_ENDPOINT`)**
   - *Where used:* [Contact.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/sections/Contact/Contact.tsx)
   - *Current behavior:* Uses honeypot anti-spam validation and opens a pre-formatted `mailto:` draft until `VITE_CONTACT_FORM_ENDPOINT` is provided.
   - *Question:* Would you like to use **Web3Forms** (`https://api.web3forms.com/submit` + public access key) or **Formspree** (`https://formspree.io/f/<id>`)? Paste the endpoint or public form key so direct submissions deliver to your inbox without opening an email client.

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

5. **3D Hero Element Preference (Phase 3)**
   - *Question:* Beyond the R3F neural-network constellation + scroll-driven cluster morphing, do you want a subtle low-poly 3D glass smartphone / neural node centerpiece wireframe (no heavy `.glb` asset bloat), or keep the clean geometric constellation + your real portrait?
