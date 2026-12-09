import { PackingItem } from '../types/packing';

// 실제 여행 기록과 분리된 데모 전용 가상 데이터입니다.
export const SAMPLE_PACKING_ITEMS: PackingItem[] = [
  {
    id: 'sample-passport', bag: '기내', category: '서류', item: '여권과 탑승권',
    pouch: '여권 지갑', note: '출발 전 유효기간 확인', checked: true,
  },
  {
    id: 'sample-battery', bag: '기내', category: '전자기기', item: '보조배터리',
    pouch: '전자기기 파우치', note: '위탁 수하물 금지', checked: false,
  },
  {
    id: 'sample-clothes', bag: '위탁', category: '의류', item: '상의 3벌',
    pouch: '의류 압축팩', checked: false,
  },
  {
    id: 'sample-toiletry', bag: '위탁', category: '세면용품', item: '세면도구',
    pouch: '욕실 파우치', note: '액체류 밀봉', checked: true,
  },
];
