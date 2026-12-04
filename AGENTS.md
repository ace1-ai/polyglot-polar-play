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

- CEFR level rules and per-lesson topics live only in src/lib/cefr-spec.json; runtime prompts and scripts/ read it, so lesson difficulty stays consistent everywhere.
- Bundle rewards resolve through boxes.ts before progress is updated; this prevents partial unlocks and duplicate language entries.
- Season reward eligibility uses season-passes.ts to count ten distinct chapters in the same language, subject and CEFR level; each pass stores a single choice to prevent repeat claims.
- Friend relationships use an authenticated database function scoped to the caller and exact opt-in friend codes; no user directory or account emails are exposed.
