const sections = [
  {id:"academic", name:"The Archive", short:"Academic background", title:"A foundation in computing.", body:"I am a third-year Bachelor of Computer Science (Software Development) with Honours student at Universiti Sultan Zainal Abidin (UniSZA). My interests include software development, artificial intelligence and networking. My academic journey has introduced me to programming, web development, database management and computing fundamentals."},
  {id:"careers", name:"Career Studio", short:"Career exploration", title:"Three possible directions.", body:"I explored DevSecOps Engineer, Application Security Analyst and Network Security Engineer. DevSecOps connects security with the software delivery lifecycle; Application Security focuses on identifying weaknesses in applications; Network Security focuses on protecting network infrastructure, access and communications."},
  {id:"selected", name:"Security Lab", short:"Selected career", title:"Why DevSecOps?", body:"I am currently most interested in DevSecOps because it combines software development with security practices. It encourages security to be considered during planning, coding, building, testing and deployment. This is a career direction I want to explore further, not a claim that I already have professional DevSecOps experience."},
  {id:"future", name:"Future Observatory", short:"Future prospects", title:"Security keeps evolving.", body:"AI-assisted security, software supply-chain security and Zero Trust principles are important areas to understand. They increase the need for critical evaluation, secure automation, dependency awareness, identity management and least-privilege access."},
  {id:"skills", name:"Skills Workshop", short:"Skills and competency gaps", title:"A realistic skills snapshot.", body:"My current foundation includes programming and web development, MySQL, Git and GitHub, basic Docker use, Ubuntu/Linux exposure and AI chatbot integration. I still need structured hands-on practice in CI/CD security, container security, network security tools, secure testing, scripting and incident analysis."},
  {id:"roadmap", name:"Roadmap Station", short:"Career development plan", title:"Turn intention into evidence.", body:"My plan is to strengthen fundamentals in the short term, build practical secure-delivery projects in the medium term, and prepare a documented portfolio and internship applications in the longer term. Progress will be measured through lab notes, repositories, project demos and learning records."},
  {id:"reflection", name:"Reflection House", short:"Reflection", title:"Learning with a clearer direction.", body:"Career exploration has shown me that security is not just about tools. It requires understanding systems, identifying risks, communicating findings and improving solutions. I have a software development foundation, but I need more hands-on experience in networking, security testing and automation."},
  {id:"evidence", name:"Evidence Gallery", short:"Evidence and references", title:"Show the work behind the claims.", body:"This section is designed for genuine certificates, project screenshots and technical learning evidence. Replace each placeholder with your own evidence. Keep private information, credentials and API keys out of the public portfolio."}
];

const modal = document.getElementById("chapterModal");
const modalBody = document.getElementById("modalBody");
const modalKicker = document.getElementById("modalKicker");
let activeIndex = 0;

function openChapter(id){
  activeIndex = sections.findIndex(s => s.id === id);
  if(activeIndex < 0) return;
  const s = sections[activeIndex];
  modalKicker.textContent = `DESTINATION / ${String(activeIndex+1).padStart(2,"0")} — ${s.name.toUpperCase()}`;
  modalBody.innerHTML = `<div class="modal-index">${s.short.toUpperCase()}</div><h2>${s.title}</h2><p>${s.body}</p><a class="pill-button" href="#${s.id}" data-enter>Enter full chapter <span>↗</span></a>`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
}
function closeChapter(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
}
document.querySelectorAll(".building").forEach(btn => btn.addEventListener("click",()=>openChapter(btn.dataset.section)));
document.querySelectorAll("[data-close],#modalClose").forEach(el=>el.addEventListener("click",closeChapter));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeChapter();});
document.getElementById("modalNext").addEventListener("click",()=>{
  const next = sections[(activeIndex+1)%sections.length];
  openChapter(next.id);
});
modalBody.addEventListener("click",e=>{if(e.target.closest("[data-enter]"))closeChapter();});

const destinationList = document.getElementById("destinationList");
sections.forEach((s,i)=>{
  const a=document.createElement("a");
  a.href=`#${s.id}`;
  a.textContent=`${String(i+1).padStart(2,"0")} / ${s.short.toUpperCase()}`;
  destinationList.appendChild(a);
});

document.querySelectorAll(".expand-btn").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const card=btn.closest(".career-card");
    const expanded=card.classList.toggle("expanded");
    btn.innerHTML=expanded?'Close details <span>−</span>':'Explore role <span>↗</span>';
  });
});

const menuToggle=document.getElementById("menuToggle");
menuToggle?.addEventListener("click",()=>{
  const dock=document.querySelector(".bottom-dock");
  const visible=dock.classList.toggle("dock-open");
  menuToggle.setAttribute("aria-expanded",String(visible));
});

const revealTargets=document.querySelectorAll(".chapter,.intro-strip,.village-section,.hero-art");
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.08});
  revealTargets.forEach(el=>observer.observe(el));
}
document.querySelectorAll(".building").forEach((el,i)=>{
  el.style.setProperty("--delay",`${i*70}ms`);
});
