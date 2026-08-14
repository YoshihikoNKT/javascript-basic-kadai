// 今日の日付を取得
const today = new Date();

// 年・月・日を取得（getMonth()は0始まりなので+1する）
const year = today.getFullYear();
const month = today.getMonth() + 1;
const date = today.getDate();

// 「〇年〇月〇日」の形式で出力
console.log(`${year}年${month}月${date}日`);