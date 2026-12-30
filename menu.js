const extra=(title,line,say)=>Q.push([title,"Theory answer. Say it before reading it.",[[line,say]]])-1;
const tI=extra("Ideal transformer","Ideal transformer","No winding resistance; no leakage flux; no core loss; infinite permeability (no magnetising current)."),
tT=extra("Transformer types","Power transformer , distribution transformer","Power transformers serve transmission; distribution transformers step down to consumers."),
tD=extra("Motor vs generator","Motor vs generator","1. Motor turns electrical into mechanical; generator does the reverse. 2. Motor E = V − I_A R_A; generator E = V + I_A R_A.");
const P={
"Jan 2026":{"Jan 2026":[["Q1a: circuit, primary side",10],["Q1a: circuit, secondary side",11],["Q1b: working",2],["Q1b: draw the circuit",12],["Q2a: draw compound motor",19],["Q2b(i): draw the generator",17],["Q2b(ii–iii): working",3]]},
"July 2026":{"July 2026":[["Q1a: ideal transformer",tI],["Q1b: working",0],["Q2a: draw shunt generator",17],["Q2a: draw shunt motor",18],["Q2b: working",1]]},
"Chapter 3":{
"Jan 2023":[["Q1a(i): primary side",10],["Q1a(ii): secondary side",11],["Q1b: working",4],["Q1b: draw the circuit",13]],
"Jun 2023":[["Q1a(i): primary side",10],["Q1a(ii): secondary side",11],["Q1b: draw the circuit",14],["Q1b: regulation",5]],
"Jan 2024":[["Q1a: two types",tT],["Q1b(i): exact circuit",15],["Q1b(ii): turns ratio and values",6],["Q1b(iii): draw LV circuit",16]],
"Jun 2024":[["Q1a: primary side",10],["Q1b: draw the circuit",14],["Q1b: regulation",5]]},
"Chapter 4":{
"Jan 2023":[["Q2a: compound motor",19],["Q2a: compound generator",20],["Q2b(i): draw shunt motor",18],["Q2b(ii–iv): working",7]],
"Jun 2023":[["Q2c: compound motor",19],["Q2c: compound generator",20],["Q2d: draw shunt motor",18],["Q2d: working",7]],
"Jan 2024":[["Q2a: two differences",tD],["Q2b(i, iii): working",8],["Q2b(ii): power flow",21]],
"Jun 2024":[["Q2a: compound generator",20],["Q2b: draw shunt motor",18],["Q2b: working",7]]}};
document.head.insertAdjacentHTML("beforeend",'<style>#cards{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:8px}#cards button{padding:14px 4px;font-weight:600;cursor:pointer}#cards button[aria-pressed=true]{border-color:var(--hi);color:var(--hi);box-shadow:inset 0 -3px var(--hi)}</style>');
$("pick").insertAdjacentHTML("beforebegin",'<div id="cards"></div>');
function openPaper(name){
 $("pick").innerHTML=Object.entries(P[name]).map(([g,items])=>`<optgroup label="${g}">${items.map(([t,i])=>`<option value="${i}">${g} ${t}</option>`).join("")}</optgroup>`).join("");
 [...$("cards").children].forEach(b=>b.setAttribute("aria-pressed",b.textContent===name));
 load(+$("pick").value);
}
Object.keys(P).forEach(n=>{const b=document.createElement("button");b.textContent=n;b.onclick=()=>openPaper(n);$("cards").append(b)});
openPaper("Jan 2026");
