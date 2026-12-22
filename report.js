"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/report-public"));
app.use(express.urlencoded({ extended: true }));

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
