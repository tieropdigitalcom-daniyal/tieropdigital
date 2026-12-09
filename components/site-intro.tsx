/**
 * Opening animation, once per visit: the Tierop mark sharpens out of a blur, a cyan
 * line draws across the screen, then the screen splits open along that line and the
 * hero rises in. Pure CSS after a tiny inline script picks "play" or "skip"
 * (already seen this visit, or reduced motion). Without JS it never shows.
 */
const script = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem("tierop-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("intro-skip");return}sessionStorage.setItem("tierop-intro","1")}catch(e){}d.classList.add("intro-play");setTimeout(function(){d.classList.add("intro-done")},3100)})();`;

export function SiteIntro() {
  return <>
    <script dangerouslySetInnerHTML={{ __html: script }} />
    <div className="site-intro" aria-hidden="true">
      <span className="si-panel si-top" />
      <span className="si-panel si-bottom" />
      <span className="si-line" />
      <span className="si-center"><img src="/assets/tierop-logo-384.webp" alt="" width="150" height="150" /><span className="si-tag">BEYOND ORDINARY</span></span>
    </div>
  </>;
}
