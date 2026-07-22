import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "大正時代",
  questions: [
    {
      id: 1,
      問題: "第一次世界大戦の最中に発生したシベリア出兵を見越して、商人が買い占めたことで価格が急騰し、富山県の主婦たちの抗議から全国に広がった暴動は何ですか。",
      正解: "米騒動",
      不正解: [
        "足尾銅山暴動",
        "小作争議",
        "治安維持法暴動"
],
      explanation: "1918年の米騒動により、寺内正毅内閣が退陣し、原敬による本格的な政党内閣が誕生しました。",
      source: "フェリス女学院中・2024"
    }
  ]
};

export default unitData;
