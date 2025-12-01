const express = require('express');
const router = express.Router();

// ⭐️ [핵심] users.js에서 실시간으로 쌓이는 'users' 배열을 가져옴
const { users } = require('./users');   
const { mentors } = require('./mentors');
const { chatRooms, messages } = require('./chatData');

// 1. 방 만들기 (POST)
router.post('/', (req, res) => {
    const { myId, partnerId } = req.body;
    
    let room = chatRooms.find(r => 
        r.participants.includes(myId) && r.participants.includes(partnerId)
    );

    if (!room) {
        room = {
            id: chatRooms.length + 1,
            participants: [myId, partnerId],
            lastMessage: "대화를 시작해보세요!",
            updatedAt: new Date()
        };
        chatRooms.push(room);
        console.log(`[Server] 방 생성됨. 참여자: [${myId}, ${partnerId}]`);
    }
    res.json({ roomId: room.id });
});

// 2. 목록 조회 (GET)
router.get('/', (req, res) => {
    const myId = parseInt(req.query.userId);
    if (!myId) return res.status(400).json({ error: "ID 필요" });

    // 내가 유저인지 멘토인지 ID 번호로 구분 (100 미만: 유저, 100 이상: 멘토)
    const isUser = myId < 100;

    console.log(`[목록 조회] 요청자 ID: ${myId}, 타입: ${isUser ? '유저' : '멘토'}`);

    const myRooms = chatRooms
        .filter(room => room.participants.includes(myId))
        .map(room => {
            const partnerId = room.participants.find(id => id !== myId);
            
            let partner = null;

            if (isUser) {
                // 내가 유저면 -> 상대방은 '멘토' 목록에서 찾음
                partner = mentors.find(m => m.id === partnerId);
            } else {
                // ⭐️ [여기!] 내가 멘토면 -> 상대방은 '실시간 유저(users)' 목록에서 찾음
                partner = users.find(u => u.id === partnerId);
            }

            // 상대방 정보가 없으면(가입 안 했거나 서버 꺼져서 날아갔으면) 방 안 보여줌
            if (!partner) {
                console.log(`⚠️ 방(ID:${room.id})의 상대방(ID:${partnerId}) 정보를 찾을 수 없음.`);
                return null;
            }

            return {
                id: room.id,
                otherParticipant: {
                    id: partner.id,
                    // 유저가 가입할 때 쓴 닉네임을 보여줌
                    nickname: partner.nickname || partner.name || "알 수 없음",
                    profileImageUrl: partner.profileImageUrl || ''
                },
                lastMessage: room.lastMessage,
                updatedAt: room.updatedAt
            };
        })
        .filter(room => room !== null);

    res.json(myRooms);
});

// 3. 메시지 조회
router.get('/:roomId/messages', (req, res) => {
    const roomId = parseInt(req.params.roomId);
    const msgs = messages.filter(m => m.roomId === roomId);
    res.json(msgs);
});

module.exports = router;