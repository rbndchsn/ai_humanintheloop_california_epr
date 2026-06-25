/* =====================================================================
   SustainableIQ — Trust Layer Demo · CONFIG
   ---------------------------------------------------------------------
   This is the ONLY file you edit to take the demo from "demo mode" to
   a live, git-committed inbox. It is served by GitHub Pages, so the
   token below is visible in page source — that is expected and safe,
   PROVIDED the token is scoped to nothing but the inbox data repo.

   The whole blast radius of an exposed token here must be:
       "edit files in one throwaway inbox repo"
   and nothing else. See docs/DEPLOY.md, Step 3.

   Until you fill these in, the form runs in DEMO MODE: it shows the
   exact JSON record it WOULD commit, and writes nothing. Safe to ship
   as-is for a visual demo.
   ===================================================================== */

window.SIQ_CONFIG = {
  // Fine-grained PAT · resource owner = the inbox repo's owner ·
  // repository access = ONLY the inbox repo · permissions = Contents: Read and write · nothing else.
  GITHUB_TOKEN: "REPLACE_WITH_FINE_GRAINED_TOKEN",

  // The SEPARATE data repo (NOT the Pages/app repo). Writes here never rebuild the site.
  DATA_REPO: "your-account/siq-demo-inbox",

  BRANCH: "main",

  // The inbox file (a JSON array). Created automatically on first write if absent.
  INBOX_FILE: "walkthrough_requests.json"
};
