<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Portfolio architecture
- Keep the requested portfolio as a single scrolling index page; navigation anchors identify its sections.
- Load the Three.js neural artwork lazily, with browser initialization inside an effect, to preserve SSR safety.
- Keep owner-provided portfolio facts in a shared browser-safe data module; do not fabricate external links, credentials, dates or unprovided statistics.
- Missing resume, social links and delivery configuration must show an honest unavailable state rather than simulate success.
