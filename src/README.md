# Abdul Haleem | Portfolio

Personal portfolio of **Abdul Haleem**, a full stack developer from Hyderabad, Pakistan.

**Live site:** https://abdulhaleem.site/

## Highlights

The site is designed as a scrolling journey:

- **Night sky hero** with a moon, twinkling stars, shooting stars and a satellite
- **Moon dive** transition that opens an envelope with the About section
- **Laptop scene** with a code editor
- **Skills** drawn as a motherboard circuit
- **Rocket launch** that leads into the Projects section
- **Projects** with screenshots, live demos and code links
- **Services** and a working **contact form**
- **River footer** with flowing waves and a sailing boat
- Responsive layout with a bottom navigation bar

## Tech stack

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Lucide](https://lucide.dev/) and [React Icons](https://react-icons.github.io/react-icons/)
- [Web3Forms](https://web3forms.com/) for the contact form
- [Vercel](https://vercel.com/) for hosting

## Getting started

You need [Node.js](https://nodejs.org/) 20.19+ or 22.12+.

```bash
git clone https://github.com/abdulhaleem4722/portfolioo.git
cd portfolioo
npm install
npm run dev
```

Then open the local address shown in the terminal (usually http://localhost:5173).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check the code with Oxlint |

## Project structure

```
public/            Photo, resume and project screenshots
src/
  components/      Page sections and animations
  data/
    content.js     About, skills, projects, services and contact details
    site.js        Name, tagline and links
  App.jsx          Page layout
  index.css        Theme colors and animations
```

## Using this code

To reuse the structure for your own site:

1. Update `src/data/site.js` and `src/data/content.js`.
2. Replace `public/me.png`, `public/resume.pdf` and the images in `public/projects/`.
3. Create your own access key at [Web3Forms](https://web3forms.com/) and set `ACCESS_KEY` in `src/components/Contact.jsx`.

Please do not reuse my personal details, photo, resume or project screenshots.

## Contact

- **Email:** abdulhaleem47222@gmail.com
- **LinkedIn:** [Abdul Haleem](https://www.linkedin.com/in/abdul-haleem-bhayo-895717351)
- **GitHub:** [abdulhaleem4722](https://github.com/abdulhaleem4722)