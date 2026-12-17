
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>HAMX Mining</title>
<link rel="icon" type="image/png"
href="./eb701e6c-5d74-4d38-94bc-a64b78f4238d.png">
<script src="https://unpkg.com/@tonconnect/ui@latest/dist/tonconnect-ui.min.js"></script>

<style>
*{box-sizing:border-box}
body{
 margin:0;background:#071326;color:white;
 font-family:Arial,sans-serif;
}
header{
 text-align:center;padding:25px 12px;
 background:linear-gradient(135deg,#173c6b,#071326);
 border-bottom:2px solid #d6ad4b;
}
.logo-img{
 width:90px;height:90px;object-fit:contain;
 border-radius:15px;
}
.logo{
 font-size:34px;font-weight:bold;
 color:#f0c65e;letter-spacing:4px;
}
header p{color:#b9c9df}
.container{max-width:480px;margin:auto;padding:14px}
.card{
 background:linear-gradient(145deg,#183657,#0c1b31);
 border:1px solid #b18b3e;
 border-radius:16px;padding:18px;
 margin:14px 0;text-align:center;
}
h2{color:#edc65d;font-size:19px}
.balance{
 font-size:36px;color:#f4cc60;font-weight:bold;
}
.small{font-size:12px;color:#a9bdd7;line-height:1.6}
button{
 background:linear-gradient(90deg,#bd892c,#f3d47b);
 color:#071326;border:0;border-radius:10px;
 padding:13px;font-size:14px;font-weight:bold;
 width:100%;margin-top:10px;cursor:pointer;
}
button:disabled{opacity:.45;cursor:not-allowed}
.secondary{
 background:#193c65;color:white;
 border:1px solid #52749c;
}
nav{
 display:grid;grid-template-columns:repeat(4,1fr);
 gap:6px;margin:15px 0;
}
nav button{font-size:11px;padding:12px 2px;margin:0}
.task{
 background:#091b30;border:1px solid #345274;
 padding:14px;border-radius:10px;
 margin:10px 0;text-align:left;
}
.progress{
 height:12px;background:#071326;
 border-radius:10px;overflow:hidden;margin:15px 0;
}
.bar{height:100%;width:0%;background:#edc45c}
.status{
 padding:10px;border-radius:9px;
 background:#091b30;margin:10px 0;
 color:#e8c45e;font-size:12px;
}
footer{text-align:center;color:#8298b6;
 padding:20px;font-size:12px}
.hidden{display:none}
</style>
</head>

<body>

<header>
 <img class="logo-img"
 src="./eb701e6c-5d74-4d38-94bc-a64b78f4238d.png"
 alt="HAMX Logo">
 <div class="logo">HAMX</div>
 <p>MINING NETWORK</p>
 <div id="walletStatus" class="small">
 Wallet not connected
 </div>
 <div id="tonConnect"></div>
</header>

<div class="container">

<nav>
 <button onclick="show('home')">HOME</button>
 <button onclick="show('rewards')">REWARDS</button>
 <button onclick="show('tasks')">TASKS</button>
 <button onclick="show('invite')">INVITE</button>
</nav>

<section id="home">

 <div class="card">
  <h2>YOUR HAMX BALANCE</h2>
  <div class="balance" id="balance">0.0000</div>
  <p class="small">HAMX Mining Balance</p>
  <div class="status">Prototype balance – not withdrawable</div>
 </div>

 <div class="card">
  <h2>24 HOURS MINING</h2>
  <div id="timer" class="balance">24:00:00</div>
  <div class="progress">
   <div class="bar" id="bar"></div>
  </div>
  <p class="small">Demo mining rate: 1 HAMX / hour</p>
  <button id="mineButton" onclick="startMining()">
   START DEMO MINING
  </button>
  <p class="small" id="mineStatus">
   Mining is not active
  </p>
 </div>

 <div class="card">
  <h2>TON WALLET</h2>
  <p class="small">
   Connect your Tonkeeper wallet securely using TonConnect.
  </p>
  <div id="walletInfo" class="status">
   No wallet connected
  </div>
  <p class="small">
   No recovery phrase or private key is ever required.
  </p>
 </div>

 <div class="card">
  <h2>WITHDRAWAL</h2>
  <p class="balance" style="font-size:24px">
   10,000 HAMX
  </p>
  <p class="small">
   Minimum withdrawal threshold.
   Real withdrawals will be enabled after secure server
   and token contract integration.
  </p>
  <button disabled>WITHDRAW – COMING SOON</button>
 </div>

</section>

<section id="rewards" class="hidden">
 <div class="card">
  <h2>🏆 HAMX REWARDS</h2>
  <div class="task">🎁 Daily Mining Rewards</div>
  <div class="task">⭐ Community Rewards</div>
  <div class="task">🏅 Special Event Rewards</div>
  <div class="status">
   Reward distribution requires server verification.
  </div>
 </div>
</section>

<section id="tasks" class="hidden">
 <div class="card">
  <h2>DAILY TASKS</h2>

  <div class="task">
   <b>🟢 EASY TASK</b>
   <p class="small">Visit the HAMX community.</p>
   <button class="secondary" disabled>
    VERIFY – COMING SOON
   </button>
  </div>

  <div class="task">
   <b>🔵 MEDIUM TASK</b>
   <p class="small">Share the HAMX project.</p>
   <button class="secondary"
   onclick="shareProject()">
    SHARE PROJECT
   </button>
  </div>

  <div class="task">
   <b>🟡 HARD TASK</b>
   <p class="small">Invite new community members.</p>
   <button class="secondary" disabled>
    VERIFY – COMING SOON
   </button>
  </div>

  <div class="task">
   <b>📢 ADVERTISING TASKS</b>
   <p class="small">
    Community advertising and sponsored tasks.
   </p>
   <button class="secondary" disabled>
    COMING SOON
   </button>
  </div>
 </div>
</section>

<section id="invite" class="hidden">
 <div class="card">
  <h2>INVITE FRIENDS</h2>
  <p>Grow the HAMX community!</p>
  <p class="small">
   Referral tracking will be activated after Telegram
   bot integration.
  </p>
  <button onclick="shareProject()">
   SHARE HAMX
  </button>
 </div>
</section>

</div>

<footer>
 HAMX MINING NETWORK<br>
 Secure • Simple • Community<br>
 © HAMX
</footer>

<script>
const RATE = 1 / 3600;
let balance = Number(localStorage.getItem("hamx_balance") || 0);
let miningStart = Number(localStorage.getItem("hamx_start") || 0);
let miningEnd = Number(localStorage.getItem("hamx_end") || 0);

function save(){
 localStorage.setItem("hamx_balance",balance);
}

function show(id){
 ["home","rewards","tasks","invite"].forEach(x=>{
  document.getElementById(x).classList.toggle(
   "hidden",x!==id
  );
 });
}

function update(){
 const now=Date.now();

 if(miningStart && miningEnd && now<miningEnd){
  let seconds=Math.floor((now-miningStart)/1000);
  let base=Number(localStorage.getItem("hamx_base")||0);
  balance=base+seconds*RATE;

  let remaining=Math.floor((miningEnd-now)/1000);
  let h=String(Math.floor(remaining/3600)).padStart(2,"0");
  let m=String(Math.floor((remaining%3600)/60)).padStart(2,"0");
  let s=String(remaining%60).padStart(2,"0");

  document.getElementById("timer").textContent=
   `${h}:${m}:${s}`;
  document.getElementById("bar").style.width=
   Math.min(100,seconds/86400*100)+"%";
  document.getElementById("mineStatus").textContent=
   "Demo mining active";
  document.getElementById("mineButton").disabled=true;

 }else if(miningEnd && now>=miningEnd){
  let base=Number(localStorage.getItem("hamx_base")||0);
  balance=base+24;
  miningStart=0;
  miningEnd=0;

  localStorage.setItem("hamx_start","0");
  localStorage.setItem("hamx_end","0");
  save();

  document.getElementById("timer").textContent="Completed";
  document.getElementById("mineStatus").textContent=
   "Demo session completed";
  document.getElementById("mineButton").disabled=false;

 }else{
  document.getElementById("timer").textContent="24:00:00";
  document.getElementById("mineButton").disabled=false;
 }

 document.getElementById("balance").textContent=
  balance.toFixed(4);
 save();
}

function startMining(){
 if(miningEnd && Date.now()<miningEnd)return;

 localStorage.setItem("hamx_base",balance);
 miningStart=Date.now();
 miningEnd=miningStart+86400000;

 localStorage.setItem("hamx_start",miningStart);
 localStorage.setItem("hamx_end",miningEnd);

 update();
}

function shareProject(){
 if(navigator.share){
  navigator.share({
   title:"HAMX Mining",
   text:"Discover HAMX Mining Network!",
   url:location.href
  }).catch(()=>{});
 }else{
  window.prompt("Copy HAMX project link:",location.href);
 }
}

// TON CONNECT
let connector=null;

try{
 if(window.TON_CONNECT_UI){
  connector=new TON_CONNECT_UI.TonConnectUI({
   manifestUrl:
    location.origin+
    location.pathname.replace(/[^/]*$/,"")+
    "tonconnect-manifest.json",
   buttonRootId:"tonConnect"
  });

  connector.onStatusChange(wallet=>{
   const status=document.getElementById("walletStatus");
   const info=document.getElementById("walletInfo");

   if(wallet){
    let address=wallet.account.address;
    status.textContent=
     "Wallet connected: "+address.slice(0,8)+"...";
    info.textContent=
     "Connected: "+address.slice(0,12)+"...";
   }else{
    status.textContent="Wallet not connected";
    info.textContent="No wallet connected";
   }
  });
 }
}catch(e){
 document.getElementById("walletStatus").textContent=
  "Wallet connection setup required";
}

update();
setInterval(update,1000);
</script>

</body>
</html>
