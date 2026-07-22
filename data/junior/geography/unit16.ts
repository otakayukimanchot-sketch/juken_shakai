import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "地形図の読み取り",
  questions: [
    {
      id: 1,
      問題: "国土地理院が発行する地形図において、二重の丸の中に「文」の文字が描かれた地図記号は何を表していますか。",
      正解: "小・中学校",
      不正解: [
        "役所",
        "図書館",
        "博物館"
],
      explanation: "二重丸の中に「文」は小・中学校、高校などを表す学校の地図記号です。",
      source: "東大寺学園中・2024"
    }
  ]
};

export default unitData;
