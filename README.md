# Jolib

The portfolio of Jolib. We design and build websites.

One page: the logo, which changes of material, the four pieces of work in boxes, and our email.

Plain HTML, CSS and JavaScript, no libraries and no build step: serve the folder and open it.

- `index.html`, `style.css`: the page.
- `main.js`: the logo, the boxes, the note and the links.
- `scenes.js`: what moves inside each box.
- `code.js`: how one picture turns into the next one through a "Hello, world!".
- `logo/`: the logo in white, leaves, ice, stone, a balloon and fur. They are our own 3D models, rendered with Blender: `-wide` for computers, `-phone`, smaller, for phones.
- `homes/`, `hotel/`, `lamp/`: three example sites for businesses that don't exist. `rain.js`, `shutters.js` and `lamp/lamp.js` are their moving parts, shared with the front page.
- `lamp/f/`: the lamp. It's our own 3D model, rendered with Blender.
- `jolibra/`: how Jolibra works. Jolibra is real: [jolibra.com](https://jolibra.com).
- `brand/`: the logo.

## A link made for one business

Add the name to the address and the page says hi to it:

`https://levigonsales0.github.io/my-portfolio/?for=Hill%20Street%20Roofing`

## What each example shows

One idea each, on one screen, with almost no text.

- `homes/`: a builder. You travel through three houses, going in and out of their windows.
- `hotel/`: a hotel that is one window. The shutters close and open on another room; our own calendar and a booking window.
- `lamp/`: a store with one lamp. You lift the lid with your finger and the page lights up.

## Photos

Free photos from Unsplash, used now or in earlier versions of these pages.

- Home builder: Woody Kelly, Clay Banks, Karsten Winegeart, juan verdaguer aguerrebehere and, by their Unsplash names, @francotheshooter, @render_innovate3d, @lucaskphoto, @its__strange__, @natejohnston and @floschmaezz.
- Hotel: Craig Melville, Chris Leipelt, Ganapathy Kumar, ashok acharya, Clay Banks, Andreas Conrad FrontRowSociety, Natacha Missakian and, by their Unsplash names, @johnnyho_ho, @awnhien and @laurenmacneish.
- Jolibra page: Aditya Visave, Andy Vult, Chris Lawton, Clem Onojeghuo, Dan Meyers, Dev Bhattacharjee, Federica Galli, Harshit Solanki, Julius Yls, Kyle Bushnell, Lucas van Oort, Mario Mendez, Maxime Doré, Mick Haupt, Mohammed Omar Rashid, neil macc, Nicole Velasquez, Nikolay Loubet, Nikolett Emmert, Pawel Czerwinski, Rod Long, Seiji Seiji, Silas Baisch, Soumya Banerjee, Steven Russell, tayla maurici, Taylor Wright, Thom Milkovic, Vincent Branciforti and Yang.

## After a change

Raise the number in `?v=` in `index.html`, `hotel/index.html` and `lamp/index.html`, so phones that already visited the page load the new files.
