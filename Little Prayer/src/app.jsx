const {useState, useEffect} = React;

/* ===== DATA ===== */
const CATEGORIES = prayerCategories;
const PRAYERS = prayers.map(p => ({id:p.prayerId, title:p.prayerTitle, cat:p.categoryId, text:p.prayerText}));

const NAV = [["beranda","Home"],["doa","Kumpulan Doa"]];

/* ===== REUSABLE COMPONENTS ===== */
const Button = ({to, primary, children, ...rest}) =>
  <button className={primary ? "main" : ""} onClick={() => to && go(to)} {...rest}>{children}</button>;
/* ===== SLOT ILUSTRASI ===== */
const Picture = ({file, alt, shape, lazy}) => {
  const [state, setState] = useState("loading");
  return <figure className={"pic "+shape}>
    {state!=="ok" && <span>{alt}</span>}
    {state!=="error" && <img src={"images/"+file} alt={alt} loading={lazy ? "lazy" : "eager"}
      style={{opacity: state==="ok" ? 1 : 0}} onLoad={() => setState("ok")} onError={() => setState("error")}/>}
  </figure>;
};
const CARD_ART = {
  dasar: ["dasar-altar.webp","Anak-anak berdoa di depan altar gereja"],
  harian: ["daily-prayer.webp","Anak perempuan berdoa di dekat jendela"],
  terkasih: ["children-praying.webp","Keluarga berdoa bersama"],
  natal: ["nativity.webp","Bayi Yesus, Maria, dan Yosef"]
};
const Banner = ({category, header}) => {
  const Tag = header ? "div" : "button";
  const [file, alt] = CARD_ART[category.id];
  return <Tag className={"banner "+category.id+(header ? " head" : "")} onClick={header ? undefined : () => go("doa-"+category.id)}>
    <Picture file={file} alt={header ? alt : ""} shape="arch" lazy={!header}/>
    {header ? <h1>{category.name}</h1> : <strong>{category.name}</strong>}
    {!header && <small>{category.description}</small>}
  </Tag>;
};
/* Ilustrasi per doa: letakkan images/doa-<id>.webp, otomatis dipakai */
const FALLBACK = {"malam":"daily-prayer.webp", "keluarga":"children-praying.webp"};
const PrayerArt = ({prayer}) => {
  const fallback = FALLBACK[prayer.id] || CARD_ART[prayer.cat][0];
  const [src, setSrc] = useState("doa-"+prayer.id+".webp");
  return <div className={"art art-"+prayer.id}>
    <img src={"images/"+src} alt={"Ilustrasi "+prayer.title} onError={() => src !== fallback && setSrc(fallback)}/>
  </div>;
};
const Divider = () => <div className="divider" aria-hidden="true">✝</div>;
const Nav = ({route}) =>
  <nav aria-label="Menu utama">
    {NAV.map(([to,label]) =>
      <Button key={to} to={to} aria-current={route===to || route.startsWith(to+"-") ? "page" : undefined}>{label}</Button>)}
  </nav>;

/* ===== TOMBOL PASANG ===== */
const Pasang = () => {
  const [terpasang, setTerpasang] = useState(window.matchMedia("(display-mode: standalone)").matches || navigator.standalone);
  const [pesan, setPesan] = useState("");
  useEffect(() => {
    const on = () => setTerpasang(true);
    window.addEventListener("appinstalled", on);
    return () => window.removeEventListener("appinstalled", on);
  }, []);
  if (terpasang) return null;
  const pasang = () => {
    const p = window.installPrompt;
    if (p) { window.installPrompt = null; p.prompt(); return; }
    setPesan(/iPhone|iPad|iPod/.test(navigator.userAgent)
      ? "Di iPhone: ketuk Bagikan, lalu Tambahkan ke Layar Utama."
      : "Buka menu browser, lalu pilih Instal aplikasi.");
  };
  return <div className="pasang">
    <button onClick={pasang}>Pasang Aplikasi</button>
    <p role="status">{pesan}</p>
  </div>;
};

/* ===== PAGES ===== */
const Home = () => <div className="book">
  <h1 className="brand">Little Prayer</h1>
  <Picture file="home-jesus.webp" alt="Yesus bersama anak-anak yang berdoa di taman" shape="arch hero portrait"/>
  <p>Ayo belajar berdoa dan menyambut kelahiran Yesus dengan hati gembira.</p>
  <div className="row">
    <Button to="mulai" primary>Mulai Berdoa</Button>
    <Button to="doa">Kumpulan Doa</Button>
  </div>
  <Pasang/>
</div>;

const Opening = () => <div className="book">
  <h1>Yuk, Kita Mulai Berdoa!</h1>
  <p>Duduk atau berdiri dengan tenang. Tuhan senang mendengarkanmu.</p>
  <Picture file="sign-of-cross.webp" alt="Anak membuat Tanda Salib" shape="arch hero"/>
  <p><strong>Dalam nama Bapa, dan Putra, dan Roh Kudus. Amin.</strong></p>
  <div className="row"><Button to="doa" primary>Mulai Berdoa</Button></div>
</div>;

const Collection = ({only}) => {
  const c = CATEGORIES.find(x => x.id===only);
  if (!c) return <>
    <h1>Kumpulan Doa</h1>
    <div className="banners">{CATEGORIES.map(x => <Banner key={x.id} category={x}/>)}</div>
  </>;
  return <>
    <Banner category={c} header/>
    <p>{c.description}</p>
    <div className="list">
      {PRAYERS.filter(p => p.cat===c.id).map(p =>
        <Button key={p.id} to={"baca-"+p.id}>{p.title}</Button>)}
    </div>
  </>;
};

const Reading = ({prayer}) => {
  const i = PRAYERS.indexOf(prayer);
  const amen = /\s*Amin\.\s*$/;
  return <article className={"reading "+prayer.cat}>
    <div className="back"><Button to={"doa-"+prayer.cat}>Back</Button></div>
    <PrayerArt key={prayer.id} prayer={prayer}/>
    <div className="page">
      <h1>{prayer.title}</h1>
      <Divider/>
      <p>{prayer.text.replace(amen, "")}</p>
      {amen.test(prayer.text) && <p className="amen">Amin.</p>}
    </div>
    <div className="row">
      <Button to={i>0 ? "baca-"+PRAYERS[i-1].id : null} disabled={i===0}>Doa sebelumnya</Button>
      <Button to={i<PRAYERS.length-1 ? "baca-"+PRAYERS[i+1].id : null} disabled={i===PRAYERS.length-1}>Doa berikutnya</Button>
    </div>
  </article>;
};

/* ===== ROUTER ===== */
let setRouteGlobal = () => {};
function go(to){ setRouteGlobal(to); try { location.hash = to; } catch(e){} }
const fromHash = () => location.hash.slice(1) || "beranda";

function App(){
  const [route, setRoute] = useState(fromHash);
  const firstLoad = React.useRef(true);
  setRouteGlobal = setRoute;
  useEffect(() => {
    const on = () => setRoute(fromHash());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  useEffect(() => {
    window.scrollTo(0,0);
    const h1 = document.querySelector("h1");
    if (!firstLoad.current && h1) { h1.tabIndex = -1; h1.focus({preventScroll:true}); }
    firstLoad.current = false;
  }, [route]);

  const prayer = PRAYERS.find(p => route === "baca-"+p.id);
  let page = <Home/>;
  if (route==="mulai") page = <Opening/>;
  else if (route==="doa") page = <Collection/>;
  else if (CATEGORIES.some(c => route==="doa-"+c.id)) page = <Collection only={route.slice(4)}/>;
  else if (prayer) page = <Reading prayer={prayer}/>;

  return <><Nav route={route}/><main>{page}</main></>;
}
ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
