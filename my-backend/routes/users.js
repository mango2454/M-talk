const express = require('express');
const router = express.Router();

// ⭐️ 여기가 핵심! 서버 메모리에 유저들을 저장함.
// 이 배열을 chats.js가 가져다가 씀 (그래서 멘토한테 이름이 보임)
const users = []; 

// --- 회원가입 API ---
router.post('/signup', (req, res) => {
    console.log("[회원가입 요청]", req.body);
    const userInfo = req.body;

    // 1. 중복 이메일 체크
    if (userInfo.email) {
        const exists = users.find(u => u.email === userInfo.email);
        if (exists) {
            return res.status(400).json({ success: false, message: "이미 존재하는 이메일입니다." });
        }
    }

    // 2. 유저 저장 (ID는 1, 2, 3... 순서대로)
    const newUser = {
        id: users.length + 1, 
        nickname: userInfo.nickname || userInfo.name, // 닉네임 없으면 이름으로
        ...userInfo
    };
    users.push(newUser);

    console.log("✅ 가입 완료. 현재 유저 수:", users.length);

    res.status(200).json({ 
        success: true, 
        message: "회원가입 성공",
        userId: newUser.id 
    });
});

// --- 로그인 API ---
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    
    // 암호화 없이 단순 비교 (개발용)
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // ⭐️ [중요] 여기서 ID랑 이름을 줘야 프론트가 저장함!
        res.json({ 
            success: true, 
            message: "로그인 성공", 
            data: user 
        });
    } else {
        res.status(401).json({ success: false, message: "로그인 실패" });
    }
});

// chats.js 에서 이 users 배열을 갖다 쓸 수 있게 수출함
module.exports = { router, users };