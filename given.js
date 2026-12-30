const sm=["240 V DC shunt motor","R_A = 0.05 Ω","R_F = 120 Ω","I_A = 100 A (full load)","1500 rpm","Rotational loss = 1000 W","Find: circuit, counter EMF, total losses, efficiency"],
reg=["LV side: R′_1 = R_2 = 0.002 Ω","X′_1 = X_2 = 0.0045 Ω","R′_c = 10 Ω , X′_m = 15 Ω","150 kVA, 2400/240 V","0.8 lagging power factor","Find: HV-side circuit, voltage regulation"],
both=["Draw and label the approximate circuit","(i) referred to primary","(ii) referred to secondary"],
cmp=["Draw and label the DC compound motor","and the DC compound generator"];
const G={
"Jan 2026 Q1a":["Draw and label the approximate equivalent circuit of a transformer"],
"Jan 2026 Q1b":["20 kVA, 2000/240 V","Z = 85 + j305 Ω (primary)","R_c = 350 Ω","X_m = j75 kΩ","Load = 4 + j2 Ω (secondary)","Find: circuit referred to LV side"],
"Jan 2026 Q2a":["Draw and label a compound DC motor"],
"Jan 2026 Q2b":["300 V DC shunt generator","1500 rpm","R_A = 0.2 Ω","R_F = 200 Ω","I_L = 175 A","Find: circuit, EMF, P_in , P_dev , P_out"],
"July 2026 Q1a":["State FOUR characteristics of an ideal transformer"],
"July 2026 Q1b":["Ideal single-phase transformer","100 kVA, 2300/230 V, 50 Hz","N_2 = 60 turns","Find: I_1 , I_2 , N_1 , maximum flux","New flux if N_1 = 500, same turns ratio"],
"July 2026 Q2a":["DC shunt machine","Draw generator and motor circuits","Write the EMF equation for each"],
"July 2026 Q2b":["250 V self-excited shunt machine","R_A = 0.1 Ω","R_F = 125 Ω","Generator: 1000 rpm, 10 kW load","Motor: 250 V supply, same line current as the load","Find: I_A , EMF, new speed"],
"Jan 2023 Q1a":both,"Jun 2023 Q1a":both,
"Jan 2023 Q1b":["50 kVA, 4800/480 V, single phase","Tests done on primary side","OC: 4800 V, 0.5 A, 400 W","SC: 190 V, 2.5 A, 250 W","Find: parameters and circuit (primary)"],
"Jun 2023 Q1b":reg,"Jun 2024 Q1b":reg,
"Jan 2024 Q1a":["State TWO transformer types used in transmission and distribution"],
"Jan 2024 Q1b":["20 kVA, 8000/277 V, 50 Hz","R_C = 250 kΩ , X_M = 30 kΩ","R_P = 32 Ω , X_P = 45 Ω","R_S = 0.05 Ω , X_S = 0.06 Ω","Find: exact circuit, a, approximate LV circuit"],
"Jun 2024 Q1a":["Draw and label the circuit referred to primary side"],
"Jan 2023 Q2a":cmp,"Jun 2023 Q2c":cmp,"Jan 2023 Q2b":sm,"Jun 2023 Q2d":sm,"Jun 2024 Q2b":sm,
"Jan 2024 Q2a":["State TWO differences between motor and generator"],
"Jan 2024 Q2b":["240 V compound DC motor","R_A = 0.22 Ω","Series field = 0.04 Ω","Shunt field = 200 Ω","I_L = 17.5 A (full load)","1800 rpm","Rotational loss = 250 W","Find: EMF, power flow, P_out , efficiency"],
"Jun 2024 Q2a":["Draw and label a DC compound generator"]};
document.head.insertAdjacentHTML("beforeend",'<style>main{flex-direction:row;gap:16px}#given{width:240px;flex:none;align-self:flex-start;border:2px solid var(--line);border-radius:8px;padding:8px 12px;font-size:15px}#given h2{margin:0 0 4px;font-size:16px}#given ul{margin:0;padding-left:18px}#board{flex:1;min-width:0}@media (max-width:700px){main{flex-direction:column;gap:8px}#given{width:auto;align-self:stretch;box-sizing:border-box}#board{flex:none}}</style>');
$("board").insertAdjacentHTML("beforebegin",'<aside id="given"></aside>');
function given(){
 const k=$("pick").selectedOptions[0].textContent.match(/^\w+ \d{4} Q\d[a-d]/)[0];
 $("given").innerHTML=`<h2>Given</h2><ul>${G[k].map(t=>`<li>${sub(t)}</li>`).join("")}</ul>`;
}
const loadOnly=load;
load=i=>{loadOnly(i);given()};
given();
