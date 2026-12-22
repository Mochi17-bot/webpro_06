"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

function findRows(data, text) {
  const matches = [];
  const digits = text.split("");
  if (digits[0] == "0") return matches;
  const numbers = "0123456789".split("");
  let count = 0;
  for (let digit of digits) {
    for (let value of numbers) {
      if (digit == value) count += 1;
    }
  }
  if (count < digits.length) return matches;

  const id = Number(text);
  let number = 0;
  for (let row of data) {
    if (row.id == id) {
      matches.push(number);
    }
    number += 1;
  }
  return matches;
}

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];
let nextStationId = station.length + 1;

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156, distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];
let nextStation2Id = station2.length + 1;

app.get("/keiyo2", (req, res) => {
  res.render('keiyo2', { data: station2 });
});

app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

app.get("/keiyo2/:id", (req, res) => {
  const matches = findRows(station2, req.params.id);
  if (matches.length == 1) {
    const detail = station2[matches[0]];
    res.render('keiyo2_detail', { data: detail });
  } else {
    res.status(404).send('データが見つかりません。');
  }
});

app.post("/keiyo2/delete/:id", (req, res) => {
  const matches = findRows(station2, req.params.id);
  if (matches.length == 1) {
    station2.splice(matches[0], 1);
    res.redirect('/keiyo2');
  } else {
    res.status(404).send('データが見つかりません。');
  }
});

app.post("/keiyo2", (req, res) => {
  const id = nextStation2Id;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push({ id: id, code: code, name: name, change: change, passengers: passengers, distance: distance });
  nextStation2Id += 1;
  res.redirect('/keiyo2');
});

app.get("/keiyo2/edit/:id", (req, res) => {
  const matches = findRows(station2, req.params.id);
  if (matches.length == 1) {
    const detail = station2[matches[0]];
    res.render('keiyo2_edit', { data: detail });
  } else {
    res.status(404).send('データが見つかりません。');
  }
});

app.post("/keiyo2/update/:id", (req, res) => {
  const matches = findRows(station2, req.params.id);
  if (matches.length == 1) {
    const detail = station2[matches[0]];
    detail.code = req.body.code;
    detail.name = req.body.name;
    detail.change = req.body.change;
    detail.passengers = req.body.passengers;
    detail.distance = req.body.distance;
    res.redirect('/keiyo2');
  } else {
    res.status(404).send('データが見つかりません。');
  }
});

app.get("/keiyo", (req, res) => {
  res.render('db2', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  const id = nextStationId;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push(newdata);
  nextStationId += 1;
  if (req.query.next == 'input') {
    res.redirect('/public/keiyo_add.html');
  } else {
    res.redirect('/keiyo');
  }
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
