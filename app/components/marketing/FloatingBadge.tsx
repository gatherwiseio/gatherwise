import { GatherwiseMark } from "./GatherwiseMark";
import s from "./FloatingBadge.module.css";

// A Gatherwise notification floating over a product mock (a push reminder, an
// alert), in the app's own dark toast style. It sits on a corner of its
// parent (position: relative); the parent's padding on that side, around the
// mock, sets how far it hangs past the mock's edge. Decorative: the mock it
// sits on carries the meaning, so screen readers skip it.
export function FloatingBadge({
  app = "Gatherwise",
  title,
  meta,
  place = "bottom-right",
}: {
  app?: string;
  title: string;
  meta?: string;
  place?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
}) {
  return (
    <div className={`${s.badge} ${s[place.replace("-", "_")]}`} aria-hidden="true">
      <span className={s.icon}>
        <GatherwiseMark size={30} />
      </span>
      <span className={s.body}>
        <span className={s.app}>{app}</span>
        <span className={s.title}>{title}</span>
        {meta && <span className={s.meta}>{meta}</span>}
      </span>
    </div>
  );
}
