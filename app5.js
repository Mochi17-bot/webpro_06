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

let players = [
  { id: 1, name: "山田 翔", team: "青葉FC", position: "FW", number: "9" },
  { id: 2, name: "佐藤 晴", team: "青葉FC", position: "GK", number: "1" },
];
let nextPlayerId = players.length + 1;

app.get("/players", (req, res) => {
  res.render('players', { data: players });
});

app.get("/players/create", (req, res) => {
  res.redirect('/public/players_new.html');
});

app.get("/players/:id", (req, res) => {
  const id = Number(req.params.id);
  for (let row of players) {
    if (row.id == id) {
      return res.render('players_detail', { data: row });
    }
  }
  res.redirect('/players');
});

app.post("/players/delete/:id", (req, res) => {
  const id = Number(req.params.id);
  for (let i = 0; i < players.length; i++) {
    if (players[i].id == id) {
      players.splice(i, 1);
      return res.redirect('/players');
    }
  }
  res.redirect('/players');
});

app.post("/players", (req, res) => {
  const id = nextPlayerId;
  const name = req.body.name;
  const team = req.body.team;
  const position = req.body.position;
  const number = req.body.number;
  players.push({ id: id, name: name, team: team, position: position, number: number });
  nextPlayerId += 1;
  res.redirect('/players');
});

app.get("/players/edit/:id", (req, res) => {
  const id = Number(req.params.id);
  for (let row of players) {
    if (row.id == id) {
      return res.render('players_edit', { data: row });
    }
  }
  res.redirect('/players');
});

app.post("/players/update/:id", (req, res) => {
  const id = Number(req.params.id);
  for (let row of players) {
    if (row.id == id) {
      row.name = req.body.name;
      row.team = req.body.team;
      row.position = req.body.position;
      row.number = req.body.number;
      return res.redirect('/players');
    }
  }
  res.redirect('/players');
});

let tasks = [
  { id: 1, title: "Webアプリの仕様書", subject: "Webプログラミング", dueDate: "12月11日", status: "進行中" },
  { id: 2, title: "練習問題", subject: "情報数学", dueDate: "12月14日", status: "未着手" },
];
let nextTaskId = tasks.length + 1;

app.get("/tasks", (req, res) => {
  res.render('tasks', { data: tasks });
});

app.get("/tasks/create", (req, res) => {
  res.redirect('/public/tasks_new.html');
});

app.get("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  for (let row of tasks) {
    if (row.id == id) {
      return res.render('tasks_detail', { data: row });
    }
  }
  res.redirect('/tasks');
});

app.post("/tasks/delete/:id", (req, res) => {
  const id = Number(req.params.id);
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id == id) {
      tasks.splice(i, 1);
      return res.redirect('/tasks');
    }
  }
  res.redirect('/tasks');
});

app.post("/tasks", (req, res) => {
  const id = nextTaskId;
  const title = req.body.title;
  const subject = req.body.subject;
  const dueDate = req.body.dueDate;
  const status = req.body.status;
  tasks.push({ id: id, title: title, subject: subject, dueDate: dueDate, status: status });
  nextTaskId += 1;
  res.redirect('/tasks');
});

app.get("/tasks/edit/:id", (req, res) => {
  const id = Number(req.params.id);
  for (let row of tasks) {
    if (row.id == id) {
      return res.render('tasks_edit', { data: row });
    }
  }
  res.redirect('/tasks');
});

app.post("/tasks/update/:id", (req, res) => {
  const id = Number(req.params.id);
  for (let row of tasks) {
    if (row.id == id) {
      row.title = req.body.title;
      row.subject = req.body.subject;
      row.dueDate = req.body.dueDate;
      row.status = req.body.status;
      return res.redirect('/tasks');
    }
  }
  res.redirect('/tasks');
});

let songs = [
  { id: 1, title: "朝の散歩", artist: "青空バンド", album: "街の音", genre: "ポップ" },
  { id: 2, title: "帰り道", artist: "灯り", album: "", genre: "フォーク" },
];
let nextSongId = songs.length + 1;

app.get("/songs", (req, res) => {
  res.render('songs', { data: songs });
});

app.get("/songs/create", (req, res) => {
  res.redirect('/public/songs_new.html');
});

app.get("/songs/:id", (req, res) => {
  const id = Number(req.params.id);
  for (let row of songs) {
    if (row.id == id) {
      return res.render('songs_detail', { data: row });
    }
  }
  res.redirect('/songs');
});

app.post("/songs/delete/:id", (req, res) => {
  const id = Number(req.params.id);
  for (let i = 0; i < songs.length; i++) {
    if (songs[i].id == id) {
      songs.splice(i, 1);
      return res.redirect('/songs');
    }
  }
  res.redirect('/songs');
});

app.post("/songs", (req, res) => {
  const id = nextSongId;
  const title = req.body.title;
  const artist = req.body.artist;
  const album = req.body.album;
  const genre = req.body.genre;
  songs.push({ id: id, title: title, artist: artist, album: album, genre: genre });
  nextSongId += 1;
  res.redirect('/songs');
});

app.get("/songs/edit/:id", (req, res) => {
  const id = Number(req.params.id);
  for (let row of songs) {
    if (row.id == id) {
      return res.render('songs_edit', { data: row });
    }
  }
  res.redirect('/songs');
});

app.post("/songs/update/:id", (req, res) => {
  const id = Number(req.params.id);
  for (let row of songs) {
    if (row.id == id) {
      row.title = req.body.title;
      row.artist = req.body.artist;
      row.album = req.body.album;
      row.genre = req.body.genre;
      return res.redirect('/songs');
    }
  }
  res.redirect('/songs');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
