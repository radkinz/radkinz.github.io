# River Adkins · Robotics portfolio

[radkinz.com](https://radkinz.com) is my Astro portfolio. It covers robotics research, control experiments, and hardware projects from MIT.

## Spring 2026

- [Mobile manipulation thesis](https://radkinz.com/projects/mobile-manipulation-thesis/) — How a simulated robot divided a reach between its base and arm.
- [Payload transport](https://radkinz.com/projects/nonlinear-load-transport/) — A four-controller braking comparison with a sliding load.
- [Co-manipulation with Juan Alvarez](https://radkinz.com/projects/emotion-guided-co-manipulation/) — A synthetic example of an adaptive robot partner.

## Local development

Use Node.js 22 LTS and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Run `npm run build` to generate the static site in dist/ and `npm run preview` to inspect the production build locally.

## Editing the site

The homepage and /projects/ share src/components/Projects.astro. Edit src/data/spring.js to change the three research summaries, plot values and source links. The routes in src/pages/projects/[slug].astro use that same data. Keep the HRI example synthetic and exclude study records and recordings.

The three spring project cards use MuJoCo simulation renders in public/simulations. Keep each GIF and its reduced-motion JPEG together, named after the project slug. The reach uses the Spot model from [MuJoCo Menagerie](https://github.com/google-deepmind/mujoco_menagerie/tree/affef0836947b64cc06c4ab1cbf0152835693374/boston_dynamics_spot). The HRI scene uses the project's low-cost robot arms and synthetic input. Only rendered previews are included.
