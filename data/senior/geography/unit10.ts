import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "北海道地方と日本の地域的特色",
  questions: [
    {
      id: 1,
      問題: "北海道の根釧台地などで発達している、広い土地と冷涼な気候を活かして、乳牛を多数飼育し、生乳や乳製品を生産する大規模な農業は何ですか。",
      正解: "酪農",
      不正解: [
        "畑作",
        "稲作",
        "混作農業"
],
      explanation: "根釧（こんせん）台地は冷涼で稲作が難しいため、広大な草地を利用した酪農が最も盛んです。",
      source: "札幌南高・2024"
    }
  ]
};

export default unitData;
