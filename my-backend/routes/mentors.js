const express = require('express');
const router = express.Router();

// ⭐️ [통합 데이터] 로그인 계정 = 화면에 보이는 멘토 정보
const mentors = [
  {
    id: 101,
    name: "멘토1", // 화면에 보일 이름
    email: "mentor1@test.com", // 로그인 아이디
    password: "1234", // 로그인 비번
    job: "시니어 백엔드 개발자",
    status: "서울대학교 컴퓨터공학과 졸업",
    profileImageUrl: "https://example.com/profile1.jpg",
    introduction: "안녕하세요! 10년차 백엔드 개발자 멘토1입니다.",
    career: "現) 우아한형제들 Tech Lead\n前) 네이버 클라우드 플랫폼 개발",
    skills: ["Java", "Spring Boot", "AWS", "Kotlin"],
    value: "backend",
  },
  {
    id: 102,
    name: "멘토2",
    email: "mentor2@test.com",
    password: "1234",
    job: "React Native 전문가",
    status: "카이스트 전산학부 석사",
    profileImageUrl: "https://example.com/profile2.jpg",
    introduction: "RN으로 아름다운 앱을 만드는 멘토2입니다.",
    career: "現) 토스 프론트엔드 개발자\n前) 당근마켓 인턴",
    skills: ["React Native", "TypeScript", "GraphQL", "Recoil"],
    value: "front",
  },
  {
    id: 103,
    name: "멘토3",
    email: "mentor3@test.com",
    password: "1234",
    job: "프론트엔드 개발자",
    status: "멋쟁이사자처럼 수료",
    profileImageUrl: "https://example.com/profile3.jpg",
    introduction: "실무에 뛰어든 주니어 개발자 멘토3입니다.",
    career: "現) 오늘의집 프론트엔드 개발자",
    skills: ["React", "Next.js", "JavaScript", "TailwindCSS"],
    value: "front",
  },
];

// --- 1. 멘토 로그인 API ---
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    console.log(`[멘토 로그인 시도] ${email}`);

    const mentor = mentors.find(m => m.email === email && m.password === password);

    if (mentor) {
        console.log(`[로그인 성공] ${mentor.name} (ID: ${mentor.id})`);
        // 비밀번호는 빼고 정보 전달
        const { password, ...mentorInfo } = mentor;
        res.status(200).json({
            success: true,
            message: "로그인 성공",
            data: mentorInfo
        });
    } else {
        res.status(401).json({ success: false, message: "아이디 또는 비밀번호가 틀렸습니다." });
    }
});

// --- 2. 멘토 목록 조회 API (멘티가 보는 화면) ---
router.get('/', (req, res) => {
  // 멘티들에게 보여줄 때는 비밀번호와 이메일은 숨김
  const mentorList = mentors.map((m) => ({
    id: m.id,
    name: m.name,
    job: m.job,
    status: m.status,
    profileImageUrl: m.profileImageUrl,
    value: m.value,
    skills: m.skills
  }));
  res.status(200).json(mentorList);
});

// --- 3. 멘토 상세 정보 조회 API ---
router.get('/:id', (req, res) => {
  const mentorId = parseInt(req.params.id, 10);
  const mentor = mentors.find(m => m.id === mentorId);

  if (mentor) {
    res.status(200).json(mentor);
  } else {
    res.status(404).json({ error: '해당 멘토를 찾을 수 없습니다.' });
  }
});

module.exports = { router, mentors };