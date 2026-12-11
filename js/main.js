const $=(s,e=document)=>[...e.querySelectorAll(s)],W="919214865832",send=t=>location.href="https://wa.me/"+W+"?text="+encodeURIComponent(t);
document.documentElement.classList.add("js");
const io=new IntersectionObserver(a=>a.forEach(e=>e.isIntersecting&&e.target.classList.add("in")));$(".r").forEach(e=>io.observe(e));
menu.onclick=()=>$("nav")[0].classList.toggle("open");
let i=0;const s=$(".slides img");s.length&&setInterval(()=>{s[i].classList.remove("on");i=(i+1)%s.length;s[i].classList.add("on")},3500);
$(".f").forEach(b=>b.onclick=()=>{$(".f").forEach(x=>x.classList.toggle("on",x.dataset.f==b.dataset.f));$("[data-c]").forEach(c=>c.hidden=b.dataset.f!="All"&&c.dataset.c!=b.dataset.f)});
document.head.insertAdjacentHTML("beforeend","<style>[hidden]{display:none!important}</style>");
const q=new URLSearchParams(location.search);
$(".df").forEach(f=>{q.get("c")&&(f.cause.value=q.get("c"));q.get("a")&&(f.amount.value=q.get("a"));$("[data-a]",f).forEach(b=>b.onclick=()=>{f.amount.value=b.dataset.a;$("[data-a]",f).forEach(x=>x.classList.toggle("on",x==b))});f.onsubmit=e=>{e.preventDefault();send(`Donation request\nName: ${f.elements.name.value}\nMobile: ${f.phone.value}\nAmount: ₹${f.amount.value}\nCause: ${f.cause.value}`)}});
$(".mf").forEach(f=>f.onsubmit=e=>{e.preventDefault();send(`Name: ${f.n.value}\nMobile: ${f.p.value}\n${f.m.value}`)});
let seen;try{seen=sessionStorage.pop}catch(e){}
if(!seen&&!location.hash&&!location.pathname.includes("donate"))setTimeout(()=>{pop.classList.add("open");try{sessionStorage.pop=1}catch(e){}},900);
$(".x")[0].onclick=()=>pop.classList.remove("open");
$(".modal").forEach(m=>m.addEventListener("click",e=>e.target.closest(".card")||m.classList.remove("open")));
$(".gal figure").forEach(g=>g.onclick=()=>{$("img",lb)[0].src=$("img",g)[0].src;lb.classList.add("open")});