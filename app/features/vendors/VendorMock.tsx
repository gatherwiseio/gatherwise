import { FloatingBadge } from "../../components/marketing/FloatingBadge";
import s from "./VendorMock.module.css";

// The /features/vendors hero: a Gatherwise vendor booking drawn in HTML after
// the app's vendor panel (the old hero screenshot,
// public/images/features/vendors.png): details, contacts, the linked budget
// expense with what is paid and remaining, and the comment thread, with a
// balance reminder floating over its corner. Same pattern as the tasks mock.
const P: Record<string, string> = {
  "link-simple": "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z",
  "paperclip": "M209.66,122.34a8,8,0,0,1,0,11.32l-82.05,82a56,56,0,0,1-79.2-79.21L147.67,35.73a40,40,0,1,1,56.61,56.55L105,193A24,24,0,1,1,71,159L154.3,74.38A8,8,0,1,1,165.7,85.6L82.39,170.31a8,8,0,1,0,11.27,11.36L192.93,81A24,24,0,1,0,159,47L59.76,147.68a40,40,0,1,0,56.53,56.62l82.06-82A8,8,0,0,1,209.66,122.34Z",
  "at": "M128,24a104,104,0,0,0,0,208c21.51,0,44.1-6.48,60.43-17.33a8,8,0,0,0-8.86-13.33C166,210.38,146.21,216,128,216a88,88,0,1,1,88-88c0,26.45-10.88,32-20,32s-20-5.55-20-32V88a8,8,0,0,0-16,0v4.26a48,48,0,1,0,5.93,65.1c6,12,16.35,18.64,30.07,18.64,22.54,0,36-17.94,36-48A104.11,104.11,0,0,0,128,24Zm0,136a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z",
};

function Icon({ n, size = 18 }: { n: string; size?: number }) {
  return (
    <svg viewBox="0 0 256 256" width={size} height={size} fill="currentColor" aria-hidden="true" focusable="false">
      <path d={P[n]} />
    </svg>
  );
}

const details = [
  ["Category", "Photography"],
  ["Address", "Ashbury St, San Francisco"],
  ["Instagram", "@everlight.photo"],
  ["Website", "everlight.photo"],
];

const contacts = [
  { label: "Contact #1", name: "Joshua Green", email: "joshua@everlight.photo", phone: "(415) 555-0142" },
  { label: "Contact #2", name: "Maya Ortiz", email: "maya@everlight.photo", phone: "(415) 555-0178" },
];

export function VendorMock() {
  return (
    <div className={s.stage}>
      <figure
        className={s.card}
        aria-label="A Gatherwise vendor profile with contacts, a linked expense, and a comment thread"
      >
        <div className={s.head}>
          <p className={s.title}>Everlight Photography</p>
          <span className={s.booked}>Booked</span>
        </div>

        <dl className={s.fields}>
          {details.map(([k, v]) => (
            <div key={k} className={s.field}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        <div className={s.contacts}>
          {contacts.map((c) => (
            <div key={c.label} className={s.contact}>
              <p className={s.contactLabel}>{c.label}</p>
              <p className={s.contactName}>{c.name}</p>
              <p className={s.contactLine}>{c.email}</p>
              <p className={s.contactLine}>{c.phone}</p>
            </div>
          ))}
        </div>

        <div className={s.expense}>
          <div className={s.expenseHead}>
            <span className={s.expenseTitle}>
              <Icon n="link-simple" />
              Linked with Expense
            </span>
            <span className={s.open}>Open on Budget</span>
          </div>
          <dl className={s.money}>
            <dt>Actual (Quote)</dt>
            <dd>$6,850.00</dd>
            <dt>Total Paid</dt>
            <dd className={s.paid}>$2,500.00</dd>
            <dt>Remaining</dt>
            <dd>$4,350.00</dd>
          </dl>
          <div className={s.progress}>
            <span className={s.track}>
              <span className={s.fill} style={{ width: "36%" }} />
            </span>
            <span className={s.pct}>36% paid</span>
          </div>
        </div>

        <p className={s.label}>Comments</p>
        <div className={s.composer}>
          <p className={s.message}>
            <span className={s.mention}>@Jessica</span> and <span className={s.mention}>@Dylan</span> reminder the
            remaining payment of $4,350 is due soon
          </p>
          <div className={s.actions}>
            <span className={s.clip}>
              <Icon n="paperclip" size={19} />
            </span>
            <span className={s.mentionBtn}>
              <Icon n="at" size={15} />
              Mention
            </span>
            <span className={s.send}>Send</span>
          </div>
        </div>
      </figure>
      <FloatingBadge title="Balance due Friday — Everlight Photography" meta="$4,350 remaining · 36% paid" />
    </div>
  );
}
