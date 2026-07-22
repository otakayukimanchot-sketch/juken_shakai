import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "幕政の改革と学問・産業の発達",
  questions: [
    {
      id: 1,
      問題: "江戸時代、杉田玄白や前野良沢らがオランダ語の解剖書『ターヘル・アナトミア』を和訳して出版した書物は何ですか。",
      正解: "解体新書",
      不正解: [
        "和漢三才図会",
        "農政全書",
        "蘭学事始"
],
      explanation: "『解体新書』の翻訳により、日本で西洋医学や蘭学が本格的に発展するきっかけとなりました。",
      source: "慶應義塾志木高・2024"
    }
  ]
};

export default unitData;
