# Christian Rivas: personal website

This is Christian Rivas's personal website. It is built with [Astro](https://astro.build) and hosted for free on GitHub Pages at https://christian-0606.github.io.

All commands below are for PowerShell, run from the project folder (`C:\dev\christian-0606.github.io`).

## Run it on your computer

1. Install the tools the project needs (only the first time, or after pulling new changes):

   ```powershell
   npm install
   ```

2. Start the preview:

   ```powershell
   npm run dev
   ```

3. Open <http://localhost:4321> in your browser. The page updates by itself when you save a file.

4. To stop it, click the PowerShell window and press `Ctrl + C`.

## Build it

```powershell
npm run build
```

This makes the finished website and puts it in the **`dist`** folder. That folder is what gets published. You don't edit anything in it. To look at the finished version locally, run `npm run preview` and open the address it prints.

## How it gets deployed

Pushing to the `main` branch publishes the site automatically through GitHub Actions (`.github/workflows/deploy.yml`). You can also publish by hand: on GitHub, open the **Actions** tab, click **Deploy to GitHub Pages**, then **Run workflow**. The site is live at https://christian-0606.github.io.


## Where the content lives

- `src/data/site.ts`: your personal info (name, tagline, bio, links, and so on).
- `src/data/projects.ts`: your projects.

Note: these files don't exist yet. They are created in later phases.

## Plan and rules

- [`SPEC.md`](SPEC.md): the full plan for the site and the task checklist.
- [`CLAUDE.md`](CLAUDE.md): the working rules Claude follows in this project.
