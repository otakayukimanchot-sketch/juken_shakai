import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "九州・中国四国地方",
  questions: [
    {
      id: 1,
      問題: "瀬戸内海沿岸地域で、雨が少なく温暖な気候を活かして、かつて塩田が広がり、現在は工業都市が連なっている地域を何と呼びますか。",
      正解: "瀬戸内工業地域",
      不正解: [
        "北九州工業地帯",
        "阪神工業地帯",
        "山陽ハイウェイ地区"
],
      explanation: "瀬戸内工業地域は、温暖で波が穏やかな瀬戸内海の海上交通の利便性を活かした臨海工業地域です。",
      source: "修猷館高・2023"
    }
  ]
};

export default unitData;
