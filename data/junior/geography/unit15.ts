import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "統計・グラフの読み取り",
  questions: [
    {
      id: 1,
      問題: "日本の食料自給率（カロリーベース）は近年、およそ何％前後で推移していますか。",
      正解: "約38%",
      不正解: [
        "約20%",
        "約60%",
        "約80%"
],
      explanation: "日本の食料自給率はカロリーベースで38%前後（令和期）と、主要先進国の中でも低い水準です。",
      source: "栄光学園中・2023"
    }
  ]
};

export default unitData;
