// 사이트에 나오는 업체 정보는 모두 여기서 관리한다.
// 빈 값("")인 항목은 화면(푸터, 이용 안내)에 표시되지 않는다.
export const business = {
  name: "장구목 휴게실 겸 체험장",
  // 비워 두면 푸터에 대표자 이름이 나오지 않는다.
  owner: "",
  registrationNumber: "585-27-02108",
  address: "전북특별자치도 순창군 동계면 장군목길 538-11",
  phone: "0502-5553-6391",
  // 카톡 예약은 지금 받지 않는다. 다시 받으려면 "https://pf.kakao.com/_sjDxkn/chat"을 넣으면 버튼이 나온다.
  kakaoChatUrl: "",
  hours: "매일 09:00 ~ 18:00",
  closedDays: "",
  seats: "약 40석 이상",
  parking: "방문객이 이용할 수 있는 주차 공간이 마련되어 있습니다.",
  // 이용 안내에 나온다. 비우면 메인 인사말의 푸드카 문장도 사라진다.
  foodTruck:
    "영업 신고를 마친 푸드카에서 묵 요리와 음료를 판매합니다. 메뉴와 일정은 전화로 문의해 주세요.",
  // 이용 안내의 푸드카 글 위에 나오는 사진. 비워 두면 "사진 자리"가 나온다.
  foodTruckPhoto: "",
  // 매점 소개와 이용 안내에 나온다.
  voucher:
    "용궐산에서 받으신 순창사랑상품권, 여기서 쓰세요! 종이·카드·QR 모두 받습니다.",
  entrancePhoto: "/photos/휴게실전경 (2).jpg",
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
  { id: 1, label: "휴게실 외관", src: "/photos/휴게실전경 (3).jpg" },
  { id: 2, label: "휴게실 실내", src: "" },
  { id: 3, label: "매점", src: "/photos/음료냉장고.jpg" },
  { id: 4, label: "묵 체험", src: "/photos/휴게실전경 (1).jpg" },
  { id: 5, label: "장 만들기 체험", src: "" },
  { id: 6, label: "주변 풍경", src: "/photos/휴게실전경 (4).jpg" },
];

// 체험을 진행하는 분 소개. name이 비어 있으면 소개 칸 전체가 화면에 나오지 않는다.
export const host = {
  // 칸 제목. "만드는 사람", "대표 소개" 등으로 바꿔도 된다.
  label: "체험 선생님",
  // 실명은 공개하지 않는다. TODO: 식당 운영과 학생 수업 연도를 확인해 채운다.
  name: "장구목 휴게실 대표",
  role: "묵·장·꽃차·자연요리 체험 진행",
  photo: "",
  introduction:
    "약 30년 동안 식당을 운영하며 손맛을 쌓아 왔습니다. 중·고등학생 요리 체험 수업을 진행한 경험으로, 처음 오신 분도 쉽게 따라 하실 수 있게 알려드립니다.",
  // 이력. year만 적으면 "2024", endYear도 적으면 "1994 ~ 2024"처럼 기간으로 나온다.
  // 지금도 하고 있으면 endYear에 "현재"라고 적는다. 둘 다 비워도 된다.
  career: [
    { year: "", endYear: "", text: "식당 운영 (약 30년)" },
    { year: "", endYear: "", text: "중·고등학생 요리 체험 수업 진행" },
    { text: "TV 방송 다수 출연" },
    { year: "", text: "바리스타 1급 자격증 취득" },
  ] as { year?: string; endYear?: string; text: string }[],
};

export const products = [
  {
    id: 1,
    title: "어머니표 누룽지",
    photo: "/photos/누룽지.jpg",
    description: "어머니가 직접 만든 누룽지를 판매합니다.",
  },
  {
    id: 2,
    title: "꿀",
    photo: "/photos/꿀.jpg",
    description: "매점에서 꿀을 판매합니다.",
  },
  {
    id: 3,
    title: "매실청",
    photo: "/photos/매실청(효소).jpg",
    description: "매실청을 판매합니다.",
  },
  {
    id: 4,
    title: "돌배청",
    photo: "/photos/돌배청.jpg",
    description: "돌배청을 판매합니다.",
  },
  {
    id: 5,
    title: "고추장·된장·간장",
    photo: "/photos/된장.jpg",
    description: "고추장, 된장, 간장을 판매합니다.",
  },
  {
    id: 6,
    title: "멸치액젓",
    photo: "/photos/멸치액젓.jpg",
    description: "멸치액젓을 판매합니다.",
  },
  {
    id: 7,
    title: "라면",
    photo: "/photos/라면.jpg",
    description: "컵라면을 판매합니다.",
  },
  {
    id: 8,
    title: "기념품",
    photo: "/photos/각종기념품.jpg",
    description: "여러 가지 기념품을 판매합니다.",
  },
];

// price(1인 체험비)와 duration(소요 시간)은 정해진 것만 적는다. 비워 두면 "준비 중"으로 안내한다.
export const experiences = [
  {
    id: 1,
    title: "묵 체험",
    price: "4만원",
    duration: "1시간",
    photo: "/photos/휴게실전경 (1).jpg",
    description: "묵을 직접 쑤고, 다양한 묵 요리를 만들어 볼 수 있습니다.",
    activities: ["묵 직접 쑤기", "묵무침", "묵전", "묵밥"],
  },
  {
    id: 2,
    title: "장 만들기 체험",
    price: "고추장 3만원 / 낱알메주 9만원",
    duration: "각 30분",
    photo: "",
    description:
      "고추장 만들기와 낱알메주 만들기 중에서 골라 따로 신청하실 수 있습니다.",
    activities: ["고추장 만들기", "낱알메주 만들기 (간장도 함께 나옵니다)"],
  },
  {
    id: 3,
    title: "자연 꽃차 체험",
    price: "3만원대",
    duration: "30분~1시간",
    photo: "",
    description: "여러 가지 꽃으로 꽃차를 직접 만들어 보는 꽃차 교실입니다.",
    activities: ["자연 들꽃차 알아보기", "꽃차 만들기", "꽃차 시음"],
  },
  {
    id: 4,
    title: "자연요리 배우기",
    price: "",
    duration: "1시간",
    photo: "",
    description:
      "자연에서 난 재료로 요리를 배우고 직접 만들어 보는 체험입니다.",
    activities: ["자연 재료 알아보기", "요리 만들기", "시식"],
  },
];
