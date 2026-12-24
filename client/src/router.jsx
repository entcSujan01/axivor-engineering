import { useEffect, useState } from "react";
export const PREVIEW = import.meta.env.VITE_PREVIEW === "1";
// Production uses /service/boq-check; the preview uses #service-boq-check
const read = () => PREVIEW ? location.hash.slice(1) : location.pathname.replace(/^\/|\/$/g, "").replace("/", "-");
const href = (to) => PREVIEW ? "#" + to : "/" + to.replace(/^service-/, "service/");
export function useRoute() {
  const [route, set] = useState(read);
  useEffect(() => {
    const on = () => { set(read()); window.scrollTo(0, 0); };
    addEventListener("popstate", on); addEventListener("hashchange", on);
    return () => { removeEventListener("popstate", on); removeEventListener("hashchange", on); };
  }, []);
  return route;
}
export function Link({ to = "", onClick, ...props }) {
  const go = (e) => {
    onClick?.();
    if (PREVIEW || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); history.pushState({}, "", href(to)); dispatchEvent(new PopStateEvent("popstate"));
  };
  return <a {...props} href={href(to)} onClick={go} />;
}
