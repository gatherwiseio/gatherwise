// The site index renders the index_new design. The implementation lives in
// app/index_new/ (still reachable at /index_new); re-exporting it here keeps the
// homepage and that route in sync from one source. The previous homepage
// (index_v2) is kept, hidden from search, at /index_old.
export { default, metadata } from "./index_new/page";
