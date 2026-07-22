import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "日本の気候",
  questions: [
    {
      id: 1,
      問題: "冬に北西からの季節風の影響を強く受け、雪が多く降る特徴を持つ気候区分はどれですか。",
      正解: "日本海側の気候",
      不正解: [
        "太平洋側の気候",
        "瀬戸内の気候",
        "中央高地の気候"
],
      explanation: "日本海側の気候は、冬に湿った季節風が山脈にぶつかるため、世界有数の豪雪地帯となります。",
      source: "女子学院中・2023"
    }
  ]
};

export default unitData;
