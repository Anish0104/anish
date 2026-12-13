/**
 * Runs before first paint so the correct theme class is on <html> by the
 * time anything renders. Light is the default when nothing is stored.
 */
// Also stamps the visitor's time of day on <html> (data-daypart) so the desk
// and the wall light are right on the first frame. DayPart keeps it current.
const script = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"){document.documentElement.classList.add("dark")}}catch(e){}try{var h=new Date().getHours();var p=h>=5&&h<11?"morning":h>=11&&h<17?"afternoon":h>=17&&h<20?"evening":"night";document.documentElement.setAttribute("data-daypart",p);if(h<5)document.documentElement.setAttribute("data-late","true")}catch(e){}})();`;

export default function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
