# Spy UI – Minimalist Developer Portfolio

A sanitized adaptation of [Dillion Verma’s MIT-licensed Magic UI portfolio](https://github.com/magicuidesign/portfolio). This standalone showcase preserves the original layout and Spy UI modifications, with fictional sample data and newly drawn neutral placeholder assets. It is not an exclusive Spy UI invention.

[Live Spy UI template](https://spyui.online/templates/yugha-portfolio) · [Original public preview](https://yugha-demo-portfolio.vercel.app/)

![Rendered sanitized desktop preview](preview-loaded.png)

![Rendered project section with original illustrations](preview-projects-loaded.png)

![Rendered sanitized mobile preview](preview-mobile-loaded.png)

## Run locally

Clone the public repository and start the app:

```bash
git clone https://github.com/spyui-library/yugha-portfolio.git
cd yugha-portfolio
pnpm install --frozen-lockfile
pnpm dev
```

Then use the local address shown by Next.js. Use `pnpm build` for production. Edit `src/data/resume.tsx` and add original posts under `content/`. Replace the example.com URL and neutral images with your own.

## License

MIT for the source code, preserving upstream copyright notices; see LICENSE and NOTICE. The original personal media, brand logos, project screenshots, unverified bundled fonts and private data are not included. No trademark rights are implied. Dependencies have their own licenses.
