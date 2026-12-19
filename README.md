# BloomCraft

A digital flower studio built with React, Vite, Tailwind CSS and Lucide icons. Arrange a personalized virtual bouquet, select flowers and containers, customize ribbons and notes, compose gifts from moods and occasions, preview the recipient experience, and export or share a creation.

**Live project:** https://wardasanam.github.io/bloomcraft/

## Development

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
npm run build
```

The app runs in the browser. Shared bouquet links use compressed URL data; collection and media storage are local to the browser. Optional hosted media and scheduled email delivery require a separately configured backend API. No backend or API credentials are included in this repository. Browser audio and microphone features may require user interaction or permission.

## Deployment

The GitHub Pages workflow builds the Vite app and publishes the generated static files.
