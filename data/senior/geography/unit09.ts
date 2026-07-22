import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "関東・東北地方",
  questions: [
    {
      id: 1,
      問題: "東北地方の太平洋側において、初夏から夏にかけて吹き、冷害や日照不足の原因となる、冷たく湿った北東の風を何と言いますか。",
      正解: "やませ",
      不正解: [
        "からっ風",
        "フェーン現象",
        "季節風"
],
      explanation: "オホーツク海高気圧から吹き出す「やませ」が長引くと、コメの凶作（冷害）を招きます。",
      source: "仙台第一高・2023"
    }
  ]
};

export default unitData;
