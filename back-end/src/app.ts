import express from "express";
import routes from "./routes/indexRouts";
import cors from "cors";
import { errorMiddleware } from "./erros/errorMiddleware";
import { usuarioSequelize } from "./database/usuarios.db";
import { tarefasSequelize } from "./database/tarefas.db";
import SQLiteStore from "connect-sqlite3";
import http from "http";
import { Server } from "socket.io";
const session = require("express-session");

const app = express();
const server = http.createServer(app);

// Conecta servidor com o Socket.io
export const io = new Server(server, {
  cors: { origin: "*" },
});

app.use(cors());

app.use(express.json());

// Cria conexão da session com o SQLite
const StoreInitiator = SQLiteStore(session);

// Inicializa db que amazena informações da session
const storeSession = new StoreInitiator({
  db: "sessions.db",
  table: "session",
  dir: "./data",
});

app.use(
  session({
    secret: "node_ts_users",
    storeSession,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // 1 dia
    },
  }),
);

app.get("/", (req, res) => {
  res.send("Servidor funcionando!");
});

app.use("/", routes);

app.use(errorMiddleware);

// Inicia/cria bancos de dados e o servidor
usuarioSequelize.sync().then(() => {
  tarefasSequelize.sync().then(() => {
    console.log("DB conectado");
    server.listen(3000, () => console.log("Servidor rodando"));
  });
});
