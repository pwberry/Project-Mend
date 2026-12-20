# Project Mend Instagram news synchronization

This integration reads future public posts from @mend_syracuse using Meta's Instagram Graph API. It does not publish to Instagram or Facebook. It archives the original images and videos in `public/instagram-news/<post-id>/` and writes one news record per Instagram ID. The existing curated archive in `src/pages/News.tsx` remains unchanged and new posts are rendered above it in the same page layout. No Instagram backlink is displayed.

## Activation

1. In the Meta Developer dashboard, authorize read access to the **Project Mend** professional Instagram account. With Instagram Login use the `instagram_business_basic` scope; with Facebook Login configure the Instagram API and request only the read permissions needed to view the attached Instagram account/media. Retrieve the Instagram account's numeric ID and a valid read access token. Never commit an access token to the public repository or send it through chat.
2. In this repository's **Settings → Secrets and variables → Actions**, create a repository secret `META_ACCESS_TOKEN`. Add repository variables `META_IG_USER_ID` (numeric account ID), `META_LOGIN_MODE` (`facebook` or `instagram`), and optionally `META_GRAPH_VERSION` (default `v27.0`, set to the app's supported API version).
3. Verify the current first public entry at https://linktr.ee/project_mend and set `LINKTREE_BASELINE_ID` to its ID at activation (the observed baseline on December 20, 2026 was `637663492`, the Aggrieved podcast). This is only a marker; it is never imported as a new link. The marker changes automatically after each successful linked post.
4. Set `INSTAGRAM_NEWS_START_AT` to the UTC timestamp at which synchronization should begin (ISO 8601, including the timezone). The scheduled job is inert until this variable is set and skips posts at or before this cutoff; old posts are never imported.
5. Run **Actions → Sync future Project Mend Instagram news → Run workflow**. Confirm the account is verified, the first run succeeds without adding earlier posts, and after the next genuine Instagram post, check the commit and live Vercel deployment. If Vercel refuses an automated commit, configure a Vercel deployment hook separately. Do not add unverified test announcements to the live site.

The GitHub Actions workflow checks every 15 minutes, subject to GitHub scheduling delays. It preserves the full original caption, original media or carousel order, and date in America/New_York. For a short first paragraph followed by more caption text, it styles the first paragraph as the headline. For posts mentioning Linktree or a link in the bio/profile, the importer retrieves the direct destination from the current public Linktree. For other posts it never adds a link. Add referenced links at the top of Linktree **before** posting; if there are multiple posts between checks, the newly added links and posts must have the same count. An ambiguous or stale link stops the affected linked posts instead of guessing. In that case check the failed Actions run and resolve the link ordering before retrying. Direct link references are frozen at import.

Original media is copied to the repository, not linked to expiring CDN URLs. Each image is limited to 15 MiB, each video to 45 MiB; unsupported or larger media requires manual review/storage. An expired or revoked Meta token, changed Linktree public page structure, or unavailable media causes the workflow to fail visibly instead of silently fabricating a story. Long-lived access tokens may expire or be invalidated; renew securely in Meta and GitHub when needed.

## Local tests

`node --test scripts/instagram-news.test.mjs`
