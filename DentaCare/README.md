# DentaCare

A clone of a dental clinic website, which I built while learning React at CodeTrain Africa.

I first built the page as a [single HTML file](https://github.com/bkdandzo/DentaCare), then rebuilt it here as a React app split into components.

> This is a learning project. The clinic, doctors and reviews are sample content, and the original design is not mine.
>
> It is one of my early React projects. I have kept the code as I first wrote it, to show my progress.

## What's on the page

| Component | What it shows |
|---|---|
| `Navbar` | Site navigation |
| `Hero` | Opening banner and headline |
| `Services` | Emergency contact, opening hours and a booking form |
| `Servicesoffered` | The treatments on offer |
| `Doctors` | The dental team |
| `Testimonials` | Patient reviews |
| `Blog` | Latest articles |
| `Questions` | Frequently asked questions that open and close |
| `Contact` | Contact form and clinic details |
| `Footer` | Quick links and services |

`src/App.jsx` puts the components together in page order.

## Built with

- React 19
- Vite
- Tailwind CSS 4
- Font Awesome icons

## Run it on your computer

You need [Node.js](https://nodejs.org/) and [Yarn](https://classic.yarnpkg.com/).

```bash
git clone --branch React-JS-Week-4-Class-Exercise --single-branch https://github.com/bkdandzo/React.git
cd React
yarn install
cd DentaCare
yarn install
yarn dev
```

You need both installs: Tailwind CSS is listed in the main folder's `package.json`, and everything else is in `DentaCare`.

## What I practised

- Turning one long HTML page into smaller React components
- Importing components and putting them together in `App.jsx`
- Styling with Tailwind CSS utility classes
- Setting up a React project with Vite

## Current limitations

- The forms are for display only and don't send or save anything.
- The layout is designed for desktop and isn't adapted for phones yet.
- The footer links are placeholders.

## What I would do differently now

- Make the layout responsive
- Replace repeated cards with reusable components that take props
- Use `className` instead of `class` in every component
- Add form validation and more descriptive image text

## Author

Bless Kojo Dandzo · [GitHub](https://github.com/bkdandzo)
