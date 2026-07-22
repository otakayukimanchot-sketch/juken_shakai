import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "江戸時代（前期）",
  questions: [
    {
      id: 1,
      問題: "三代将軍・徳川家光が定め、全国の大名が1年おきに江戸と自領を往復し、妻や子を人質として江戸に住まわせる制度は何ですか。",
      正解: "参勤交代",
      不正解: [
        "五人組の制",
        "武家諸法度",
        "慶安の御触書"
],
      explanation: "参勤交代は大名に多大な財政負担をかけ、幕府に反抗する力を弱めさせる効果がありました。",
      source: "武蔵中・2024"
    }
  ]
};

export default unitData;
