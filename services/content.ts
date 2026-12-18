// 사이트에 나오는 업체 정보는 모두 여기서 관리한다.
// 빈 값("")인 항목은 화면(푸터, 이용 안내)에 표시되지 않는다.
export const business = {
  name: "장구목 휴게실",
  owner: "",
  registrationNumber: "",
  address: "전북특별자치도 순창군 동계면 장군목길 538-11",
  phone: "0502-5553-6391",
  kakaoChatUrl: "https://pf.kakao.com/_sjDxkn/chat",
  // 예: "매일 09:00 ~ 18:00"
  hours: "",
  // 예: "매주 월요일"
  closedDays: "",
  seats: "약 40석 이상",
  parking: "방문객이 이용할 수 있는 주차 공간이 마련되어 있습니다.",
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

// TODO: 지금은 무료 사진(Unsplash) 임시 이미지다. 실제 장소 사진으로 바꿔야 한다.
// 사진 파일을 public/photos/에 넣고 src를 "/photos/파일명.jpg"로 바꾸면 된다.
export const photos = [
  {
    id: 1,
    alt: "숲속에 자리한 작은 휴게 공간",
    src: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    alt: "따뜻한 분위기의 실내 공간",
    src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    alt: "산과 호수가 어우러진 자연 풍경",
    src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    alt: "나무가 우거진 숲길",
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    alt: "산과 호수가 어우러진 풍경",
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    alt: "햇살이 비치는 숲 풍경",
    src: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=800&q=80",
  },
];

export const products = [
  {
    id: 1,
    title: "어머니표 누룽지",
    description: "어머니가 직접 만든 누룽지를 판매합니다.",
  },
  {
    id: 2,
    title: "꿀",
    description: "매점에서 꿀을 판매합니다.",
  },
  {
    id: 3,
    title: "효소",
    description: "여러 종류의 효소 제품을 판매합니다.",
  },
  {
    id: 4,
    title: "고추장·된장·간장",
    description: "고추장, 된장, 간장을 판매합니다.",
  },
];

export const experiences = [
  {
    id: 1,
    title: "묵 체험",
    description: "묵을 직접 쑤고, 다양한 묵 요리를 만들어 볼 수 있습니다.",
    activities: ["묵 직접 쑤기", "묵무침", "묵전", "묵밥"],
  },
  {
    id: 2,
    title: "장 만들기 체험",
    description: "고추장, 된장, 간장을 직접 만들어 보는 체험입니다.",
    activities: ["고추장 만들기", "된장 만들기", "간장 만들기"],
  },
];
