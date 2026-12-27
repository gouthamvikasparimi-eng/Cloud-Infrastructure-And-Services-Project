const tanks = [
  {id:"TANK 01",name:"Main overhead tank",capacity:10000,level:82},
  {id:"TANK 02",name:"Block B overhead tank",capacity:8000,level:34},
  {id:"TANK 03",name:"Block C overhead tank",capacity:6000,level:91}
];
let autoMode = true;
let pumpOn = true;
let toastTimer;
const $ = id => document.getElementById(id);
const fmt = n => Math.round(n).toLocaleString("en-IN");

function renderTanks(){
  const grid = $("tankGrid");
  grid.innerHTML = tanks.map(t=>{
    const low = t.level < 40, high = t.level >= 95;
    const status = low ? "Low level" : high ? "Near full" : "Normal";
    const liters = Math.round(t.capacity*t.level/100);
    return `<article class="tank-card">
      <div class="tank-card-head"><span class="tank-id">${t.id}</span><span class="status-pill ${low||high?'warning':'good'}">● ${status}</span></div>
      <div class="tank-visual"><div class="tank-shell"><div class="tank-fill ${low?'low':''}" style="height:${t.level}%"></div><span class="tank-waterline"></span></div><div class="tank-percent">${t.level}<small>%</small></div></div>
      <div class="tank-name">${t.name}</div><div class="tank-meta"><span>Capacity</span><b>${fmt(t.capacity)} L</b></div><div class="tank-meta"><span>Current volume</span><b>${fmt(liters)} L</b></div>
    </article>`;
  }).join("");
  const totalCapacity=tanks.reduce((s,t)=>s+t.capacity,0);
  const stored=tanks.reduce((s,t)=>s+t.capacity*t.level/100,0);
  const avg=Math.round(stored/totalCapacity*100);
  $("totalStored").textContent=fmt(stored);
  $("avgLevel").textContent=avg;
  $("avgProgress").style.width=avg+"%";
  $("heroLevel").textContent=avg+"%";
  $("heroWater").style.height=avg+"%";
  $("activePumps").textContent=pumpOn?1:0;
  $("navAlertCount").textContent=tanks.filter(t=>t.level<40||t.level>=95).length;
}
function showToast(message){
  const el=$("toast");el.textContent=message;el.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600);
}
function simulate(){
  tanks.forEach(t=>{const delta=Math.round((Math.random()*10)-5);t.level=Math.max(12,Math.min(98,t.level+delta));});
  renderTanks();
  $("flowRate").innerHTML=(pumpOn?(20+Math.random()*8).toFixed(1):"0.0")+' <small>L/min</small>';
  $("lastSync").textContent="just now";
  showToast("Demo sensor readings updated.");
}
$("simulateBtn").addEventListener("click",simulate);
$("refreshBtn").addEventListener("click",simulate);
$("pumpToggle").addEventListener("change",e=>{
  pumpOn=e.target.checked;
  $("pumpStatusText").textContent=pumpOn?"Running normally":"Stopped manually";
  $("motorStatus").textContent=pumpOn?"Active":"Standby";
  $("flowRate").innerHTML=(pumpOn?"24.6":"0.0")+' <small>L/min</small>';
  renderTanks();showToast(pumpOn?"Demo pump switched ON.":"Demo pump switched OFF.");
});
$("autoToggle").addEventListener("click",()=>{
  autoMode=!autoMode;
  $("autoToggle").textContent=autoMode?"Disable auto mode":"Enable auto mode";
  $("autoToggle").style.color=autoMode?"#52747c":"#b27b42";
  $("autoToggle").style.borderColor=autoMode?"#dce8e9":"#eed9bf";
  showToast(autoMode?"Automatic mode enabled.":"Automatic mode disabled.");
});
$("chartRange").addEventListener("change",e=>{
  const month=e.target.value==="month";
  $("chartTotal").innerHTML=(month?"186,420":"42,860")+' <small>L</small>';
  $("chartLabels").innerHTML=(month?["Week 1","Week 2","Week 3","Week 4"]:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]).map(x=>`<span>${x}</span>`).join("");
  const path=month?"M0 110 C55 90 75 100 120 76 S190 98 240 65 S310 72 360 48 S440 62 480 30 S550 44 600 18":"M0 95 C40 80 50 110 100 82 S160 70 200 94 S260 45 300 60 S360 75 400 48 S460 65 500 35 S560 45 600 20";
  $("chartLine").setAttribute("d",path);$("chartArea").setAttribute("d",path+" L600 190 L0 190Z");
});
$("menuBtn").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",()=>{
  document.querySelectorAll(".nav-link").forEach(x=>x.classList.remove("active"));
  link.classList.add("active");$("sidebar").classList.remove("open");
}));
const now=new Date();
$("currentDate").textContent=now.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
renderTanks();
setInterval(()=>{
  // Small passive changes make this a live-looking frontend demonstration.
  if(Math.random()>.55){tanks.forEach(t=>{if(t.level>18&&t.level<95)t.level+=Math.random()>.5?1:-1;});renderTanks();}
  $("lastSync").textContent="just now";
},12000);
