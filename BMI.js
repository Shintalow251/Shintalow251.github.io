'use strict';
const userNameInput = document.getElementById('user-name');
const heightInput = document.getElementById('height');
const weightInput = document.getElementById('weight');
const assessmentButton = document.getElementById('assessment');
const resultDivision = document.getElementById('result-area');

/**
 * 身長と体重からBMIを計算する関数
 * @param {number} heightCm 身長(cm)
 * @param {number} weightKg 体重(kg)
 * @return {number} BMI
 */
function calcBMI(heightCm, weightKg) {
  const heightM = heightCm / 100; // cmをmに変換
  return weightKg / (heightM * heightM);
}

/**
 * BMIから体型の目安を判定する関数
 * @param {number} bmi BMI
 * @return {{label: string, color: string, message: string}} 判定結果
 */
function judgeBMI(bmi) {
  if (bmi < 18.5) {
    return {
      label: '低体重(やせ型)',
      color: 'text-bg-info',
      message: '###userName###のBMIは低めです。食事や睡眠を整えて、体力をつけていきましょう。'
    };
  } else if (bmi < 25) {
    return {
      label: '普通体重',
      color: 'text-bg-success',
      message: '###userName###のBMIは標準の範囲です。今の生活リズムを続けていきましょう。'
    };
  } else {
    return {
      label: '肥満(1度以上)',
      color: 'text-bg-warning',
      message: '###userName###のBMIは高めです。無理のない運動や食事の見直しから始めてみましょう。'
    };
  }
}

/**
 * 名前・身長・体重を渡すと診断結果を返す関数
 * @param {string} userName ユーザの名前
 * @param {number} heightCm 身長(cm)
 * @param {number} weightKg 体重(kg)
 * @return {{bmi: number, label: string, color: string, text: string}} 診断結果
 */
function assessment(userName, heightCm, weightKg) {
  const bmi = calcBMI(heightCm, weightKg);
  const judge = judgeBMI(bmi);
  return {
    bmi: bmi,
    label: judge.label,
    color: judge.color,
    text: judge.message.replaceAll('###userName###', userName)
  };
}

/**
 * エラーメッセージを表示する関数
 * @param {string} message 表示する文章
 */
function showError(message) {
  resultDivision.innerText = '';
  resultDivision.setAttribute('class', 'alert alert-danger');
  resultDivision.innerText = message;
}

assessmentButton.addEventListener(
  'click',
  function () {
    const userName = userNameInput.value;
    const height = Number(heightInput.value);
    const weight = Number(weightInput.value);

    // 入力チェック
    if (userName.length === 0) {
      showError('名前を入力してください。');
      return;
    }
    if (height <= 0 || weight <= 0) {
      showError('身長と体重は、0より大きい数字で入力してください。');
      return;
    }

    const result = assessment(userName, height, weight);

    // 診断結果表示エリアの作成
    resultDivision.innerText = '';
    resultDivision.setAttribute('class', 'card');

    // headerDivision の作成(体型ごとに色が変わる)
    const headerDivision = document.createElement('div');
    headerDivision.setAttribute('class', 'card-header ' + result.color);
    headerDivision.innerText = '診断結果:' + result.label;

    // bodyDivision の作成
    const bodyDivision = document.createElement('div');
    bodyDivision.setAttribute('class', 'card-body');

    const bmiParagraph = document.createElement('p');
    bmiParagraph.setAttribute('class', 'bmi-value');
    bmiParagraph.innerText = 'BMI ' + result.bmi.toFixed(1);

    const textParagraph = document.createElement('p');
    textParagraph.setAttribute('class', 'card-text');
    textParagraph.innerText = result.text;

    bodyDivision.appendChild(bmiParagraph);
    bodyDivision.appendChild(textParagraph);

    resultDivision.appendChild(headerDivision);
    resultDivision.appendChild(bodyDivision);
  }
);

// どの入力欄でも Enter キーで診断できるようにする
[userNameInput, heightInput, weightInput].forEach((input) => {
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      assessmentButton.dispatchEvent(new Event('click'));
    }
  });
});

// テストを行う関数
function test() {
  console.log('BMI診断のテスト');

  // 身長170cm・体重60kg → BMI 約20.76
  console.assert(
    Math.abs(calcBMI(170, 60) - 20.76) < 0.01,
    'BMIの計算が正しくありません。'
  );

  // 判定の境界値
  console.assert(judgeBMI(18.4).label === '低体重(やせ型)', '低体重の判定が正しくありません。');
  console.assert(judgeBMI(18.5).label === '普通体重', '普通体重(下限)の判定が正しくありません。');
  console.assert(judgeBMI(24.9).label === '普通体重', '普通体重(上限)の判定が正しくありません。');
  console.assert(judgeBMI(25).label === '肥満(1度以上)', '肥満の判定が正しくありません。');

  // 名前の置き換え
  console.assert(
    assessment('太郎', 170, 60).text ===
    '太郎のBMIは標準の範囲です。今の生活リズムを続けていきましょう。',
    '名前を置き換える処理が正しくありません。'
  );

  console.log('BMI診断のテスト終了');
}

test();
