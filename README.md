# Kiki Victoria — portfolio

An Angular portfolio for Kiki Victoria, a Software Developer and JKUAT student. The responsive site includes project cards, skills, education, experience and a contact form.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200/`. Create a production build with `npm run build`.

## Update portfolio content

- **Projects and skills:** edit `src/app/data/portfolio.data.ts`. Add project objects to `PROJECTS` with a matching image in `public/projects/`. Repository and live-demo links are optional until a project is published.
- **Contact links:** replace `CONTACT_EMAIL` and `LINKEDIN_URL` in the same data file before publishing.
- **CV:** replace `public/Kiki-Victoria-CV.txt` with an up-to-date `public/Kiki-Victoria-CV.pdf` and update the download link in `src/app/app.html`.
- **Education and experience:** update the timeline copy in `src/app/app.html` as details change.

The contact form uses a `mailto:` link to open the visitor's email app; it does not send or store submissions on a server.

