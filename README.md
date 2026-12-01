<h2 align="center">
  Portfolio Website<br/>
  <a href="https://personal-portfolio-2psm.onrender.com/" target="_blank">rajesh.tech</a>
</h2>
<div align="center">
  <h1>Desktop view</h1>
  <img alt="Demo" src="./Images/desktop.png" />
  <h1>Mobile view</h1>
  <img alt="Demo" src="./Images/mobile.png" />
</div>

<br/>

<center>

[![forthebadge](https://forthebadge.com/images/badges/built-with-love.svg)](https://forthebadge.com) &nbsp;
[![forthebadge](https://forthebadge.com/images/badges/made-with-javascript.svg)](https://forthebadge.com) &nbsp;
[![forthebadge](https://forthebadge.com/images/badges/open-source.svg)](https://forthebadge.com) &nbsp;
</center>

<h3 align="center">
    🔹
    <a href="https://github.com/devrajeshkumar/personal-portfolio/issues">Report Bug</a> &nbsp; &nbsp;
    🔹
    <a href="https://github.com/devrajeshkumar/personal-portfolio/issues">Request Feature</a>
</h3>

## Built With

My personal portfolio <a href="https://personal-portfolio-2psm.onrender.com" target="_blank">rajesh.tech</a> which features some of my github projects as well as my resume and technical skills.<br/>

This project was built using these technologies.

- React.js (Create React App)
- React Router
- React-Bootstrap and Bootstrap 5
- CSS3 with theme tokens
- react-icons
- typewriter-effect
- react-pdf (resume viewer)
- VsCode
- Render

## Features

**📖 Multi-Page Layout**: Home, About, Projects, Experience and Resume.

**🏠 Bento-style hero**: a modern landing section with a typing intro and quick links.

**🌗 Dark and light theme**: a sun/moon toggle in the navbar. The choice is saved in local storage, and the first visit follows the system preference.

**🗂 Projects grid**: live demo and source links for each project.

**📄 Resume page**: view the resume in the browser, with a download link.

**📱 Fully Responsive**

## Getting Started

Clone down this repository. You will need `node.js` and `git` installed globally on your machine.

## 🛠 Installation and Setup Instructions

1. Installation: `npm install`

2. In the project directory, you can run: `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.
The page will reload if you make edits.

## Usage Instructions

Most of your content lives in `src/data/portfolio.js`. It holds the profile, experience, education, projects and resume details, and each page reads from it. Edit that file to update the site.

Components are in `/src/components/`. Theme colours are CSS variables in `src/style.css`, in the `:root, [data-theme='dark']` and `[data-theme='light']` blocks.

To change the resume, replace `src/Assets/RAJESH_NITP.pdf`.
