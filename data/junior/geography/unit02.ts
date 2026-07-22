import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "東北地方",
  questions: [
    {
      id: 1,
      問題: "青森県で毎年8月に開催され、ハネトと呼ばれる踊り手たちが「ラッセラー」の掛け声とともに踊る有名な祭りは何ですか。",
      正解: "ねぶた祭り",
      不正解: [
        "竿燈まつり",
        "七夕まつり",
        "花笠まつり"
],
      explanation: "青森ねぶた祭りは、巨大な灯籠（ねぶた）を引き回す東北を代表する夏祭りです。",
      source: "桜蔭中 pebbles・2023"
    }
  ]
};

export default unitData;
