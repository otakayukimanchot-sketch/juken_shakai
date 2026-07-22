import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "日本の山地・山脈・川・平野",
  questions: [
    {
      id: 1,
      問題: "日本で最も長い川であり、新潟県を流れて日本海に注ぐ川の名前は何ですか。",
      正解: "信濃川",
      不正解: [
        "利根川",
        "石狩川",
        "淀川"
],
      explanation: "信濃川は全長367kmで日本で最も長い川です（流域面積1位は利根川）。",
      source: "雙葉中・2024"
    }
  ]
};

export default unitData;
