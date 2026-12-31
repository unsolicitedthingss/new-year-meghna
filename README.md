# For Meghna 💗 New Year 2027

## Run it on your computer
Install Node.js 22 or newer, then in this folder:

    npm install
    npm run dev        # open the printed link
    npm run build      # production build into dist/
    npm run preview    # test that build

To test a repository path: `BASE_PATH=/new-year-meghna/ npm run build && BASE_PATH=/new-year-meghna/ npm run preview` (macOS/Linux).

## Your letter
Replace everything in `public/letter.md`. Markdown and emojis work. On GitHub: open the file, click the pencil, paste, **Commit changes**.

## Publish: with Git
1. On github.com choose **New repository** (for example `new-year-meghna`), with no README.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Run:

        git init
        git add .
        git commit -m "New Year surprise for Meghna"
        git branch -M main
        git remote add origin https://github.com/USERNAME/new-year-meghna.git
        git push -u origin main

## Publish: web browser only
1. Create the repository and set the Pages source as above.
2. Choose **Add file → Upload files**, drag in everything inside this folder (not node_modules or dist), and commit.
3. Hidden folders are often skipped. If `.github/workflows/deploy.yml` is missing, choose **Add file → Create new file**, type that full path as the name, and paste the file's contents.

## Go live
Open the **Actions** tab (enable workflows if asked), choose **Deploy to GitHub Pages**, then **Run workflow**. The link appears in the finished run and under **Settings → Pages**.
It looks like `https://USERNAME.github.io/new-year-meghna/`. A repository named `USERNAME.github.io` publishes at the root.

Every later commit to `main` republishes automatically. If your branch has another name, edit `branches` in the workflow.

## Privacy
The published site and letter are **public**: anyone with the link can read them. Don't include private details.
