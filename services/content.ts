// 사이트에 나오는 업체 정보는 모두 여기서 관리한다.
// 빈 값("")인 항목은 화면(푸터, 이용 안내)에 표시되지 않는다.
export const business = {
  name: "장구목 휴게실 겸 체험장",
  owner: "이정순",
  registrationNumber: "585-27-02108",
  address: "전북특별자치도 순창군 동계면 장군목길 538-11",
  phone: "0502-5553-6391",
  kakaoChatUrl: "https://pf.kakao.com/_sjDxkn/chat",
  hours: "매일 09:00 ~ 18:00",
  closedDays: "",
  seats: "약 40석 이상",
  parking: "방문객이 이용할 수 있는 주차 공간이 마련되어 있습니다.",
  entrancePhoto: "",
};

const encodedAddress = encodeURIComponent(business.address);

export const mapLinks = [
  {
    label: "카카오맵에서 보기",
    href: `https://map.kakao.com/link/search/${encodedAddress}`,
  },
  {
    label: "네이버 지도에서 보기",
    href: `https://map.naver.com/p/search/${encodedAddress}`,
  },
];

// 티맵 앱을 열어 목적지로 넘기는 링크. 앱이 설치된 휴대폰·태블릿에서만 동작한다.
// 좌표는 카카오 약도(public/kakao-map.html)의 핀 위치다. 주소가 바뀌면 함께 고친다.
const location = { latitude: 35.461564, longitude: 127.203277 };

export const tmapLink = {
  label: "티맵으로 길안내",
  href: `tmap://route?rGoName=${encodeURIComponent("장구목 휴게실")}&rGoX=${location.longitude}&rGoY=${location.latitude}`,
};

// 사진 넣는 법: 사진 파일을 public/photos/에 넣고 src(또는 photo)에 "/photos/파일명.jpg"를 적는다.
// 비워 두면 그 자리에 "사진 자리" 표시가 나온다.

// 메인 첫 화면의 대표 사진 6장. label은 어떤 사진이 들어갈 자리인지다.
export const photos = [
  { id: 1, label: "휴게실 외관", src: "" },
  { id: 2, label: "휴게실 실내", src: "" },
  { id: 3, label: "매점", src: "" },
  { id: 4, label: "묵 체험", src: "" },
  { id: 5, label: "장 만들기 체험", src: "" },
  { id: 6, label: "주변 풍경", src: "" },
];

// 체험을 진행하는 분 소개. name이 비어 있으면 소개 칸 전체가 화면에 나오지 않는다.
export const host = {
  // 칸 제목. "만드는 사람", "대표 소개" 등으로 바꿔도 된다.
  label: "체험 선생님",
  // TODO: 아래는 화면 확인용 더미 값이다. 실제 정보로 바꿔야 한다.
  name: "○○○ 선생님",
  role: "장구목 휴게실 대표 · 묵·장 만들기 체험 진행",
  photo: "",
  introduction:
    "순창에서 나고 자라 30년 넘게 직접 묵을 쑤고 장을 담가 왔습니다. 집에서 해 먹던 방식 그대로, 처음 오신 분도 쉽게 따라 하실 수 있게 알려드립니다.",
  // 이력. year는 비워도 된다.
  career: [
    { year: "2024", text: "○○군 전통음식 체험 프로그램 운영" },
    { year: "2021", text: "○○ 전통 장류 경연대회 수상" },
    { year: "2019", text: "○○ 방송 '○○○○' 출연" },
    { year: "2015", text: "○○ 자격증 취득" },
    { text: "○○ 마을 부녀회 장 담그기 강의" },
  ] as { year?: string; text: string }[],
};

export const products = [
  {
    id: 1,
    title: "어머니표 누룽지",
    photo: "",
    description: "어머니가 직접 만든 누룽지를 판매합니다.",
  },
  {
    id: 2,
    title: "꿀",
    photo: "",
    description: "매점에서 꿀을 판매합니다.",
  },
  {
    id: 3,
    title: "효소",
    photo: "",
    description: "여러 종류의 효소 제품을 판매합니다.",
  },
  {
    id: 4,
    title: "고추장·된장·간장",
    photo: "",
    description: "고추장, 된장, 간장을 판매합니다.",
  },
];

export const experiences = [
  {
    id: 1,
    title: "묵 체험",
    photo: "",
    description: "묵을 직접 쑤고, 다양한 묵 요리를 만들어 볼 수 있습니다.",
    activities: ["묵 직접 쑤기", "묵무침", "묵전", "묵밥"],
  },
  {
    id: 2,
    title: "장 만들기 체험",
    photo: "",
    description: "고추장, 된장, 간장을 직접 만들어 보는 체험입니다.",
    activities: ["고추장 만들기", "된장 만들기", "간장 만들기"],
  },
];
