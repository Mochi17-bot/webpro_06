"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/report-public"));
app.use(express.urlencoded({ extended: true }));

function findRows(data, text) {
  const id = Number(text);
  const matches = [];
  let number = 0;
  for (let row of data) {
    if (row.id == id) {
      matches.push(number);
    }
    number += 1;
  }
  return matches;
}

let players = [];
let nextPlayerId = 1;

app.get("/players", (req, res) => {
  res.render('players', { data: players });
});

app.get("/players/create", (req, res) => {
  res.redirect('/public/players_new.html');
});

app.get("/players/:id", (req, res) => {
  const matches = findRows(players, req.params.id);
  if (matches.length == 1) {
    const detail = players[matches[0]];
    res.render('players_detail', { data: detail });
  } else {
    res.redirect('/players');
  }
});

app.post("/players/delete/:id", (req, res) => {
  const matches = findRows(players, req.params.id);
  if (matches.length == 1) {
    players.splice(matches[0], 1);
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
  const matches = findRows(players, req.params.id);
  if (matches.length == 1) {
    const detail = players[matches[0]];
    res.render('players_edit', { data: detail });
  } else {
    res.redirect('/players');
  }
});

app.post("/players/update/:id", (req, res) => {
  const matches = findRows(players, req.params.id);
  if (matches.length == 1) {
    const number = matches[0];
    players[number].name = req.body.name;
    players[number].team = req.body.team;
    players[number].position = req.body.position;
    players[number].number = req.body.number;
  }
  res.redirect('/players');
});

let tasks = [];
let nextTaskId = 1;

app.get("/tasks", (req, res) => {
  res.render('tasks', { data: tasks });
});

app.get("/tasks/create", (req, res) => {
  res.redirect('/public/tasks_new.html');
});

app.get("/tasks/:id", (req, res) => {
  const matches = findRows(tasks, req.params.id);
  if (matches.length == 1) {
    const detail = tasks[matches[0]];
    res.render('tasks_detail', { data: detail });
  } else {
    res.redirect('/tasks');
  }
});

app.post("/tasks/delete/:id", (req, res) => {
  const matches = findRows(tasks, req.params.id);
  if (matches.length == 1) {
    tasks.splice(matches[0], 1);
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
  const matches = findRows(tasks, req.params.id);
  if (matches.length == 1) {
    const detail = tasks[matches[0]];
    res.render('tasks_edit', { data: detail });
  } else {
    res.redirect('/tasks');
  }
});

app.post("/tasks/update/:id", (req, res) => {
  const matches = findRows(tasks, req.params.id);
  if (matches.length == 1) {
    const number = matches[0];
    tasks[number].title = req.body.title;
    tasks[number].subject = req.body.subject;
    tasks[number].dueDate = req.body.dueDate;
    tasks[number].status = req.body.status;
  }
  res.redirect('/tasks');
});

let songs = [];
let nextSongId = 1;

app.get("/songs", (req, res) => {
  res.render('songs', { data: songs });
});

app.get("/songs/create", (req, res) => {
  res.redirect('/public/songs_new.html');
});

app.get("/songs/:id", (req, res) => {
  const matches = findRows(songs, req.params.id);
  if (matches.length == 1) {
    const detail = songs[matches[0]];
    res.render('songs_detail', { data: detail });
  } else {
    res.redirect('/songs');
  }
});

app.post("/songs/delete/:id", (req, res) => {
  const matches = findRows(songs, req.params.id);
  if (matches.length == 1) {
    songs.splice(matches[0], 1);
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
  const matches = findRows(songs, req.params.id);
  if (matches.length == 1) {
    const detail = songs[matches[0]];
    res.render('songs_edit', { data: detail });
  } else {
    res.redirect('/songs');
  }
});

app.post("/songs/update/:id", (req, res) => {
  const matches = findRows(songs, req.params.id);
  if (matches.length == 1) {
    const number = matches[0];
    songs[number].title = req.body.title;
    songs[number].artist = req.body.artist;
    songs[number].album = req.body.album;
    songs[number].genre = req.body.genre;
  }
  res.redirect('/songs');
});

app.listen(8080);
