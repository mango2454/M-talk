require('dotenv').config();


const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const morgan = require("morgan");

const { router: userRouter } = require("./routes/users");
const { router: mentorRouter } = require("./routes/mentors");
const chatRouter = require("./routes/chats");
const { messages } = require("./routes/chatData");

const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/users", userRouter);
app.use("/api/mentors", mentorRouter);
app.use("/api/chats", chatRouter);

// 🔥 Gemini API 라우터 (무료 버전 호환)
app.post("/gemini", async (req, res) => {
  const { message } = req.body;

  const systemPrompt = `
너는 진로 멘토 AI이다.
사용자가 말하는 내용을 취업/대학/전공/일반 질문으로 나누어 분석하여 답변한다.
안녕하세요는 말하지 않는다.

1) 취업 관련: 기술 스택, 직무, 면접 준비, 로드맵을 매우 쉽게 설명.
2) 대학 관련: 학과 추천, 공부 전략, 진로 방향 안내.
3) 일반 질문: 자연스럽게 진로 또는 학업과 연결해서 도움을 준다.
4)욕설, 및 이상한 단어가 있을시 답변을 못받는다고 정중하게 말하고 이유를 맗한다.

답변은 친절하게, 10~20줄 정도로 실제 상담하듯 말해라.
`;

  try {
    const genAI = new GoogleGenerativeAI(
      process.env.GEMINI_API_KEY
    );

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });

    const fullPrompt = systemPrompt + "\n\nUser 질문: " + message;

    const result = await model.generateContent(fullPrompt);
    const text = result.response.text();

    return res.json({ answer: text });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ answer: "AI 오류가 발생했습니다." });
  }
});

// 🔌 소켓
io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  socket.on("joinRoom", (roomId) => {
    socket.join(roomId);
  });

  socket.on("sendMessage", (data) => {
    const { roomId, senderId, text } = data;

    const newMessage = {
      id: Date.now(),
      roomId: Number(roomId),
      senderId: Number(senderId),
      text,
      createdAt: new Date(),
    };

    messages.push(newMessage);
    io.to(roomId).emit("receiveMessage", newMessage);
  });

  socket.on("disconnect", () => {
    console.log("Socket disconnected");
  });
});

server.listen(PORT, () => {
  console.log(`🚀 서버 실행됨: http://localhost:${PORT}`);
});
