# Project memory

## Product intent & audience

- Corporate website for Udomsub High Power Co., Ltd. (อุดมทรัพย์ ไฮ พาวเวอร์ จำกัด), an electrical contractor in Phuket, Thailand.
- Services: HV/LV electrical system installation (poles, lines, grid extension), transformer sales/installation/maintenance/repair, MDB cabinet assembly, electricity application/permit filing (PEA liaison).
- Audience: local customers, developers, businesses needing electrical contracting; contact-first intent (phone/LINE, email, Facebook).
- Contact data: addresses in Chalong (64/66) and Srisoonthorn, Thalang (185/11); phones/LINE 094-251-2517, 099-306-5445; email udomsub.highpower@gmail.com; FB page link.
- Site pages built: Home, Services, Portfolio (with lightbox image viewing), About, Contact; mobile menu; CTAs for call/email/Facebook.

## Brand personality & voice

- Professional, trustworthy, industrial contractor feel — emphasizes safety, expertise, real on-site work.
- Bilingual context: company name in Thai and English; user communicates in Thai.

## Visual design & UX direction

- Palette derived from logo: navy/dark blue base, electric blue accent, orange highlight.
- Uses real company job-site photos and logo rather than stock imagery.
- Tailwind + lucide-react icons; JSX with `@/` alias per template conventions.
- Responsive (mobile-first behavior), image lightbox for portfolio, prominent contact CTAs.
- Tab title and favicon updated to company branding (not template defaults).

## Decisions, constraints & rationale

- Framework: Vite + React (per project setup).
- Replaced default template landing page entirely with company site structure.
- Build/type-check verified passing before delivery.
- Portfolio lightbox chosen so customers can inspect real work photos.

## Open questions & assumptions

- Which of the two addresses is the primary/official one (both exist in source data).
- No explicit service pricing, hours, or service-area boundaries provided — assumed Phuket-wide.
- Portfolio gallery content may need updating with more/organized project photos and captions.