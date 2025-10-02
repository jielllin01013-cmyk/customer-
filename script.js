const firebaseConfig = {
  apiKey: "你的API金鑰",
  authDomain: "你的專案ID.firebaseapp.com",
  databaseURL: "https://你的專案ID-default-rtdb.firebaseio.com",
  projectId: "你的專案ID",
  storageBucket: "你的專案ID.appspot.com",
  messagingSenderId: "你的SenderID",
  appId: "你的AppID"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

const prices = {
  花椰菜:20, 玉米:20, 苦瓜:20, 小白菜:20, 番茄:20,
  雞塊:15, 薯條:15, 爆米花:15,
  "1個冰塊":0, "2個冰塊":0,
  三明治:25, 餅乾:15, 礦泉水:20, 雞蛋:10, 魚罐頭:35,
  香蕉:15, 蘋果:20, 草莓:25, 橘子:18, 葡萄:30, 哈密瓜:40,
  冰淇淋:30
};

document.getElementById("orderForm").addEventListener("submit", function(e){
  e.preventDefault();
  const items = Array.from(document.querySelectorAll("input[type=checkbox]:checked")).map(i => i.value);
  let total = 0;
  items.forEach(i => total += prices[i] || 0);

  db.ref("orders").push({
    items: items,
    total: total,
    status: "未完成",
    time: new Date().toLocaleTimeString()
  });

  document.getElementById("successMsg").style.display = "block";
  setTimeout(()=> {
    window.location.href = "https://qrq.app/q/1692492";
  },2000);
});
