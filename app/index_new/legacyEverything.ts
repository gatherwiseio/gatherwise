// The previous "All-in-one event management" section of /index_v3: the client
// checklist and vendor management rows with their animations, plus the "Also
// in every event" trio. Replaced on the page by the feature grid; kept here so
// it can be brought back. To restore it, put ${LEGACY_EVERYTHING_HTML} back in
// PAGE_HTML where the feature grid is, and render <ChecklistAnimationMount />
// and <VendorAnimationMount /> (from ../index_v2) in the page again.
export const LEGACY_EVERYTHING_HTML = `
  <!-- everything in one place -->
  <section id="everything" style="background: var(--gw-parchment); padding: var(--gw-section-y) var(--gw-gutter)">
    <div style="max-width: 1180px; margin: 0 auto">
      <div style="max-width: 52em">
        <p class="gw-eyebrow" style="margin: 0 0 18px">All-in-one event management</p>
        <h2 class="gw-heading gw-heading--section">Everything a planner needs, <span class="gw-heading__accent">in one place</span>.</h2>
      </div>

      <div style="display: grid; gap: clamp(28px, 3.5vw, 52px); margin: clamp(36px, 5vw, 60px) 0 0">

        <div class="gw-screenrow gw-screenrow--anim">
          <figure class="gw-screenrow__media gw-screenrow__media--bare">
            <!-- Animated in by ChecklistAnimationMount once it nears the
                 viewport. The box reserves its 3:2 slot up front so the load
                 causes no shift, and carries the description itself since the
                 animation inside is decorative. -->
            <div id="gw-checklist-anim" class="gw-anim" role="img" aria-label="A Gatherwise task open in the client checklist — the couple assigned, a due date, a description and an @mention in the comments."></div>
          </figure>
          <div class="gw-screenrow__body">
            <p class="gw-eyebrow" style="margin: 0 0 14px">Client checklists</p>
            <h3 class="gw-heading gw-heading--sub" style="margin: 0">Tasks your couples actually keep up with.</h3>
            <p style="font-size: 16.5px; line-height: 1.7; color: var(--gw-muted); margin: 16px 0 0; max-width: 34em; text-wrap: pretty">Assign tasks, set due dates, and <strong style="font-weight: 600; color: var(--gw-ink)">@mention</strong> the couple or a teammate — with comments and attachments right in the thread, so nothing ends up in a separate inbox.</p>
          </div>
        </div>

        <div class="gw-screenrow gw-screenrow--rev gw-screenrow--vanim">
          <figure class="gw-screenrow__media gw-screenrow__media--bare">
            <!-- Animated in by VendorAnimationMount once it nears the viewport.
                 The box reserves its slot up front so the load causes no
                 shift, and carries the description itself since the animation
                 inside is decorative. -->
            <div id="gw-vendor-anim" class="gw-vanim" role="img" aria-label="A Gatherwise vendor record — Everlight Photography flips to Booked, then opens on its contacts, notes, linked budget expense with payment progress, and a comment tagging the couple."></div>
          </figure>
          <div class="gw-screenrow__body">
            <p class="gw-eyebrow" style="margin: 0 0 14px">Vendor management</p>
            <h3 class="gw-heading gw-heading--sub" style="margin: 0">Every vendor — considered, booked and paid.</h3>
            <p style="font-size: 16.5px; line-height: 1.7; color: var(--gw-muted); margin: 16px 0 0; max-width: 34em; text-wrap: pretty">Track vendors by category and booking status, with linked budgets, notes, files and payment progress against each event — not scattered across your inbox.</p>
          </div>
        </div>
      </div>

      <div style="margin: clamp(40px, 5vw, 64px) 0 0; padding-top: clamp(28px, 3vw, 36px); border-top: 1px solid rgb(var(--gw-ink-rgb) / 0.12)">
        <p class="gw-eyebrow" style="margin: 0 0 20px">Also in every event</p>
        <div class="gw-trio gw-trio--small" style="display: grid; gap: 26px 30px">
          <div>
            <h3 style="font-family: var(--gw-font-display); font-size: 22px; font-weight: 500; margin: 0 0 8px; color: var(--gw-ink)">Guest management</h3>
            <p style="font-size: 15px; line-height: 1.65; color: var(--gw-muted); margin: 0">Guest lists, RSVPs and meal choices that feed straight into seating.</p>
          </div>
          <div>
            <h3 style="font-family: var(--gw-font-display); font-size: 22px; font-weight: 500; margin: 0 0 8px; color: var(--gw-ink)">Client portal</h3>
            <p style="font-size: 15px; line-height: 1.65; color: var(--gw-muted); margin: 0">Couples sign in with a magic link to follow timelines, layouts and tasks — and collaborate there.</p>
          </div>
          <div>
            <h3 style="font-family: var(--gw-font-display); font-size: 22px; font-weight: 500; margin: 0 0 8px; color: var(--gw-ink)">Event templates</h3>
            <p style="font-size: 15px; line-height: 1.65; color: var(--gw-muted); margin: 0">Reuse your run of show, tasks and checklists on the next booking.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

`;
