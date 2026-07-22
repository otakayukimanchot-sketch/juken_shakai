import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "昭和時代（戦前・世界恐慌）",
  questions: [
    {
      id: 1,
      問題: "1932年、海軍の青年将校らが首相官邸を襲撃し、犬養毅首相を殺害したことで、大正以来の政党政治が幕を閉じるきっかけとなった事件は何ですか。",
      正解: "五・一五事件",
      不正解: [
        "二・二六事件",
        "三・一五事件",
        "満州事変"
],
      explanation: "五・一五事件により、政党内閣の時代が終わり、軍部の発言力が急速に強まっていきました。",
      source: "渋谷教育学園渋谷中・2024"
    }
  ]
};

export default unitData;
