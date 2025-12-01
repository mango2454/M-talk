// 1. 유저/멘토 정보 매핑용 데이터 (이름 표시용)
const users = [
    { 
        id: 1, 
        nickname: '나(멘티)', 
        profileImageUrl: '' 
    },
    { 
        id: 101, 
        nickname: '멘토1', 
        profileImageUrl: 'https://example.com/profile1.jpg' 
    },
    { 
        id: 102, 
        nickname: '멘토2', 
        profileImageUrl: 'https://example.com/profile2.jpg' 
    },
    { 
        id: 103, 
        nickname: '멘토3', 
        profileImageUrl: 'https://example.com/profile3.jpg' 
    }
];

// 2. 채팅방 목록 (초기화: 아무 방도 없음)
// 사용자가 '메시지 보내기'를 누르면 그때 생성됨
const chatRooms = [];

// 3. 메시지 내역 (초기화: 아무 메시지도 없음)
const messages = [];

module.exports = { users, chatRooms, messages };