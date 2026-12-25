"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/report-public"));
app.use(express.urlencoded({ extended: true }));

let players = [
  { id: 1, name: "佐藤 翔", team: "幕張FC", position: "FW", number: "9" },
  { id: 2, name: "鈴木 蓮", team: "千葉ユナイテッド", position: "MF", number: "8" },
  { id: 3, name: "高橋 悠", team: "浦安SC", position: "GK", number: "1" },
];

app.get("/players", (req, res) => {
  res.render('players', { data: players });
});

app.get("/players/create", (req, res) => {
  res.redirect('/public/players_new.html');
});

app.get("/players/:number", (req, res) => {
  const number = req.params.number;
  const detail = players[number];
  res.render('players_detail', { id: number, data: detail });
});

app.get("/players/delete/:number", (req, res) => {
  players.splice(req.params.number, 1);
  res.redirect('/players');
});

app.post("/players", (req, res) => {
  const id = players.length + 1;
  const name = req.body.name;
  const team = req.body.team;
  const position = req.body.position;
  const number = req.body.number;
  players.push({ id: id, name: name, team: team, position: position, number: number });
  console.log(players);
  res.render('players', { data: players });
});

app.get("/players/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = players[number];
  res.render('players_edit', { id: number, data: detail });
});

app.post("/players/update/:number", (req, res) => {
  players[req.params.number].name = req.body.name;
  players[req.params.number].team = req.body.team;
  players[req.params.number].position = req.body.position;
  players[req.params.number].number = req.body.number;
  console.log(players);
  res.redirect('/players');
});

let tasks = [
  { id: 1, title: "仕様書の作成", subject: "Webプログラミング", dueDate: "1月10日", status: "作成中" },
  { id: 2, title: "練習問題", subject: "線形代数", dueDate: "1月12日", status: "未着手" },
  { id: 3, title: "英文要約", subject: "英語", dueDate: "1月15日", status: "完了" },
];

app.get("/tasks", (req, res) => {
  res.render('tasks', { data: tasks });
});

app.get("/tasks/create", (req, res) => {
  res.redirect('/public/tasks_new.html');
});

app.get("/tasks/:number", (req, res) => {
  const number = req.params.number;
  const detail = tasks[number];
  res.render('tasks_detail', { id: number, data: detail });
});

app.get("/tasks/delete/:number", (req, res) => {
  tasks.splice(req.params.number, 1);
  res.redirect('/tasks');
});

app.post("/tasks", (req, res) => {
  const id = tasks.length + 1;
  const title = req.body.title;
  const subject = req.body.subject;
  const dueDate = req.body.dueDate;
  const status = req.body.status;
  tasks.push({ id: id, title: title, subject: subject, dueDate: dueDate, status: status });
  console.log(tasks);
  res.render('tasks', { data: tasks });
});

app.get("/tasks/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = tasks[number];
  res.render('tasks_edit', { id: number, data: detail });
});

app.post("/tasks/update/:number", (req, res) => {
  tasks[req.params.number].title = req.body.title;
  tasks[req.params.number].subject = req.body.subject;
  tasks[req.params.number].dueDate = req.body.dueDate;
  tasks[req.params.number].status = req.body.status;
  console.log(tasks);
  res.redirect('/tasks');
});

let songs = [
  { id: 1, title: "群青", artist: "YOASOBI", album: "THE BOOK", genre: "J-POP" },
  { id: 2, title: "青と夏", artist: "Mrs. GREEN APPLE", album: "Attitude", genre: "ロック" },
  { id: 3, title: "花束", artist: "back number", album: "スーパースター", genre: "J-POP" },
];

app.get("/songs", (req, res) => {
  res.render('songs', { data: songs });
});

app.get("/songs/create", (req, res) => {
  res.redirect('/public/songs_new.html');
});

app.get("/songs/:number", (req, res) => {
  const number = req.params.number;
  const detail = songs[number];
  res.render('songs_detail', { id: number, data: detail });
});

app.get("/songs/delete/:number", (req, res) => {
  songs.splice(req.params.number, 1);
  res.redirect('/songs');
});

app.post("/songs", (req, res) => {
  const id = songs.length + 1;
  const title = req.body.title;
  const artist = req.body.artist;
  const album = req.body.album;
  const genre = req.body.genre;
  songs.push({ id: id, title: title, artist: artist, album: album, genre: genre });
  console.log(songs);
  res.render('songs', { data: songs });
});

app.get("/songs/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = songs[number];
  res.render('songs_edit', { id: number, data: detail });
});

app.post("/songs/update/:number", (req, res) => {
  songs[req.params.number].title = req.body.title;
  songs[req.params.number].artist = req.body.artist;
  songs[req.params.number].album = req.body.album;
  songs[req.params.number].genre = req.body.genre;
  console.log(songs);
  res.redirect('/songs');
});

app.listen(8080);
