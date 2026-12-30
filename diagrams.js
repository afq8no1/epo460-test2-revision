const L=(d)=>`<path d="${d}"/>`,T=(x,y,t,a="middle")=>`<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const dot=x=>`<circle cx="${x}" cy="60" r="4"/><circle cx="${x}" cy="240" r="4"/>`;
const hr=(x,t)=>L(`M${x} 60h10v-11h60v22h-60v-11M${x+70} 60h10`)+T(x+40,38,t);
const hl=(x,t)=>L(`M${x} 60h10${"a7.5 7.5 0 0 1 15 0".repeat(4)}h10`)+T(x+40,38,t);
const vr=(x,t)=>L(`M${x} 60v50h-12v80h24v-80h-12M${x} 190v50`)+T(x+17,155,t,"start");
const vl=(x,t)=>L(`M${x} 60v46${"a11 11 0 0 1 0 22".repeat(4)}v46`)+T(x+17,155,t,"start");
// Approximate transformer circuit: [input, Rc, Xm, Req, Xeq, output or load]
const tr=(a,note)=>{const load=a[5][0]==="Z";return[
 [dot(50)+dot(590)+L("M50 60H340M420 60H440M520 60H590M50 240H590")+T(50,155,a[0],"start")+(load?"":T(590,155,a[5],"end")),"Draw the two rails and label the input and output voltages."],
 [vr(160,a[1])+vl(260,a[2]),"Core branch: R_c in parallel with jX_m, placed at the input."],
 [hr(340,a[3])+hl(440,a[4]),"Series branch: winding resistance and leakage reactance."],
 [T(95,82,"I_1 →")+T(215,100,"I_0 ↓")+T(315,82,"I_2 →")+(load?L("M590 60v50h-12v80h24v-80h-12M590 190v50")+T(570,215,a[5],"end"):""),note]]};
const mc=(motor,comp,v={})=>[
 [dot(560)+L("M120 240H560M300 60H560"+(comp?"":"M120 60H300"))+T(550,155,v.vt||"V_T","end"),(motor?"Motor: supply":"Generator: load")+" on the terminals."],
 [L("M120 60v15h-12v55h24v-55h-12M120 130v22M120 208v32")+`<circle cx="120" cy="180" r="28" fill="none"/>`+T(120,187,motor?"E_A":"E_G")+T(100,108,v.ra||"R_A","end"),"Armature: R_A in series with the EMF source."],
 [vl(300,v.rf||"R_sh"),"Shunt field across the terminals."],
 ...(comp?[[L("M120 60h50M250 60h50")+hl(170,"R_se"),"Compound adds a series field (long shunt shown)."]]:[]),
 [T(440,48,motor?"← I_L":"I_L →")+T(108,50,motor?"I_A ↓":"I_A ↑")+T(278,100,"I_f ↓","end"),motor?"I_L = I_A + I_f , E_A = V_T − I_A R"+(comp?"_tot":"_A"):"I_A = I_L + I_f , E_G = V_T + I_A R"+(comp?"_tot":"_A")]];
const bx=(x,t,u)=>`<rect x="${x}" y="80" width="130" height="70" fill="none"/>`+T(x+65,108,t)+T(x+65,136,u);
const D=[
["Transformer, referred to primary","Approximate equivalent circuit (Jan 26, Jan 23, Jun 23, Jun 24).",tr(["V_1","R_c","jX_m","R_eq1","jX_eq1","aV_2"],"R_eq1 = R_1 + a²R_2 , X_eq1 = X_1 + a²X_2")],
["Transformer, referred to secondary","Approximate equivalent circuit.",tr(["V_1/a","R_c/a²","jX_m/a²","R_eq2","jX_eq2","V_2"],"R_eq2 = R_2 + R_1/a² , X_eq2 = X_2 + X_1/a²")],
["Jan 2026 Q1b circuit","Referred to the low-voltage side.",tr(["240 V","5.04 Ω","j1080 Ω","1.224 Ω","j4.392 Ω","Z_L = 4+j2 Ω"],"Add the load as given. R_c uses the printed 350 Ω.")],
["Jan 2023 Ch3 Q1b circuit","Referred to the primary side.",tr(["4800 V","57.6 kΩ","j9.74 kΩ","40 Ω","j64.62 Ω","aV_2"],"Values from the open and short circuit tests.")],
["Jun 2023 / 2024 Ch3 Q1b circuit","Referred to the high-voltage side.",tr(["V_1","1000 Ω","j1500 Ω","0.4 Ω","j0.9 Ω","2400 V"],"V_1 = 2453.9 V at full load, 0.8 lagging.")],
["Jan 2024 Ch3: exact circuit","Part (i), with the given values.",[
 [dot(25)+dot(615)+L("M25 240H345M25 60H40M120 60H125M205 60H345M385 240H615M385 60H420M500 60H505M585 60H615")+T(30,155,"V_P","start")+T(610,155,"V_S","end"),"Primary and secondary terminals."],
 [hr(40,"R_P 32")+hl(125,"jX_P 45"),"Primary winding impedance."],
 [vr(230,"")+vl(285,"")+T(215,265,"R_C 250k")+T(300,265,"jX_M 30k"),"Core branch."],
 [vl(345,"")+vl(385,"")+L("M365 100v100M371 100v100")+T(368,265,"N_P : N_S"),"Ideal transformer, a = 28.88."],
 [hr(420,"R_S 0.05")+hl(505,"jX_S 0.06"),"Secondary winding impedance."]]],
["Jan 2024 Ch3: approximate, LV side","Part (iii).",tr(["V_P/a","299.7 Ω","j35.97 Ω","0.0884 Ω","j0.114 Ω","V_S"],"V_P/a = 277 V , V_S = 277 V , I_2 = 72.2 A.")],
["Shunt generator","July 2026 Q2a. Jan 2026 Q2b(i): 300 V, R_A 0.2, R_F 200.",mc(false,false)],
["Shunt motor","July 2026 Q2a and Ch4 Q2b(i): 240 V, R_A 0.05, R_F 120.",mc(true,false)],
["Compound DC motor","Jan 2026 Q2a, Jan / Jun 2023 Q2a.",mc(true,true)],
["Compound DC generator","Jan / Jun 2023 and Jun 2024 Q2a.",mc(false,true)],
["Jan 2024 Ch4: power flow","Compound motor, part (ii).",[
 [bx(20,"P_in","4200 W"),"Electrical input."],
 [L("M150 115h90m-10-6 10 6-10 6M195 115v90m-6-10 6 10 6-10")+T(195,230,"Copper 357.1 W")+bx(240,"P_dev","3842.9 W"),"Take away copper losses."],
 [L("M370 115h120m-10-6 10 6-10 6M430 115v90m-6-10 6 10 6-10")+T(430,230,"Rotational 250 W")+bx(490,"P_out","3592.9 W"),"Take away rotational loss to get shaft output."]]]
];
document.head.insertAdjacentHTML("beforeend","<style>#board svg{width:100%;font-size:17px}#board svg path,#board svg rect,#board svg circle{stroke:currentColor;stroke-width:2}#board svg text{fill:currentColor}#board svg g:last-child{color:var(--hi)}</style>");
D.forEach(x=>{$("pick").add(new Option("Draw: "+x[0],Q.length));Q.push([x[0],x[1],x[2],true])});
const sv=s=>s.replace(/_([A-Za-z0-9]+)/g,'<tspan baseline-shift="sub" font-size="70%">$1</tspan>');
const textShow=show;
show=animate=>{
 if(!Q[q][3])return textShow(animate);
 const st=Q[q][2];
 board.innerHTML=`<svg viewBox="0 0 640 280">${st.slice(0,s+1).map(p=>`<g>${p[0].replace(/(<text[^>]*>)(.*?)(<\/text>)/g,(m,a,t,b)=>a+sv(t)+b)}</g>`).join("")}</svg>`;
 $("say").innerHTML=sub(st[s][1]);$("fill").style.width=(s+1)/st.length*100+"%";
 if(!animate||calm)return;
 board.querySelectorAll("g:last-child path").forEach(p=>{const n=p.getTotalLength();p.animate([{strokeDasharray:n,strokeDashoffset:n},{strokeDasharray:n,strokeDashoffset:0}],1200/spd)});
 board.querySelectorAll("g:last-child text").forEach(t=>t.animate([{opacity:0},{opacity:1}],{duration:600/spd,delay:700/spd,fill:"backwards"}));
};
