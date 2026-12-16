// 빈 값("")인 항목은 푸터에 표시되지 않는다.
export const business = {
  name: "장구목 휴게실",
  owner: "",
  registrationNumber: "",
  address: "전북특별자치도 순창군 동계면 장군목길 538-11",
  phone: "0502-5553-6391",
};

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
