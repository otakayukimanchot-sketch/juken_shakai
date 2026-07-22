import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "日本国憲法と基本的人権",
  questions: [
    {
      id: 1,
      問題: "日本国憲法が掲げる「三大原則」に含まれない、関係のない概念はどれですか。",
      正解: "法の支配",
      不正解: [
        "国民主権",
        "基本的人権の尊重",
        "平和主義"
],
      explanation: "憲法の三大原則は「国民主権」「基本的人権の尊重」「平和主義」です。「法の支配」は英米法の重要概念です。",
      source: "雙葉中・2023"
    }
  ]
};

export default unitData;
