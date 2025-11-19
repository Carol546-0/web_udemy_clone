const { useState } = React;


const navLinks=[{title:"Udemy Business"},{title:"Teach on Udemy"},{title:"My Learning"}];
const heroData={title:"Skills that drive you forward",subtitle:"Get the skills you need for the job you want."};
const categories=["Development","Business","Finance & Accounting","IT & Software","Office Productivity","Personal Development","Design","Marketing"];
const featuredCourses=[{id:1,title:"The Complete JavaScript Course",instructor:"Jonas",price:"E£399",image:"https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&w=800"},{id:2,title:"Python for Everybody",instructor:"Charles",price:"E£299",image:"https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&w=800"}];
const featuredTopics=[{topic:"Web Development",students:"14.5M"},{topic:"Python",students:"9.2M"},{topic:"Excel",students:"3.1M"},{topic:"Java",students:"7.2M"}];
const topCategories=[{name:"Design",image:"https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&w=600"},{name:"Development",image:"https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&w=600"}];
const trustedCompanies=[{name:"Nasdaq"},{name:"Volkswagen"},{name:"Box"},{name:"NetApp"},{name:"Eventbrite"},{name:"TCS"}];


function Navbar(){return(<div className="container"><div className="nav"><div className="logo">Udemy</div><div className="nav-links">{navLinks.map((l,i)=><a key={i}>{l.title}</a>)}</div></div></div>);}
function Hero(){const[query,setQuery]=useState("");return(<div className="container"><div className="hero"><div className="hero-left"><h1>{heroData.title}</h1><p>{heroData.subtitle}</p><div className="search-bar"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search for anything"/><button className="btn-primary">Search</button></div><div className="categories">{categories.map((c,i)=><div key={i} className="category">{c}</div>)}</div></div><div className="hero-right"><div className="hero-illustration"><h3>Learn on your schedule</h3><p className="muted">Short, actionable courses.</p></div></div></div></div>);}
function Courses(){return(<div className="container"><div className="section-title"><h2>Featured courses</h2></div><div className="courses-row">{featuredCourses.map(c=>(<div className="course-card" key={c.id}><img src={c.image}/><h3>{c.title}</h3><div className="course-meta"><div>{c.instructor}</div><div>{c.price}</div></div></div>))}</div></div>);}
function Topics(){return(<div className="container"><div className="section-title"><h2>Explore topics</h2></div><div className="topics-grid">{featuredTopics.map((t,i)=>(<div key={i} className="topic-card"><h3>{t.topic}</h3><p className="muted">{t.students} students</p></div>))}</div></div>);}
function TopCategories(){return(<div className="container"><div className="section-title"><h2>Top categories</h2></div><div className="top-cats">{topCategories.map((t,i)=>(<div key={i} className="top-cat"><img src={t.image}/><div><strong>{t.name}</strong></div></div>))}</div></div>);}
function TrustedCompanies(){return(<div className="container"><div className="trusted"><div><h3>Trusted by companies</h3></div><div className="trusted-logos">{trustedCompanies.map((c,i)=>(<div key={i} className="logo-pill">{c.name}</div>))}</div></div></div>);}
function App(){return(<><Navbar/><Hero/><Courses/><Topics/><TopCategories/><TrustedCompanies/></>);}
ReactDOM.createRoot(document.getElementById("root")).render(<App/>);