# Independent AI Fighter hosting

Public URL: https://oddbout.com/creator.html
Homepage: https://oddbout.com/
Game URL: https://oddbout.com/fighter.html

The site root serves the homepage directly from `index.html`, without changing
the browser address. Public navigation and canonical metadata use `/`. Existing
`league.html` serves the same homepage and normalizes its address to `/` without
a reload, preserving language and anchors even with a cached former root redirect. Legacy root
creator parameters and handoff hashes still open `creator.html`; public homepage
anchors (`#main`, `#fighters`, `#match`, `#join`) and campaign tags remain on the homepage. The build
replaces the game's public `404.html` with an AI Fighter page that links home.
Validator health: https://ai-fighter-validator.onrender.com/health

## Select the static host

`scripts/site-publication.mjs` owns the deployment provider for the site and immutable
creator kits. `ODDBOUT_SITE_PROVIDER` selects `github-pages` (default) or
`cloudflare-pages`. Both publish the same verified `codex/creator-pages` Git tree.
The game build, full-gate requirement, engine checks and canonical `oddbout.com`
addresses remain unchanged. Backend services are independent of this selection.

The publisher reads only deployment keys from this repository's ignored `.env`.
Set `ODDBOUT_DEPLOY_ENV_FILE` to load a different private file. Shell/CI settings
take precedence. These settings and credentials never enter the frontend build.

```dotenv
ODDBOUT_SITE_PROVIDER=cloudflare-pages
CLOUDFLARE_ACCOUNT_ID=<account ID>
ODDBOUT_CLOUDFLARE_PROJECT=oddbout
ODDBOUT_CLOUDFLARE_BRANCH=main
```

Create a Cloudflare Pages Direct Upload project with production branch `main`.
Use the repository's pinned Wrangler with `wrangler login --scopes account:read
user:read pages:write`, or provide a scoped `CLOUDFLARE_API_TOKEN` in the private
environment for CI. Do not include any deployment credentials in `VITE_` variables.

Before changing DNS, run `npm run site:republish -- <current-publication-sha> --preview`.
The publisher extracts Git bytes without newline conversion, verifies the sealed game,
restores immutable kits, checks the 20,000-file and 25-MiB-per-file limits, and uploads
to the separate `hosting-migration` branch. It verifies the returned deployment's
commit, project and environment, then compares the live entry/asset/kit bytes.
Only Cloudflare's same-origin `.html` canonical redirects are allowed.
The upload refuses executable or routing controls from the sealed artifact (`_worker.js`, `functions`, `_redirects`, `_routes.json`). `_headers` passes only
when it is exactly the ChatGPT game-entry rules that `scripts/chatgpt-embed-site.mjs` generates from `deploy/creator-site.json`;
with no `chatgptEmbed` setting those rules deny framing of `/embed/chatgpt`.
After checking the artifact, the Cloudflare publisher adds the repository's Pages Function for `/api/*`.
The function uses the shared public GET handler. Pages serves the homepage and other static routes directly.
The publisher verifies all three public reads on the deployment URL. Verify them again on the custom domain after changing DNS.

**`/app-ads.txt`.** AdMob reads the apps' seller list from the site root. When the build ships no `app-ads.txt`, the publisher uploads a
copy of its `ads.txt` under that name, so the account row has one source. After the upload it checks the served bytes on the deployment URL.

<a id="site-redirects"></a>**Site redirects.** The publisher writes `_redirects` itself, never from the artifact. It always keeps
`/index.html /league 302` while the build has the Fight Club folder. It adds the reviewed table
`deploy/site-redirects.json` (`scripts/site-redirects.mjs`), which holds permanent moves of site pages (`from`, `to`, status 301 or 308).
A rule is active only when the build publishes `to` and no longer publishes `from`. While the old page is still published and the
target is not, the rule waits, so the table may merge before or after the game commit that moves the page. Both published, or neither,
stops the publication. An `.html` source is redirected in both spellings (`/x.html` and `/x`). `to` is the clean address, because Pages
answers `.html` with a second redirect. After the upload the publisher requests every active source with `?lang=ko` on the deployment URL.
Each must answer with its status, its target and the same query. If production lacks a rule and this machine has no preview
record for it, the publisher uploads the prepared archive to preview first. It records the rule only after preview verifies
the deployment marker, public API, redirects, and site and kit bytes. It then checks that the publication branch still points
to the same SHA and uploads the same files to production. A failed preview stops the command before production.
The record lives in `~/.local/state/oddbout/redirect-previews.json`. Set `ODDBOUT_REDIRECT_PREVIEWS` to change its path.
Use `--preview-first` to require a fresh preview even when the rules already have evidence. Use `--preview` with
`npm run site:republish -- <publication sha>` to verify preview without uploading to production.
The default branch named by `ODDBOUT_CLOUDFLARE_BRANCH` must match the project's
production branch; deployment metadata validation rejects a mismatch.

Associate `oddbout.com` in the Pages custom-domain settings and switch the site's DNS
only after preview validation. Keep existing mail, MCP, broadcast and verification
records. Apex domains require an active Cloudflare DNS zone; follow the DNSSEC
sequence in [MCP-GATEWAY](MCP-GATEWAY.md) if nameservers have not migrated.
An environment change selects the upload target; **it does not switch DNS**.
After DNS migration, `npm run site:republish -- <current-publication-sha>` publishes
production and additionally verifies `oddbout.com`. Normal future deployments still
use the game's `npm run publish:fighter`; additive kits use their existing publisher. Now that `oddbout.com` is on Cloudflare
Pages, run that publisher with the same provider settings, which the game keeps in
`kaito_web/deploy/oddbout-site-publication.json` (no secret: the login is Wrangler's or `CLOUDFLARE_API_TOKEN`). Left on the
`github-pages` default it refuses with `site-provider-mismatch` before writing anything.
Recovery never rebuilds or bypasses validation. No provider fallback is automatic.
After a failure following the Git push, recover the same SHA with
`npm run site:republish -- <publication sha> --preview-first`. The logs report archive preparation, artifact checks, upload and
verification separately as `publication-timing` entries in milliseconds.

To roll back, select `github-pages`, republish the reviewed tree, verify it on GitHub,
and restore the recorded site DNS targets. Keep the other provider available until
production checks pass. Never claim production migration from preview success alone.

## GitHub Pages publication

GitHub Pages serves the verified files in `codex/creator-pages` through the manual
`Publish verified Pages` workflow (`.github/workflows/pages.yml`). The Pages setting
uses `build_type: workflow`; the `github-pages` environment permits `main`.
The publisher dispatches the full pushed SHA after checking the artifact. A local
operator uses their authenticated `gh`; an unattended publisher needs an
`AI_FIGHTER_PAGES_TOKEN` with Actions write and Pages read access to this repository.
The token is an environment variable or Actions secret, never a repository file.
`scripts/pages-publication.mjs` is shared by whole-site and additive kit publication.

The workflow uses Node 24 Actions and uploads one tar artifact with upload-artifact
v7. It calls the supported Pages REST API through github-script v9. The deployment
client checks the current branch SHA, uses an OIDC token, bounds status polling to
10 minutes, cancels its own failed request, and verifies the live files afterward.
This avoids the Node 20 upload action in GitHub's generated legacy workflow and
the deprecated built-in `punycode` dependency still bundled in deploy-pages v5.0.1.
Do not suppress deprecation warnings or use a longer timeout to hide stalled sync.

Recovery of an already verified publication does not need a new game build: dispatch
`pages.yml` on `main` with `pages_sha` set to the full current publication commit.
The workflow refuses a SHA that is no longer the publication branch head.

GitHub Pages serves the `codex/creator-pages` branch of this public repository.
The branch contains both built pages, the original public assets and license
notices, and `.nojekyll`. GitHub performs its Pages publication; source tests
and the page build run locally. The game's runtime no longer uses FindThem.

The original source remains `kaito_web/creator.html`, `fighter.html` and `src/`
in `jeonghwanko/oddbout`. Build that source into a new empty directory:

```sh
node scripts/build-creator-site.mjs /path/to/oddbout/kaito_web output/creator-site-new
```

The migration build used source commit `7e7fd491b56c3fcbd82ddc08c73c9a0e39a38f96`.

Public build settings are in `deploy/creator-site.json`. The builder does not
read the source checkout's environment files. It includes only the publishable
Supabase key, copies the public assets, and checks the deployed asset paths.
The standalone build replaces the legacy creator origin and rejects bundles
containing the old host. Existing source checkout files are not edited.
The builder does not read the game's `vite.config.ts`. It loads the game's own
plugin lists when the source has them: `tools/ai-fighter/site-build-plugins.mjs`
(plugins that shape the shipped bundle, such as the sound registry without its
source records) and `tools/ai-fighter/bout-share-pages.mjs`. Older sources build without them.
The game's updates plugin also emits `updates-manifest.json`, listing its static
landing/detail pages and official artwork. `scripts/site-updates.mjs` validates
that optional output; the sitemap must list its pages and publication
checks cover every listed page, image and linked stylesheet. Older revisions
without the landing page remain buildable; partial updates output fails validation.
Publish the resulting files to the existing Pages branch after local review.

The existing Supabase project `ztfxxhtmtrvxvuxlqmgz` continues to own login,
registered fighters, storage, and API operations. Its Auth redirect allowlist
includes `https://jeonghwanko.github.io/oddbout-starter/creator.html**`
so English and Korean Google login return URLs work. Existing redirect entries
remain available. No service key belongs in the website.

Dot's default one-use sign-in links now target the Pages URL. The former
`https://rupin.pryzm.gg/creator.html` remains an explicitly allowed legacy target.

## Free validation service

The MCP gateway can run independently on Cloudflare with Render retained as the
origin fallback. Source, deployment prerequisites, DNSSEC migration and rollback:
[MCP-GATEWAY](MCP-GATEWAY.md). Code availability alone does not indicate that DNS
or the production route has been switched.

Render service `ai-fighter-validator` (`srv-dbbohr8m7kps73flja7g`) uses the Free
instance in Singapore, with no payment card added. It deploys the
`main` branch. Auto-deploy is off; deploy reviewed commits
manually. `render.yaml` records the configuration.

- Build: `npm ci --omit=dev`
- Start: `node worker/server.mjs`
- Health path: `/health`
- Environment: `NODE_VERSION=22.22.2`, `AI_FIGHTER_PROJECT_URL`,
  `AI_FIGHTER_WORKER_TOKEN`, `AI_FIGHTER_WAKE_TOKEN`

The worker key can claim validation jobs and finish leased jobs; it is not a
Supabase service-role key. Its hash is registered as `render-free validator`.
The current key expires **2027-01-18 UTC**. Rotate it in `af_workers` and Render's
environment before expiry. Keep values out of source, logs and website files.
A rejected key shows as `queue.status: "credential-rejected"` in `/health` and as a
`worker-credential-rejected` log line. `/health` itself stays 200 because this instance
also serves the MCP gateway; watch the `queue` field, not the HTTP status.

Every API answer of 500 or more writes one JSON line to stderr (`logFailure` in `api/http.mjs`, 2026-11-03): the
`ai-fighter` and `ai-fighter-mcp` function logs in Supabase, and the Render log for the routes the worker serves.
Search for `"stage":"api-failure"`. The line names the route family (`scope`), method, path, status and the code the
caller got, and what failed: the error's name and message, and for a database failure the Postgres code and hint
behind the route's `…-unavailable` code. It never holds the query string, headers, body or Postgres `details`, which can
carry tokens or row values. A 4xx is the caller's and writes nothing.

The cloud MCP (`ai-fighter-mcp`) writes one `"stage":"mcp-call"` line per tool call (`logCall` in `mcp/cloud.mjs`,
2026-11-03): the tool, edition, the OAuth client id, the `MCP-Protocol-Version` the client sent, a `requestId`, the time
taken, `ok` and the result's `code`. Never its arguments, token, account or URLs. A call that failed on the server's side (a
bug, or a 5xx with the database or arena error behind it) goes to stderr with the same `error` and `stack` fields as
`api-failure`; the rest go to stdout. The mcp.oddbout.com gateway makes the `requestId` for each call, passes it to the
function as `x-request-id` and returns it to the client in the same header. The function carries it to its in-process API
calls, so an `api-failure` line from a tool's call has the same `requestId`. Each call has a 25-second budget from its
arrival (`CALL_BUDGET_MS`): `enter_cup` and `get_hosted_fighter` stop waiting by then and say what to read next, and every
database or Storage call ends by 15 seconds (`timedFetch`). The gateway waits up to 45 seconds for the answer's headers.
Since 2026-11-05 every MCP request (a POST at an MCP address — `/mcp`, `/signin` or `/claude` — whatever its outcome, a
refused browser origin's 403 included) also writes one `{"mcp":1,…}` line to stdout: `route` (`mcp`, `signin` or `claude`:
/mcp and /signin are both the full edition), `edition`, JSON-RPC `method` (null when the body was refused or never read),
`tool` (tools/call only), `compact` (ChatGPT's short text, told from the body, so ChatGPT's refused sign-ins are tagged too),
the HTTP `status`, the answer's `bytes` and `ms`. A POST to an unknown path (404) is at no MCP address and writes none. It
names no token, account, argument or URL; it is how the hosts' polling and result sizes are read.

Startup runs the real child-process WebP validator against the existing
geometric test fixture. Health is available only after it passes. No fighter
registration or gameplay approval is created by this readiness check.

`20261021090001_ai_fighter_worker_dispatch.sql` installs a private dispatch
function and submission trigger. Supabase Vault stores
`ai_fighter_worker_url` (the Render `/wake` URL) and `ai_fighter_wake_token`.
Supabase Cron checks pending work each minute, and pg_net sends authenticated
requests only for queued work or an expired validation lease. An empty queue
sends no keep-alive. A failed trigger does not roll back a submission.
Render handles one validator job at a time; Supabase retains the durable queue,
asset storage and results across restarts.
A job handed back after an infrastructure failure (a download, the deadline, a
crashed check) is claimed again only after a wait: 15 s, doubling up to two
minutes, and a finished job starts it over (`createBackoff`,
`worker/leased-jobs.mjs`, 2026-11-05). The wake its own hand-back sends does not
cut the wait short. Ten hand-backs, the limit that rejects a package as
`worker-infrastructure-limit`, now take about fourteen minutes instead of
seconds.
Hosted pg_net keeps its own PUBLIC grants despite attempted revokes by postgres.
The signed-dispatch migration therefore sends a timestamp and HMAC valid for
three minutes, rather than putting the durable wake key in pg_net's queue.
Render rejects invalid/expired signatures. Replaying a valid signature can only
wake the existing durable queue; it cannot create jobs or choose packages.

The same worker drains a second queue: profile sets (2026-10-31,
`worker/profile-sets.mjs`). When no package is waiting it claims a submitted set,
decodes its front painting in a child process (`worker/profile-set-check.mjs`),
stores the derived card and face under the lease and finishes it for the
operator's review. A set with an expression sheet (2026-11-03) has the sheet
decoded too and its arena copy (1152 × 768, `sheet`) stored beside them; only a
0.2.0 validator may pass such a set
(`20261103100000_oddbout_profile_set_expressions.sql`). Deploy in this order:
the migration, Render, the creator site (its review card shows the sheet before
an operator approves one), `ai-fighter`, then `ai-fighter-mcp` (it runs its own
copy of the API: before `ai-fighter` it takes sheets the validator's claim cannot
sign), then the generation hosts. A sheet that fails the check is left out
(`sheetErrors`); the front's set passes without it. `20261031100100_oddbout_profile_set_dispatch.sql` makes the
same wake function and cron fire for queued sets.

Free instances sleep after inactivity; the first subsequent submission can
take an extra minute or longer. Render's free quota and Supabase Free quotas
still apply. See [Render Free](https://render.com/docs/free) and
[Supabase scheduling](https://supabase.com/docs/guides/functions/schedule-functions).

## Cutover verification (2026-10-21 KST)

- Pages commit `80d1612` built successfully; creator links to the independent game.
- Browser character selection and practice fight loaded with no console errors.
- Render commit `8770138`: real fixture validation passed in 7.190 seconds.
- HTTPS health returned 200; direct durable-key wake returned 401; signed wake
  returned 202. Supabase pg_net also received 202, and Render logged an idle queue.
- Dispatch permission, pending/expired-lease, worker concurrency, validation and
  creator-handoff tests passed. No new fighter was submitted for this migration.
- FindThem's `ai-fighter-worker.service` is stopped and disabled; its worker key
  (`findthem-prod systemd`) is disabled. Existing registered packages remain intact.

For rollback, deploy a previous reviewed Render commit. Do not silently restore
the old FindThem dependency. The source changes are tracked in PR #1 while
the Pages deployment branch contains the live built files.

## Founding League recruitment

`league.html` is the English recruitment page. The creator homepage links to it,
and its application links return to `creator.html?lang=en&apply=founding-league`.
The existing authenticated invitation request stores the introduction with a
`[Founding League]` prefix inside its existing note limit. Google sign-in retains
only this known campaign parameter and the selected language. Existing pending
requests can be updated; existing invitations are not automatically league entries.

The page uses existing arena character art as labelled examples. Cohort dates and
the proposed match format are plans, not a live tournament or remaining-seat counter.
The Pages builder includes the league entry alongside the creator page and game.

The top banner on `league.html` links to `about.html`, a product introduction with
Korean and English views (`?lang=ko` / `?lang=en`). It explains the game, character
creation, and creator/viewer participation using existing character art and an
actual practice-match screenshot. Broadcast formats are examples, not automated
broadcasting or clip-generation features. The source lives beside `league.html`
in `kaito_web`, and both the creator build and Pages build include the new entry.

## Repeatable deployment

The private `jeonghwanko/oddbout` repository owns
`.github/workflows/ai-fighter-deploy.yml`. It uses manual `workflow_dispatch`
and the existing `office-stable` runners. Choose `site`, `worker`, or `all`;
`hosting_ref` selects this repository's reviewed branch or full commit SHA.
There are no push/PR triggers or paid runner fallbacks.

The workflow builds `creator.html`, `fighter.html`, `league.html`, and `admin.html` from
private source, then publishes only the public artifact to `codex/creator-pages`.
The artifact includes `deployment.json` with source commits and a measured
SHA-256 digest. Publication rejects dirty source, changed bytes, source maps,
private source files, environment files and symlinks. A normal push rejects
concurrent updates; it never force-pushes. Success requires the live deployment
marker to match and all four pages to respond.

The publisher rechecks the copied checkout before committing, then compares
the live entry HTML and Vite manifest assets (including shared and lazy chunks)
with the local build bytes. HTML, JS, CSS and WASM must have their expected
content types; a 200 response containing an error page cannot pass.
Credential checks cover copied files and the deployment marker as well as JS:
Supabase secret/service-role keys, worker keys, private key blocks and Render
hook URLs are rejected without printing their values. Git control files and
workflow directories cannot be published as site artifacts.

The builder requires clean inputs, records source revisions before building,
and refuses changes to either revision during the build. Its output directory
must be outside the source tree. Saved MCP configurations containing the legacy
creator address are upgraded to GitHub Pages before a sign-in link is minted.
The 2026-10-21 review verified these guards with eight focused tests, a clean
four-entry build/dry run, and read-only comparison against the live HTML,
entry/shared/lazy assets and MIME types. No additional CI run or deployment
was started for this review.

From this checkout, with dependencies installed in the private source:

```bash
npm run site:build -- ../oddbout/kaito_web output/new-site
npm run site:publish -- output/new-site --dry-run
npm run site:publish -- output/new-site
npm run worker:deploy -- <full-reviewed-hosting-commit-sha> --dry-run
npm run worker:deploy -- <full-reviewed-hosting-commit-sha>
```

The private source also exposes `npm run publish:fighter -- --dry-run` and
`npm run publish:fighter` from `kaito_web`. It builds into a fresh temporary
directory and uses these same scripts. `AI_FIGHTER_HOSTING_DIR` can override
the default sibling checkout.

Required Actions secrets in the **private source repository**:

- `AI_FIGHTER_PAGES_DEPLOY_KEY`: SSH write deploy key scoped to this public
  repository. For local publishing, use the same environment variable or an
  authorized SSH identity. The script pins SSH host keys retrieved from
  GitHub's HTTPS metadata API and removes the temporary key after use.
- `AI_FIGHTER_RENDER_DEPLOY_HOOK`: the existing Render service's secret hook.
  The script sends the tested commit as `ref`, then waits until `/health`
  reports that exact `RENDER_GIT_COMMIT`. A response from the old deployment
  does not count as success. Keep the hook out of logs.

These permissions were connected on 2026-10-21 KST. The repository-scoped
write deploy key has ID `167084548`; both Actions secrets are stored in the
private source repository. Credential backups and access-restricted operating
records are stored in the owner's `.secret` directory, outside this repository.
Worker credentials and the Supabase service-role key do not belong in CI.
See [Render deploy hooks](https://render.com/docs/deploy-hooks) and
[GitHub Pages publishing](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

Supabase migrations and Edge Functions are outside this workflow. In particular,
the local empty `duel-engine.mjs` adapter must never replace the deployed game
engine. `publish:rupin` remains the original Wonder Lupin publishing command;
use `publish:fighter` for AI Fighter.

Create a migration with `npm run db:new -- <snake_case_name>`, never a version
picked by hand: it takes the current UTC second, later than every file in
`supabase/migrations/` and never ending in `0000`. Production shares one history
with the arena relay's migrations, which this checkout cannot read; round
versions collided there (#407, #445). `test/migration-rules.test.mjs` refuses a
`…0000` version after `20261114010000`.

### Verified workflow deployment (2026-10-21 KST)

[Deployment run 39454712921](https://github.com/jeonghwanko/crashbang-heroes/actions/runs/39454712921)
completed successfully on `office-stable-1`: two artifact/deployment tests and
seven worker/dispatch tests passed. The build published 2,159 files from source
commit `5bdaf3fa7bb92bbfa8084e6433d2cb5586eeef44`, using hosting commit
`395f047cd39a383795e804e4f70ff7581c5a6463`.

[Pages run 39455458507](https://github.com/jeonghwanko/oddbout-starter/actions/runs/39455458507)
published commit `b1768dc72dacc80a36f8a7498f6737a77b9b0d3b`. The live
deployment marker matched the build, all three HTML entries and their entry
assets returned HTTP 200, and Render `/health` returned the exact hosting
commit above. This was one manually dispatched verification deployment;
push-triggered source CI and Render auto-deploy remain off.

## Application administration

The **문의** tab in `admin.html?tab=inquiries` lists website inquiries, newest
first, after the same enabled administrator check. The public `POST /inquiries`
accepts a title and plain text without login, with submission limits and a
retry ID. Only the server can access `af_inquiries`. Apply the migration before
deploying the `ai-fighter` Edge function and publishing the website.
`POST /admin/inquiries/<id>/status` changes `unread`, `read` or `done`, with
the previous status to detect concurrent changes. `POST /admin/inquiries/<id>/delete`
permanently removes one inquiry and accepts retries. Both require the same
administrator check. Existing inquiries start as `unread` when the status migration runs.
The list accepts `status=all|unread|read|done` before pagination.
The optional `q` searches literal substrings of the title or message, ignoring
case, together with the status filter before pagination. Search text is trimmed
and limited to 120 characters. Empty text returns the status-filtered list.
`GET /admin/inquiries/count` returns the full inbox's `unreadCount` after the
administrator check, without returning inquiry text.

Open `admin.html` on the same published site and sign in with a pre-provisioned
administrator's Google account. The creator homepage shows **Applications**
only after the API confirms that account's enabled `af_admins` membership.
Routine review requires no SQL: filter or search applications, read their
email and note, then confirm **Approve** or **Decline** with an optional
internal review note.

Approval atomically records the decision and grants at least 30 days of
creator submission access, subject to the existing 20-active-creator beta
capacity. The recruitment target remains 16 creators. Fighter visual/runtime
admission is still a separate review. Decline applies the existing seven-day
reapplication cooldown and does not revoke a separate active invitation.
Review notes stay private; no notification email is sent automatically.
Applicants can check their status on the creator homepage and contact
[turbo08@gmail.com](mailto:turbo08@gmail.com) with questions.

`api/admin.mjs` verifies the bearer user's identity; the database checks the
enabled administrator membership again. Applicant emails come from Auth on
the server only. Browser roles cannot read the administrator/review tables
or execute the administrator RPCs. Review versions reject stale decisions,
and identical retries reuse the original audit record. Provision additional
administrators only through a trusted server-side operation; there is no
public role-management endpoint.

## ODDBOUT domain configuration

The custom domain is `oddbout.com`, with `www.oddbout.com` pointing to the same
GitHub Pages site. The build uses base `/`, rewrites previous public-site
metadata links, and includes `CNAME` in both its measured artifact and live
verification. Every later deployment must retain that file.

The Supabase API hostname, project, billing plan and database remain unchanged.
Only Auth return URLs need to include the new creator page for Google login.
Existing allowed return URLs remain available. Saved MCP homepage URLs on the
previous GitHub Pages host are upgraded before issuing one-use links.

## Game sites

When the game source exposes `tools/deploy/game-handoff-assets.mjs`, the ODDBOUT
site builder calls its `pruneGameHandoffAssets` after copying public files and before
writing the artifact fingerprint. This removes unreferenced copies owned by games
whose old pages hand off to their own domains. Shared site media and the game's
source public files remain. Older game sources without the hook keep their files.
Publication still rejects any change made after this final build fingerprint.

Legendary Forge, Pudding Escape and Bounce Ball have their own sites, built and
published apart from the ODDBOUT site. Publishing one of those games changes neither the ODDBOUT
site nor the other games. Super Jelly Merge is played at `https://oddbout.com/games/merge/`, Ion Relay at `https://oddbout.com/games/ion-relay/`, Lumen Wells at `https://oddbout.com/games/lumen-wells/`, Ripple Chamber at `https://oddbout.com/games/ripple-chamber/`, Silt Tray at `https://oddbout.com/games/silt-tray/`, Nacre Court at `https://oddbout.com/games/nacre-court/`, Ashlar Drop at `https://oddbout.com/games/ashlar-drop/`, Mica Screen at `https://oddbout.com/games/mica-screen/`, Floe Field at `https://oddbout.com/games/floe-field/`, Ember Ring at `https://oddbout.com/games/ember-ring/`, Ochre Rise at `https://oddbout.com/games/ochre-rise/`,
embedded in the ODDBOUT site build (`embedMergeGame`). The `oddbout-merge` Pages project remains
for the standalone package only.

| Game      | Cloudflare Pages project | Domain                        |
| --------- | ------------------------ | ----------------------------- |
| `forge`   | `oddbout-forge`          | `https://forge.oddbout.com`   |
| `pudding` | `oddbout-pudding`        | `https://pudding.oddbout.com` |
| `bounce`  | `oddbout-bounce`         | `https://bounce.oddbout.com`  |
| `merge`   | `oddbout-merge` (package only; play is on the main site) | `https://oddbout.com/games/merge/` |

`GAME_SITE_PAGES` (`scripts/game-site.mjs`) names each site's pages. Forge, Pudding and Super Jelly Merge
serve the game at `/`: `index.html` is a copy of the entry page (`forge.html`,
`pudding.html`, `merge.html`). Bounce Ball has an intro page at `/` (`index.html`) and the game at
`/game` (`game.html`); both pages carry the consent defaults first and Analytics.

The game repository owns the game package (`kaito_web/tools/deploy/game-package.mjs`,
`buildGamePackage`), the domains (`kaito_web/src/platform/game-sites.json`) and the
guards before a publish. Its `npm run publish:game -- <game>` runs the two scripts
below from a clean starter checkout at `origin/main`, with a temporary output folder.
Do not run them by hand for production.

- `node scripts/build-game-site.mjs <kaito_web> <forge|pudding|bounce> <empty-output-directory>`
  builds the game's `web` package with this repository's Analytics plugin, bound to
  the game's domain. It needs no Cloudflare credentials. Both checkouts must be clean
  (`buildRevision`, the same rule as the ODDBOUT site). It writes `deployment.json`:
  `buildId`, `game`, `siteUrl` (the domain with `/`), `builtAt`, `sourceCommit` (the
  game repository), `hostingCommit` (this repository), `dirty`, and the fingerprint
  (`digest`, `files`, `bytes`). The game repository's lineage check and `game:record`
  read `sourceCommit` and `game` from `https://<game domain>/deployment.json`.
- `node scripts/publish-game-site.mjs <forge|pudding|bounce> <built-directory> [--dry-run] [--preview]`
  checks the build again and uploads it with the pinned Wrangler (`pages deploy`) to
  `oddbout-<game>`: branch `main`, or `preview` with `--preview`. Environment:
  `CLOUDFLARE_ACCOUNT_ID`, `ODDBOUT_GAME_ORIGIN` and `CLOUDFLARE_API_TOKEN` (the shell's,
  or this checkout's ignored `.env`). Without a token it stops before uploading.
  `--dry-run` checks the files and prints the plan; it uploads nothing.

The checks refuse a build whose `deployment.json` is for another game or domain, whose
files changed after the build, whose first script is not the consent defaults, or that
has no Analytics tag for the configured measurement ID and the game's domain. The site
is static files only: `_headers`, `_redirects`, `_routes.json`, `_worker.js` and
`functions` are refused. Forge alone may ship `_headers`, for its prebuilt Godot bundle
(`/`; the original web game stays at `/forge`): only the `forge-fast-<hash>/` folder's
one-year cache, and the type and `Content-Encoding: br` of its engine, which is stored as
Brotli because the raw file is over Pages' 25 MiB limit, and of its data packs named `.br`
(`gameSiteHeaders` in `scripts/game-site.mjs`). After the upload the publisher waits for the deployment's
`deployment.json` on its `*.pages.dev` address and compares every file's bytes. A
production upload then reads `https://<game domain>/deployment.json` until it shows the
build. If the domain does not answer with a game `deployment.json` (it is not yet a custom
domain of the project), the publish still succeeds and says to attach the domain in the
Pages project and check that file again.

Analytics on a game site uses the same tag, measurement ID and privacy guards as the
ODDBOUT site, on the game's host only. When the game opens at `/`, its entry page
(`/forge.html`, `/forge`) and `/` are both reported as `/`. Bounce Ball reports its intro
(`/`) and its game (`/game`) as separate pages. Forge, Pudding and WALLCARVE send
their own milestones with a `game_id` field. WALLCARVE sends run starts and ends,
and skips Analytics on benchmark and ad-test visits.

Before a game's first publish, create its Pages project once as a Direct Upload project
with production branch `main` (the publisher runs Wrangler non-interactively and does
not create projects). Attach the domain after the first production upload.

To roll back, promote the previous deployment of `oddbout-<game>` in the Cloudflare
Pages dashboard (or its rollback API). Do not rebuild for a rollback.

## Plugin policies

The normal build includes the six static pages under `/ai-fighter-creator/`,
plus their local stylesheet and icon, before measuring `deployment.json`.
`build-plugin-policy-site.mjs` owns the renderer; `website/ai-fighter-creator/content.mjs`
owns the English/Korean copy and effective date. Standalone rendering defaults
to a marked, noindex preview. `--publish` renders effective-date metadata and
canonical URLs locally; only `publish-creator-site.mjs` publishes the site.

The standalone build updates the root privacy notice's operator to Lucas Foundation
and adds links to plugin privacy, terms and support. The shared game checkout remains
unchanged. Unexpected privacy source structure fails the build for review.
Artifact validation requires every policy file, and live verification compares their
actual bytes as well as the main site's entry documents and Vite assets.

## ODDBOUT Analytics

The independent ODDBOUT Analytics account (412927960) and ODDBOUT property
(560123237) belong to the site owner. Dashboard:
https://analytics.google.com/analytics/web/#/a412927960p560123237/reports/intelligenthome
The web stream is ODDBOUT Web (stream ID 16179726903), at https://oddbout.com.
Reporting uses Asia/Seoul and KRW. The public measurement ID is G-XPZRDR2LQP,
configured by analyticsMeasurementId in deploy/creator-site.json.

The Pages builder adds scripts/site-analytics.mjs through the Vite module graph to
the main Vite pages, so its hashed module is covered by artifact and live asset checks.
Static translated updates pages and update details receive the same runtime inline
after the build; their complete HTML bytes are covered by the same artifact and live
checks. The language-neutral updates.html redirect has no tag, so only the selected
language's destination sends a page view.
The tag runs only on the configured HTTPS host, excludes the admin page and incoming
sign-in secrets, sends one page view per document, and respects Global Privacy Control.
It keeps standard campaign tags but drops other query parameters and fragments;
referrers are reduced to origins. Account IDs, emails, and uploads are not event fields.
Google signals and ad personalization are disabled in the tag. Enhanced measurement
is off in the web stream to avoid automatic URL/history, form, and outbound-link collection.
The privacy page is updated during the same build to disclose Analytics and cookies.

Analytics account data-sharing choices remain at their initial defaults unless
the owner explicitly approves a later change. No existing ads-coffee property is used.

### Social profile links

Use these links in the corresponding social profiles. The landing page selects a
language while preserving the campaign query values:

| Profile   | URL                                                                                          |
| --------- | -------------------------------------------------------------------------------------------- |
| YouTube   | https://oddbout.com/updates.html?utm_source=youtube&utm_medium=social&utm_campaign=profile   |
| X         | https://oddbout.com/updates.html?utm_source=x&utm_medium=social&utm_campaign=profile         |
| Threads   | https://oddbout.com/updates.html?utm_source=threads&utm_medium=social&utm_campaign=profile   |
| Instagram | https://oddbout.com/updates.html?utm_source=instagram&utm_medium=social&utm_campaign=profile |
| TikTok    | https://oddbout.com/updates.html?utm_source=tiktok&utm_medium=social&utm_campaign=profile    |

In GA4 Reports → Acquisition → Traffic acquisition, use Session source / medium
to compare each platform's `social` visits and Session campaign to filter `profile`.
The updates pages also send `landing_start_click`, `update_open`,
`update_detail_click`, `world_link_click`, and `social_link_click`. Events include
only the page's supported `lang`, the published update `slug` or an allowed social
`platform` where relevant, and the same sanitized page/referrer addresses as page
views. Each update opening is counted once per document. No click label, arbitrary
attribute, or destination URL is collected. Event listeners respect the existing
privacy opt-outs and do not delay navigation. Register `lang`, `slug`, and `platform`
as event-scoped custom dimensions if they are needed in reports; collection does
not itself create custom dimensions. Standard reports may lag Realtime.

### GA4 milestones

The four key events use once-per-event counting and no default monetary value:

| Event                | Trigger                                                                                                         |
| -------------------- | --------------------------------------------------------------------------------------------------------------- |
| game_start           | First actual simulation step of a bout, or accepted legacy challenge; mode distinguishes play/watch/tournament. |
| match_complete       | Actual bout result or forfeit after a tracked start, once per bout object.                                      |
| creation_start       | Successful clipboard copy of the website's creation request, as selected by the owner.                          |
| character_registered | A new server-validated fighter registration, with an eligible prior browser Analytics context.                  |

scripts/site-milestones.mjs adds exact, fail-fast source hooks at build time.
The game simulation itself is unchanged. Browser events allow only the event
name and enumerated mode/result/method fields; browser code cannot emit the
registration event.

The current homepage emits `navigation_click` for known menu links and contact
buttons. `menu_id` is a fixed route/social identity; `link_position` is `header`,
`footer`, or `content`. Link text and destination query strings are never sent.
The existing `club_*` first-session milestones are forwarded with only their
enumerated parameters (the game owns their definitions in `gameMilestone.ts`).

Pudding Escape (`/pudding`, and its game site) uses the same tag and privacy guards. The game
itself emits `oddbout:milestone` events (game repository `src/pudding/analytics.ts`, `PUDDING_EVENTS`);
`scripts/site-analytics.mjs` forwards only the listed enum values and bounded integers, with `game_id` `pudding`:

- `pudding_run_start`: `mode` (`first` or `retry` within the current page), `run_number` (lifetime run, 1–100,000), and `jelly` (the selected jelly ID).
- `pudding_run_end`, once per run (a continued run does not report again): `distance_m`, active foreground
  `duration_seconds` (tutorial included; pause/transform time excluded), `pudding_form` (0–14), `result`
  (`new_best` or `finished`), `run_number`, `perfects` and `splats` (0–10,000), and `tip`, the result-screen tip
  (`uphill`, `steep`, `flat`, `caramel`, `transform`, `dive`, `charge`, `fever`, `bomb`, `speed`).
- `pudding_transform`: `pudding_form`, and from the app build `skip` (`yes` or `no`: a press ended the cut-in early).
- From the app build: `pudding_entry` (`step`, the first-session steps),
  `pudding_cup` (`step`, `rings`, `score`), `placement` (`continue`, `gold`, or `interstitial`) on `pudding_ad`, and `pudding_form` and `cut`
  (`yes`: left during the cut-in) on `pudding_interrupt`. `pudding_ad` also accepts the app build's `ad_result` steps
  `offer`, `granted`, `closed`, `started`, and `played_10s`.
- From the app build: `pudding_play`, the steps of a run: `course` (`normal` or `daily`), `step` (`start`, `result`,
  `retry`, `resume`, `after_ad`, or `dive_hint`), `run_number`, `continues` (0–3), `distance_m`, `pudding_form`, `splats`, and `jelly`.
- From the app build: `pudding_week`, the weekly cup goals and jelly challenges: `goal` (`rings`, `coins`, `record`, `total`,
  `dives`, or `downhill`), `step` (`start`, `finish`, or `earned`), and `progress` (0–1,000).
- `pudding_share`: `method` (`native` or `clipboard`). A completed native share or clipboard copy counts as a share;
  cancelled or failed attempts do not.
- `pudding_tutorial_done`: `seconds` (0–86,400) and `how` (`perfect`, `tries`, `idle` — the tutorial ended with
  no input — or `launch`, the app build's first jump).
- `pudding_continue`: `method` (`ad` or `gold`) and `count` (1–3), sent only when the run actually continues.
- `pudding_purchase`: `kind` (`look`, `item`, `card`, or `unlock`) and `gold` (0–100,000) paid in the shop.
- `pudding_merge`: `from` (`basic`, `rare`, `epic`, or `forge`), `jelly` (the resulting jelly ID), and `new_jelly` (`yes` or `no`).

Approved jelly IDs are `bear`, `bunny`, `worm`, `penguin`, `frog`, `cola`, `ninjacat`, `dragon`,
`jellyfish`, `ghost`, and `mecha`.

Transformations carry no distance or time, so aggregate metrics do not count them twice. `pudding_play` repeats a run's
distance at several steps; use `pudding_run_end` for totals.
The standalone CrazyGames build does not load the site's analytics plugin.

GA4 event-scoped custom dimensions: `menu_id`, `link_position`, `game_id`, `mode`,
`result`, `method`, `pudding_form`, `via`, `tip`, `how`, `kind`, `run_number`, and optionally `skip`, `reason`.
Custom metrics: `distance_m` (Meters), `duration_seconds` (Seconds), and for Pudding `perfects`, `splats`,
`seconds` (Seconds), `count`, `gold` (Standard). In reports,
compare run starts/ends/retries and completed-share users; a run end is gameplay
activity rather than a signup conversion. Reporting definitions apply to new
data after registration; they do not backfill historical parameters.

After existing authenticated creator sign-in, the browser obtains real client_id
and session_id values from the Google tag. It posts only those values to the
configured same-project authenticated /analytics/context route. Backend account
IDs stay in Supabase. An opt-out visit to the authenticated creator clears the
saved link and cancels pending registration events. No generated identifier is
used for local-only creators or visitors whose tag is blocked.

20261022090007_oddbout_registration_analytics.sql creates service-only RLS tables
and an atomic registration outbox. An insert into af_fighters snapshots an eligible
context, with session attribution only for contexts updated within 24 hours.
Hourly deletion after 29 days keeps storage below the approved 30-day maximum.
The worker-finish API atomically claims a pending event, preventing concurrent
or repeated receipts from duplicating it. Unknown network outcomes are recorded
as unknown without automatic retries. Analytics failures do not fail registration.

The Edge Function needs GA4_MEASUREMENT_ID and GA4_API_SECRET in Supabase secrets.
The Measurement Protocol secret must never enter the public build or source.
Only the real Analytics client ID, optional session ID, registration time and event
name go to Google; emails, auth tokens, account/submission/fighter IDs and character
files do not. Advertising consent is denied. A successful HTTP response does not
prove event ingestion; use Google's debug validation endpoint for payload checks
and Realtime/reports for actual collection. Full attribution after a long local
creation session is not guaranteed.

## Google Search Console

The domain property `sc-domain:oddbout.com` is verified for the site owner
(`turbo08@gmail.com`) through a Google verification TXT record at Spaceship.
Keep that DNS record to retain verification. Console:
https://search.google.com/search-console?resource_id=sc-domain%3Aoddbout.com

The normal build writes `/sitemap.xml` from the canonical URLs of every published
HTML page (`scripts/site-discovery.mjs`) and advertises it in `/robots.txt`.
It includes `lastmod` when the canonical page declares a valid
`article:modified_time` for a significant content change. The production homepage
carries the Naver Search Advisor ownership meta tag.
A new
page joins the sitemap by being published; no list names it. The sitemap omits
`admin.html`, the legacy `league.html` and `404.html` by name, and otherwise only
pages that say so themselves: a `robots` or `googlebot` noindex, or a canonical on
a game's own domain from the game's `src/platform/game-sites.json` (the portal's
copies of the game introductions). A canonical on any other host, or with a query
or hash, stops the build for review. The home page, the plugin policy pages and
the updates pages must be listed, or the build stops. Only update posts carry a
last-modified date, their publication date. Both files are required in the
artifact and verified byte-for-byte after publication before submitting the
sitemap to Google.

## Official YouTube channel

The existing AI Fighter channel owned by the site owner is rebranded as ODDBOUT.
Channel ID: UCSWoSnUD0B4xEw32GVbLpsw. Public handle: https://www.youtube.com/@oddbout.
deploy/creator-site.json owns youtubeChannelUrl. The Vite social plugin adds it
to the shared public footer, with a static homepage fallback. It does not add
an embedded player or change the existing site's Analytics privacy choices.

The first channel profile link uses the YouTube updates link in Social profile links
above. Updating the channel profile is a separate account action after publication.

For ordinary video descriptions, use utm_source=youtube, utm_medium=organic_video,
utm_campaign=oddbout_channel, and
utm_content set to the public video ID. For Shorts, direct viewers to the profile
link; ordinary Shorts description/comment URLs are not clickable. GA4 Traffic
acquisition can report source/medium youtube / organic_video and the existing
game/creation key events. Standard report processing may lag Realtime. Browser
blocking and the existing registration context limits still apply. No Google Ads
connection, audience sharing or ad campaign is part of this setup.
