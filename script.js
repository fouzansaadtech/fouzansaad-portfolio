document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".about-card");

    window.addEventListener("scroll", () => {

        cards.forEach(card => {

            const top = card.getBoundingClientRect().top;

            if (top < window.innerHeight - 80) {
                card.classList.add("show");
            }

        });

    });

    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {

        let count = 0;

        const target = Number(counter.dataset.target);

        const update = () => {

            count += Math.ceil(target / 50);

            if (count < target) {

                counter.innerHTML = count;

                requestAnimationFrame(update);

            } else {

                counter.innerHTML = target + "+";

            }

        };

        update();

    });

    const typing = document.getElementById("typing");

    if (typing) {

        const text = "About Me";

        let i = 0;

        (function type() {

            if (i < text.length) {

                typing.innerHTML += text.charAt(i);

                i++;

                setTimeout(type, 100);

            }

        })();

    }

});
/* ==========================================
   Scroll Reveal
========================================== */

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {

    reveals.forEach((item) => {

        const top = item.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {

            item.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();
/* ==========================================
   Typing Animation
========================================== */

new Typed(".typing", {

    strings: [

        "Data Analyst",

        "SQL Developer",

        "Business Analyst",

        "ML Model Developer"

    ],

    typeSpeed: 70,

    backSpeed: 45,

    backDelay: 1500,

    loop: true

});
/* ==========================================
   Back To Top
========================================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
/* ==========================================
   Mobile Menu
========================================== */

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});
/* ==========================================
   Active Navigation
========================================== */

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});
/* ==========================================
   Cursor Glow
========================================== */

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

    glow.style.left=e.clientX+"px";

    glow.style.top=e.clientY+"px";

});

/* ==========================================
   Neural network background
========================================== */

(function(){
    const cv=document.getElementById("netbg");
    if(!cv||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const ctx=cv.getContext("2d");let W,H,pts=[];
    function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;
        pts=Array.from({length:Math.min(70,Math.floor(W/20))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}
    size();addEventListener("resize",size);
    (function draw(){
        ctx.clearRect(0,0,W,H);
        pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1});
        for(let i=0;i<pts.length;i++){
            for(let j=i+1;j<pts.length;j++){
                const d=Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y);
                if(d<130){ctx.strokeStyle="rgba(34,211,238,"+(1-d/130)*.35+")";ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.stroke()}
            }
            ctx.fillStyle="rgba(167,139,250,.8)";ctx.beginPath();ctx.arc(pts[i].x,pts[i].y,2,0,7);ctx.fill();
        }
        requestAnimationFrame(draw);
    })();
})();

/* ==========================================
   Intro animation (plays once per visit)
========================================== */

(function(){
    const intro=document.getElementById("intro");
    if(!intro)return;
    try{if(sessionStorage.getItem("introSeen")){intro.remove();return}}catch(e){}
    document.body.classList.add("intro-lock");

    // build the neural network drawing
    const svg=document.getElementById("inet"),NS="http://www.w3.org/2000/svg";
    const layers=[
        {x:150,ys:[60,130,200,270],c:"#22d3ee"},
        {x:300,ys:[40,105,170,235,300],c:"#8b5cf6"},
        {x:450,ys:[90,170,250],c:"#ec4899"}
    ];
    const add=(tag,at,parent)=>{const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);(parent||svg).appendChild(e);return e};
    const lines=add("g",{}),dots=add("g",{});
    let k=0;
    function edge(x1,y1,x2,y2,d){
        add("line",{x1,y1,x2,y2,class:"e",style:"animation-delay:"+(d)+"s"},lines);
        add("line",{x1,y1,x2,y2,class:"p",style:"animation-delay:"+(d+1.2)+"s,"+(d+1.2+(k++%5)*.25)+"s"},lines);
    }
    for(let l=0;l<layers.length-1;l++)
        layers[l].ys.forEach((y1,a)=>layers[l+1].ys.forEach((y2,b)=>edge(layers[l].x,y1,layers[l+1].x,y2,.5+l*.5+((a+b)%4)*.1)));
    layers[2].ys.forEach(y=>edge(450,y,512,170,2));
    layers.forEach((L,li)=>L.ys.forEach((y,i)=>{
        const c=add("circle",{cx:L.x,cy:y,r:9,fill:L.c,class:"n",style:"color:"+L.c+";animation-delay:"+(li*.45+i*.1)+"s"},dots);
    }));

    // spreadsheet cells in the left panel
    const gr=document.getElementById("igrid");
    if(gr){for(let i=0;i<24;i++){const c=document.createElement("i");c.style.setProperty("--r",(Math.random()).toFixed(2));c.style.setProperty("--d","1.7s");if(i<6)c.className="h";else if(Math.random()<.3)c.className=Math.random()<.5?"v":"w";gr.appendChild(c)}}

    function finish(){
        if(intro.classList.contains("done"))return;
        intro.classList.add("done");
        document.body.classList.remove("intro-lock");
        try{sessionStorage.setItem("introSeen","1")}catch(e){}
        setTimeout(()=>intro.remove(),1200);
    }
    setTimeout(finish,6400);
})();

/* ==========================================
   Header background after scrolling
========================================== */
(function(){
    const header=document.querySelector("header");
    const update=()=>header.classList.toggle("scrolled",window.scrollY>10);
    window.addEventListener("scroll",update);
    update();
})();

/* ==========================================
   Projects carousel: arrows and dots
========================================== */
(function(){
    const track=document.getElementById("pjTrack"),dots=document.getElementById("pjDots");
    if(!track||!dots)return;
    const prev=document.querySelector(".pj-prev"),next=document.querySelector(".pj-next");
    const step=()=>track.clientWidth+20;
    const pages=()=>Math.max(1,Math.ceil((track.scrollWidth-20)/step()));
    const page=()=>track.scrollLeft>=track.scrollWidth-track.clientWidth-5?pages()-1:Math.round(track.scrollLeft/step());
    const go=i=>track.scrollTo({left:i*step(),behavior:"smooth"});
    function mark(){
        const p=page();
        [...dots.children].forEach((d,i)=>d.classList.toggle("on",i===p));
        prev.disabled=p===0;
        next.disabled=p===pages()-1;
    }
    function build(){
        dots.innerHTML="";
        for(let i=0;i<pages();i++){
            const b=document.createElement("button");
            b.type="button";
            b.setAttribute("aria-label","Projects page "+(i+1));
            b.onclick=()=>go(i);
            dots.appendChild(b);
        }
        mark();
    }
    prev.onclick=()=>go(page()-1);
    next.onclick=()=>go(page()+1);
    track.addEventListener("scroll",mark);
    window.addEventListener("resize",build);
    build();
})();
