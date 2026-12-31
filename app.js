"use strict";
const $ = id => document.getElementById(id);
$("year").textContent = new Date().getFullYear();
const fortunes = [
  {key:"daikichi",rank:"大吉",mood:"joy",speech:"わぁ！いいことありそう！",messages:["願い事が何か１つ叶う日！","新しいことにチャレンジしてみよう！","小さな努力が大きな喜びにつながるかも。","あなたの笑顔が周りにも広がる日。","ひらめきを大切にすると楽しい発見がありそう。","今日は自分の得意なことを思いきり楽しもう。","一歩踏み出す勇気が、素敵な出会いにつながるかも。","うれしいことを誰かと分け合ってみよう。"]},
  {key:"chukichi",rank:"中吉",mood:"happy",speech:"いい調子！そのままいこっ♡",messages:["良い言葉遣いが運気を運ぶ日！","誰かに優しくすると心がぽかぽかしそう。","いつもと違う方法を試すと、発見があるかも。","少しずつ進めばきっとできるよ。","お気に入りのことに集中してみよう。","ありがとうの一言が今日の宝物になりそう。","笑顔であいさつすると気持ちよく過ごせるよ。","楽しいアイデアを一つ記録してみよう。"]},
  {key:"kichi",rank:"吉",mood:"happy",speech:"小さなラッキーを探そっ！",messages:["部屋の掃除をすると運気が上がる！","落ち着いて取り組むと、いつもよりうまくいきそう。","好きなことを楽しむ時間を作ってみよう。","身近な人とおしゃべりすると元気が出るかも。","小さな目標を一つ達成してみよう。","いつもの道にも面白い発見があるかも。","自分のペースを大切にするといい日。","うまくできたことを一つ見つけよう。"]},
  {key:"shokichi",rank:"小吉",mood:"happy",speech:"ちいさなしあわせ、みっけ！",messages:["前向きな心で悩み事が１つ解決するかも！","ゆっくり考えたら新しい答えが見つかるかも。","少し休憩してから、もう一度やってみよう。","お気に入りの色を使うと楽しくなりそう。","できたことを自分で褒めてあげよう。","ちょっとしたお手伝いが嬉しい一日につながるよ。","小さな発見を大切にしてね。","ひとつだけ新しいことを覚えてみよう。"]},
  {key:"suekichi",rank:"末吉",mood:"gentle",speech:"ゆっくり、ゆっくりで大丈夫。",messages:["正直な自分でいることを心がける必要がありそう。","焦らなくて大丈夫。準備をしておこう。","困ったら誰かに相談してみよう。","今日はひとつずつ丁寧に進めてみよう。","明日の楽しみを一つ考えてみよう。","自分の気持ちを大切にしてね。","小さな失敗も次のヒントになるよ。","無理せず、自分らしい一日を過ごそう。"]},
  {key:"chance",rank:"凶（チャンス）",mood:"gentle",speech:"だいじょうぶ！ぼくが応援するよ。",messages:["我慢が多い日かも。感情を大切に、静かに過ごしてみよう。","うまくいかないことも、新しい方法を見つけるチャンス！","今日は無理をせず、ゆっくり過ごしていいよ。","困ったときはひとりで抱え込まなくて大丈夫。","失敗しても大丈夫。やり直せることはたくさんあるよ。","ひと息ついて、自分の良いところを思い出そう。","できない日があっても、あなたの価値は変わらないよ。","今日の小さな一歩が、いつか大きな力になるよ。"]}
];
const colors=[["さくらピンク","#e6a0bc"],["スカイブルー","#80c1df"],["モスグリーン","#8b9b72"],["純白","#fff"],["ゴールド","#d8af56"],["ワインレッド","#a45176"],["ラベンダー","#b69bdc"],["ミントグリーン","#9bd7c1"],["クリームイエロー","#f3dc87"],["ココアブラウン","#a47c68"],["サーモンピンク","#efaa9b"],["ネイビーブルー","#576a9d"],["オレンジ","#eeab68"],["ライラック","#d3b1e7"],["アイスブルー","#bfdde9"],["モカベージュ","#c2a58b"]];
const items=[["動物のぬいぐるみ","🧸"],["もふもふクッション","☁️"],["キーホルダー","🔑"],["クレヨン","🖍️"],["新しいスケジュール帳","📔"],["キャラクターのシール","⭐"],["お気に入りのペン","🖊️"],["小さなノート","📒"],["ロボットのおもちゃ","🤖"],["折り紙","✂️"],["ハンカチ","🎀"],["カラフルな靴下","🧦"],["好きな本","📚"],["コップ","🥛"],["お花","🌷"],["消しゴム","✏️"],["サイコロ","🎲"],["パズル","🧩"],["お気に入りの写真","📷"],["マグカップ","☕"]];
const actions=[["ラジオ体操をする","🤸"],["鏡に向かって変顔3回","😝"],["筋トレ3分（無理のない範囲で）","💪"],["ゆっくり深呼吸する","🌿"],["募金箱を見つけたら思いやりを考える","💛"],["ゴリラのものまね","🦍"],["ありがとうを1回多く伝える","💌"],["好きな曲を聴く","🎧"],["大きく伸びをする","🙌"],["絵を一つ描く","🎨"],["机の上を少し片づける","✨"],["空を見上げる","☀️"],["水分をとる","💧"],["新しい言葉を1つ覚える","📖"],["好きな動物を思い浮かべる","🐾"],["今日できたことを一つ褒める","🌟"],["やさしい言葉を誰かにかける","😊"],["お気に入りの色を探す","🌈"],["じゃんけんをしてみる","✊"],["楽しい顔を描いてみる","✏️"],["小さな目標を作る","🎯"],["5秒だけロボットのまねをする","🤖"],["自分の名前を丁寧に書く","📝"],["好きなおやつを思い浮かべる","🍪"]];
const pick = arr => arr[Math.floor(Math.random()*arr.length)];
const STORAGE="axio-omikuji-last"; let current=null, timer=null, busy=false;
function getFortune(rank){if(typeof rank!=="string")return null;const normalized=rank.replace(/\s/g,"").replace(/^[🎯🌟🙂🍀🌈⚡]+/u,"");return fortunes.find(x=>x.rank===normalized)||(normalized.includes("凶")?fortunes[5]:null)}
function generate(){
 let v,f;
 do {f=pick(fortunes);const c=pick(colors),it=pick(items),act=pick(actions);v={f:f.rank,m:pick(f.messages),c:c[0],it:it[0],act:act[0],at:Date.now()};}
 while(current && ["f","m","c","it","act"].every(k=>current[k]===v[k]));
 return v;
}
function paint(v,animate=false){
 const f=getFortune(v.f);if(!f)return;
 current=v; $("rank").textContent=f.rank;$("message").textContent=v.m;$("color").textContent=v.c;$("item").textContent=v.it;$("action").textContent=v.act;
 const c=colors.find(x=>x[0]===v.c);const item=items.find(x=>x[0]===v.it);const act=actions.find(x=>x[0]===v.act);
 $("colorIcon").style.background=c?c[1]:"#f4e1ed";$("colorIcon").style.color=c?"#fff":"#b875aa";$("colorIcon").style.textShadow=c?"0 1px 3px #382c5266":"none";
 $("itemIcon").textContent=item?item[1]:"🎁";$("actionIcon").textContent=act?act[1]:"🌱";
 $("resultCard").dataset.rank=f.key;$("robot").dataset.mood=f.mood;$("speech").textContent=f.speech;$("fortuneBox").classList.add("revealed");
 if(animate){$("resultCard").classList.remove("pop");void $("resultCard").offsetWidth;$("resultCard").classList.add("pop");$("robot").classList.remove("react");void $("robot").offsetWidth;$("robot").classList.add("react");sparkle(f.key==="daikichi");$("rank").focus({preventScroll:true});if(matchMedia("(max-width:680px)").matches)$("resultCard").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"nearest"});}
}
function sparkle(big){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const box=$("confetti");box.replaceChildren();for(let i=0;i<(big?42:18);i++){const s=document.createElement("span");s.textContent=pick(["✦","✿","★","·"]);s.style.setProperty("--c",pick(["#cfa4dc","#f0a6c6","#e2b46f","#9bbf9a"]));s.style.setProperty("--s",(12+Math.random()*16)+"px");const a=Math.random()*2*Math.PI, d=100+Math.random()*Math.min(innerWidth*.45,350);s.style.setProperty("--x",Math.cos(a)*d+"px");s.style.setProperty("--y",Math.sin(a)*d+"px");s.style.setProperty("--r",(Math.random()*360)+"deg");box.appendChild(s);}setTimeout(()=>box.replaceChildren(),1100);}
function draw(){
 if(busy)return;busy=true;$("drawBtn").disabled=true;$("speech").textContent="どんな運勢かな…";$("fortuneBox").classList.remove("revealed");$("fortuneBox").classList.add("shaking");
 timer=setTimeout(()=>{const v=generate();$("fortuneBox").classList.remove("shaking");paint(v,true);try{localStorage.setItem(STORAGE,JSON.stringify(v))}catch{}busy=false;$("drawBtn").disabled=false;timer=null},matchMedia("(prefers-reduced-motion: reduce)").matches?0:550);
}
function reset(){if(timer!==null)clearTimeout(timer);timer=null;busy=false;current=null;$("drawBtn").disabled=false;$("rank").textContent="？";$("message").textContent="どんな運勢が出るかな？";for(const id of ["color","item","action"])$(id).textContent="―";$("colorIcon").style.background="";$("colorIcon").style.color="";$("colorIcon").style.textShadow="";$("itemIcon").textContent="🎁";$("actionIcon").textContent="🌱";$("resultCard").dataset.rank="empty";$("resultCard").classList.remove("pop");$("robot").dataset.mood="happy";$("robot").classList.remove("react");$("speech").textContent="いっしょに引いてみよっ！";$("fortuneBox").classList.remove("shaking","revealed");$("confetti").replaceChildren();try{localStorage.removeItem(STORAGE)}catch{}}
$("drawBtn").addEventListener("click",draw);$("resetBtn").addEventListener("click",reset);
window.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!["BUTTON","INPUT","TEXTAREA","SELECT","A"].includes(e.target.tagName)){e.preventDefault();draw();}});
try{const v=JSON.parse(localStorage.getItem(STORAGE));if(v&&["f","m","c","it","act"].every(k=>typeof v[k]==="string")&&getFortune(v.f))paint(v)}catch{}
