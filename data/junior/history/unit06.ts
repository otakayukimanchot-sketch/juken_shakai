import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "室町時代",
  questions: [
    {
      id: 1,
      問題: "足利義満が明（中国）と始めた、正式な貿易船と海賊（倭寇）を区別するために割り札を用いた貿易を何と呼びますか。",
      正解: "勘合貿易（日明貿易）",
      不正解: [
        "朱印船貿易",
        "南蛮貿易",
        "日宋貿易"
],
      explanation: "勘合（かんごう）と呼ばれる札を合わせることで、密貿易や海賊防ぐ交易をおこないました。",
      source: "駒場東邦中・2024"
    }
  ]
};

export default unitData;
