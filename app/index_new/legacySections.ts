// The /index_v3 Event timelines, Mobile app and Pricing sections as they were before the
// compact banner and the new pricing layout replaced them. Kept so either can be
// restored: paste it back into PAGE_HTML in page.tsx in place of the new one and
// turn each \${...} back into a live \${...} (the constants it uses, APPSTORE, EXT,
// SIGNUP, DEMO, CHECK and SEAT_INFO, are all still defined in page.tsx).
export const LEGACY_MOBILE_HTML = `
  <!-- mobile / event day -->
  <section id="mobile" style="background: var(--gw-ink); color: var(--gw-parchment); padding: var(--gw-section-y) var(--gw-gutter) 0">
    <div class="gw-mobile__grid" style="max-width: 1180px; margin: 0 auto; display: grid; gap: clamp(32px, 4vw, 60px); grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); align-items: center">
      <div class="gw-mobile__text">
        <p class="gw-eyebrow" style="margin: 0 0 18px">Mobile app</p>
        <h2 class="gw-heading gw-heading--section" style="color: var(--gw-parchment)">On the day, it's <span class="gw-heading__accent">in your hand</span>.</h2>
        <p style="font-size: 17.5px; line-height: 1.7; color: rgb(var(--gw-parchment-rgb) / 0.75); margin: 20px 0 0; max-width: 30em; text-wrap: pretty">Real-time notifications, client messages, and the timeline, guest list and vendor contacts with you on the floor.</p>
        <a href="\${APPSTORE}" \${EXT} style="display: inline-block; margin: 28px 0 0; text-decoration: none">
          <img loading="lazy" src="/index_v2/app-store-badge.svg" width="135" height="40" alt="Download Gatherwise on the App Store" style="height: 44px; width: auto; display: block">
        </a>
      </div>
      <figure style="margin: 0; display: flex; justify-content: center; align-self: end">
        <img loading="lazy" src="https://5e364458276059f98e6f71fb28ad5255.cdn.bubble.io/f1763628803505x608196859878909200/mobile-screens.png" alt="Two Gatherwise phone screens showing day-of notifications and a client message thread." style="display: block; width: 100%; max-width: 420px; height: auto">
      </figure>
    </div>
  </section>

`;

export const LEGACY_PRICING_HTML = `
  <!-- pricing -->
  <section id="pricing" style="background: var(--gw-parchment); padding: var(--gw-section-y) var(--gw-gutter)">
    <div style="max-width: 1180px; margin: 0 auto">
      <div style="max-width: 44em">
        <p class="gw-eyebrow" style="margin: 0 0 18px">Pricing</p>
        <h2 class="gw-heading gw-heading--section">Simple, <span class="gw-heading__accent">transparent</span> pricing.</h2>
        <p style="font-size: 17.5px; line-height: 1.7; color: var(--gw-muted); margin: 20px 0 0; text-wrap: pretty">Choose the best plan for your team. Pay by the month and cancel at any time.</p>
        <p style="font-family: var(--gw-font-display); font-size: clamp(22px, 2.4vw, 28px); line-height: 1.3; color: var(--gw-ink); margin: 22px 0 0">Every plan includes the full feature set. The tiers change how much you can run at once — and Elite adds per-tab permissions for clients and team members.</p>
      </div>

      <div class="gw-plans" style="display: grid; gap: 20px; margin: clamp(30px, 4vw, 44px) 0 0; align-items: stretch">

        <div style="background: var(--gw-cream); border: 1px solid rgb(var(--gw-ink-rgb) / 0.1); border-radius: 12px; padding: clamp(26px, 2.8vw, 34px); display: flex; flex-direction: column; gap: 20px">
          <div>
            <div class="gw-price__plan">Starter</div>
            <p style="font-size: 14.5px; line-height: 1.5; color: var(--gw-muted); margin: 10px 0 0; min-height: 44px">For a solo planner with a full but finite season.</p>
          </div>
          <div style="display: flex; align-items: baseline; gap: 5px">
            <span style="font-family: var(--gw-font-display); font-size: 44px; font-weight: 500; color: var(--gw-ink); line-height: 1">$29</span>
            <span style="font-size: 15px; color: var(--gw-muted-soft)">/month</span>
          </div>
          <a class="gw-btn gw-btn--ghost" href="\${SIGNUP}" style="width: 100%">Sign up</a>
          <ul style="list-style: none; margin: 0; padding: 20px 0 0; border-top: 1px solid rgb(var(--gw-ink-rgb) / 0.1); display: grid; gap: 12px">
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}15 active projects</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Client lead inquiry form</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Unlimited clients</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}1 questionnaire</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}1 admin + 1 team member</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Shared access for clients and team</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Timeline creation</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Task checklists</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Vendor management</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Client invoicing</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Payment processing</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Event templates</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Guest management</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Seating and layout</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Moodboards</li>
          </ul>
        </div>

        <div style="background: var(--gw-cream); border: 1.5px solid var(--gw-gold); border-radius: 12px; box-shadow: 0 30px 70px -44px rgb(var(--gw-ink-rgb) / 0.55); padding: clamp(26px, 2.8vw, 34px); display: flex; flex-direction: column; gap: 20px">
          <div>
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px">
              <div class="gw-price__plan">Professional</div>
              <span class="gw-chip gw-chip--solid">Most popular</span>
            </div>
            <p style="font-size: 14.5px; line-height: 1.5; color: var(--gw-muted); margin: 10px 0 0; min-height: 44px">For a small studio running several couples at once.</p>
          </div>
          <div style="display: flex; align-items: baseline; gap: 5px">
            <span style="font-family: var(--gw-font-display); font-size: 44px; font-weight: 500; color: var(--gw-ink); line-height: 1">$59</span>
            <span style="font-size: 15px; color: var(--gw-muted-soft)">/month</span>
          </div>
          <a class="gw-btn gw-btn--large" href="\${SIGNUP}" style="width: 100%">Sign up</a>
          <ul style="list-style: none; margin: 0; padding: 20px 0 0; border-top: 1px solid rgb(var(--gw-ink-rgb) / 0.1); display: grid; gap: 12px">
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}40 active projects</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Client lead inquiry form</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Unlimited clients</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}3 questionnaires</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}<span>2 admins + 2 team <span style="white-space: nowrap">members \${SEAT_INFO}</span></span></li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Shared access for clients and team</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Timeline creation</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Task checklists</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Vendor management</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Client invoicing</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Payment processing</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Event templates</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Guest management</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Seating and layout</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Moodboards</li>
          </ul>
        </div>

        <div style="background: var(--gw-cream); border: 1px solid rgb(var(--gw-ink-rgb) / 0.1); border-radius: 12px; padding: clamp(26px, 2.8vw, 34px); display: flex; flex-direction: column; gap: 20px">
          <div>
            <div class="gw-price__plan">Elite</div>
            <p style="font-size: 14.5px; line-height: 1.5; color: var(--gw-muted); margin: 10px 0 0; min-height: 44px">For a team with no ceiling on the season.</p>
          </div>
          <div style="display: flex; align-items: baseline; gap: 5px">
            <span style="font-family: var(--gw-font-display); font-size: 44px; font-weight: 500; color: var(--gw-ink); line-height: 1">$149</span>
            <span style="font-size: 15px; color: var(--gw-muted-soft)">/month</span>
          </div>
          <a class="gw-btn gw-btn--ghost" href="\${SIGNUP}" style="width: 100%">Sign up</a>
          <ul style="list-style: none; margin: 0; padding: 20px 0 0; border-top: 1px solid rgb(var(--gw-ink-rgb) / 0.1); display: grid; gap: 12px">
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Unlimited projects</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Client lead inquiry form</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Unlimited clients</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Unlimited questionnaires</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}<span>2 admins + 2 team <span style="white-space: nowrap">members \${SEAT_INFO}</span></span></li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}View-only or edit access, per tab</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Timeline creation</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Task checklists</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Vendor management</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Client invoicing</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Payment processing</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Event templates</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Guest management</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Seating and layout</li>
            <li style="display: flex; align-items: center; gap: 10px; font-size: 14.5px; color: var(--gw-ink)">\${CHECK}Moodboards</li>
          </ul>
        </div>
      </div>

      <!-- Enterprise — a quieter row under the three plans, not a fourth card. -->
      <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 30px; margin: 20px 0 0; padding: clamp(20px, 2.2vw, 26px) clamp(22px, 2.4vw, 30px); border: 1px solid rgb(var(--gw-ink-rgb) / 0.14); border-radius: 12px">
        <div style="flex: 1 1 420px; min-width: 260px">
          <div style="display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap">
            <span style="font-family: var(--gw-font-display); font-size: 21px; font-weight: 500; line-height: 1.1; color: var(--gw-ink)">Enterprise</span>
            <span style="font-size: 14px; color: var(--gw-muted-soft)">Custom pricing</span>
          </div>
          <p style="font-size: 14.5px; line-height: 1.6; color: var(--gw-muted); margin: 8px 0 0; max-width: 52em; text-wrap: pretty">For larger firms that need it built around them — everything in Elite, plus custom features and workflows and dedicated support and onboarding. Reach out and we'll put together a quote.</p>
        </div>
        <a class="gw-btn gw-btn--ghost" href="\${DEMO}" \${EXT} style="padding: 13px 28px; font-size: 14.5px; white-space: nowrap">Contact us</a>
      </div>
    </div>
  </section>

`;

export const LEGACY_TIMELINES_HTML = `
  <section id="timelines" style="background: #fff; padding: var(--gw-section-y) var(--gw-gutter)">
    <div style="max-width: 1180px; margin: 0 auto">
      <div style="max-width: 44em">
        <p class="gw-eyebrow" style="margin: 0 0 18px">Event timelines</p>
        <h2 class="gw-heading gw-heading--section">The day-of timeline, <span class="gw-heading__accent">drag and drop</span>.</h2>
        <p style="font-size: 17.5px; line-height: 1.7; color: var(--gw-muted); margin: 20px 0 0; text-wrap: pretty">Share it the way each person needs it — a clean PDF, or a live link that updates itself as you tweak, so you're never re-sending. Filter the timeline so each vendor sees only their part, and invite clients and vendors to collaborate across as many versions as the event calls for.</p>
      </div>

      <figure style="margin: clamp(32px, 4vw, 52px) 0 0">
        <div class="gw-timeline-frame gw-timeline-vimeo">
          <!-- Vimeo in background mode: muted, looping, no controls. dnt=1 keeps
               Vimeo from setting tracking cookies. TimelineVideoTrigger sets
               src as the section approaches, then plays it from the start
               whenever it scrolls into view and pauses it off screen.
               (The older screencast is still in public/index_v2/timeline.mp4.) -->
          <iframe class="gw-timeline-vimeo__player" data-vimeo-timeline="" data-src="https://player.vimeo.com/video/1253230178?background=1&amp;dnt=1&amp;autopause=0" title="Gatherwise timeline walkthrough: building a multi-day event timeline with times, locations and assigned vendors, guests and client team" allow="autoplay; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" tabindex="-1"></iframe>
        </div>
      </figure>

      <div class="gw-trio" style="display: grid; gap: 1px; margin: clamp(32px, 4vw, 48px) 0 0; background: rgb(var(--gw-ink-rgb) / 0.15)">
        <div class="gw-win">
          <div class="gw-win__number" aria-hidden="true">01</div>
          <h3 class="gw-win__title">Share a live link or a PDF</h3>
          <p class="gw-win__text">Export any timeline as a PDF, or share it as a live link. Tweak the run of show and the link updates itself — so you're not re-sending a new file every time something moves.</p>
        </div>
        <div class="gw-win">
          <div class="gw-win__number" aria-hidden="true">02</div>
          <h3 class="gw-win__title">A custom version per vendor</h3>
          <p class="gw-win__text">Filter the timeline to each vendor and export their own version — the caterer sees catering, the band sees the band. No one wades through the parts that aren't theirs.</p>
        </div>
        <div class="gw-win">
          <div class="gw-win__number" aria-hidden="true">03</div>
          <h3 class="gw-win__title">Invite, collaborate, version freely</h3>
          <p class="gw-win__text">Invite clients and vendors to view and collaborate on the timeline — and create as many versions as you want, for different days, parties or what-ifs.</p>
        </div>
      </div>

      <p style="margin: 28px 0 0"><a class="gw-btn gw-btn--link" href="\${SIGNUP}">Try it free</a></p>
    </div>
  </section>

`;

// index_v3 closing call to action, replaced in index_v4 by the centred trial form.
export const LEGACY_CTA_HTML = `
  <!-- closing CTA -->
  <section class="gw-cta gwv3-cta">
    <div class="gw-cta__inner">
      <div class="gw-cta__lead">
        <h2 class="gw-cta__title">Trusted by planners across North America and Europe</h2>
        <p class="gw-cta__text">Join the planners who trust Gatherwise to impress clients, stay organized, and save hours.</p>
        <p class="gw-cta__fine">14-day free trial</p>
      </div>
      <div class="gw-cta__actions">
        <a class="gwv3-btn" href="\${SIGNUP}">Start 14-day trial</a>
        <a class="gwv3-btn gwv3-btn--line" href="\${DEMO}" \${EXT}>Book a demo</a>
      </div>
    </div>
  </section>
`;
