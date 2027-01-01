# React

My React coursework from CodeTrain Africa, from my first setup in October 2025 to managing shared data in January 2026.

**Each exercise is on its own branch.** This branch only holds the starter project, so use the links below to see the work.

> This is learning work. I have kept the code as I first wrote it, including unfinished exercises, to show my progress.

## Start here

| Project | What it shows |
|---|---|
| [Contact list with Zustand](https://github.com/bkdandzo/React/tree/React-JS-Week-Eleven-Class-Assignment) | Adding, editing and deleting contacts, with the data kept in a shared store |
| [DentaCare](https://github.com/bkdandzo/React/tree/React-JS-Week-4-Class-Exercise/DentaCare) | A clone of a dental clinic site, rebuilt from HTML into 10 React components |
| [Multi-page site](https://github.com/bkdandzo/React/tree/React-JS-Week-Eight-Class-Exercise) | Moving between pages with React Router, including a page for wrong addresses |

## My progress, week by week

| Week | Branch | What I worked on |
|---|---|---|
| 1 | [Exercise](https://github.com/bkdandzo/React/tree/Week-One-Exercise) | Setting up React with Vite and making a first edit |
| 2 | [Assignment](https://github.com/bkdandzo/React/tree/React-JS-Week-Two-Assignment) | A musical instrument shop page with Tailwind CSS |
| 3 | [Assignment](https://github.com/bkdandzo/React/tree/React-JS-Week-Three-Assignment) | Building a card from smaller components and passing in text with props |
| 4 | [Class exercise](https://github.com/bkdandzo/React/tree/React-JS-Week-4-Class-Exercise/DentaCare) | Turning my DentaCare HTML page into React components |
| 5 | [Class exercise](https://github.com/bkdandzo/React/tree/React-JS-Week-Five-Class-Exercise) | A click counter, using state |
| 5 | [Assignment](https://github.com/bkdandzo/React/tree/React-JS-Week-Five-Class-Assignment) | A form that keeps track of what the user types |
| 6 | [Class exercise](https://github.com/bkdandzo/React/tree/React-JS-Week-Six-Class-Exercise) | My first attempt at adding and listing users (unfinished) |
| 8 | [Class exercise](https://github.com/bkdandzo/React/tree/React-JS-Week-Eight-Class-Exercise) | Several pages with React Router |
| 11 | [Class exercise](https://github.com/bkdandzo/React/tree/React-JS-Week-Eleven-Class-Exercise) | A student register with a Zustand store (unfinished) |
| 11 | [Assignment](https://github.com/bkdandzo/React/tree/React-JS-Week-Eleven-Class-Assignment) | A contact list with add, edit and delete |
| Project | [LinkedIn sidebar](https://github.com/bkdandzo/React/tree/Class-Project-LinkedIn-LeftSidebar) | A clone of LinkedIn's "Add to your feed" panel |

The jump from week 6 to week 11 shows my progress best: I went from an unfinished user list to one with add, edit and delete, using a shared store. It still has a bug I have since spotted: editing a contact removes its ID, so deleting it can remove other edited contacts too.

## Built with

- React 19 and Vite
- Tailwind CSS 4
- React Router
- Zustand

Each branch uses only the tools it needs.

## Run a project on your computer

You need [Node.js](https://nodejs.org/) and [Yarn](https://classic.yarnpkg.com/). Replace `BRANCH-NAME` with the branch you want:

```bash
git clone --branch BRANCH-NAME --single-branch https://github.com/bkdandzo/React.git
cd React
yarn install
yarn dev
```

DentaCare has one extra step, explained in [its README](https://github.com/bkdandzo/React/tree/React-JS-Week-4-Class-Exercise/DentaCare).

## Author

Bless Kojo Dandzo · [GitHub](https://github.com/bkdandzo)
