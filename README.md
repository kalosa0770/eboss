# eBOSS Systems

Enterprise technology homepage built with Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Validation

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

The homepage is in `src/components/Home.tsx`; solution and service content is in `src/components/data.ts`. The service switcher supports arrow keys, Home, and End, and motion respects the system reduced-motion preference.

The proof metrics and interactive canvas are in `src/components/Proof.tsx`. The four metric buttons support pointer and keyboard focus, and selecting one highlights a corresponding area of the network.

Inter and Manrope are bundled as open-license fallbacks. The original Nortica and Ovelion font files are not distributed in the public repository; if you have permission to use them, place them in `public/fonts/` under their existing filenames to retain the original typography locally.

Photography lives in `public/images/eboss-*.jpg` and is mapped in `src/components/data.ts`; replace those files with client-approved photography using the same names, and update the matching alt text if the subject changes. The current images are Unsplash placeholders: [about](https://images.unsplash.com/photo-1519389950473-47ba0277781c), [network](https://images.unsplash.com/photo-1544197150-b99a580bb7a8), [security](https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5), [access](https://images.unsplash.com/photo-1558002038-1055907df827), [backup](https://images.unsplash.com/photo-1562408590-e32931084e23), [support](https://images.unsplash.com/photo-1497366754035-f200968a6e72), [documents](https://images.unsplash.com/photo-1460925895917-afdab827c52f), [queue](https://images.unsplash.com/photo-1556742049-0cfed4f6a45d), [infrastructure](https://images.unsplash.com/photo-1558494949-ef010cbdcc31), [retail](https://images.unsplash.com/photo-1441986300917-64674bd600d8), [cards](https://images.unsplash.com/photo-1556742212-5b321f3c261b).
