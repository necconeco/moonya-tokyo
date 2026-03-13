// 都道府県データ（緯度・経度）
const prefectures = [
  { name: '北海道', lat: 43.0642, lng: 141.3469 },
  { name: '青森県', lat: 40.8244, lng: 140.7400 },
  { name: '岩手県', lat: 39.7036, lng: 141.1527 },
  { name: '宮城県', lat: 38.2688, lng: 140.8721 },
  { name: '秋田県', lat: 39.7186, lng: 140.1024 },
  { name: '山形県', lat: 38.2404, lng: 140.3633 },
  { name: '福島県', lat: 37.7500, lng: 140.4678 },
  { name: '茨城県', lat: 36.3418, lng: 140.4468 },
  { name: '栃木県', lat: 36.5657, lng: 139.8836 },
  { name: '群馬県', lat: 36.3912, lng: 139.0608 },
  { name: '埼玉県', lat: 35.8569, lng: 139.6489 },
  { name: '千葉県', lat: 35.6047, lng: 140.1233 },
  { name: '東京都', lat: 35.6895, lng: 139.6917 },
  { name: '神奈川県', lat: 35.4478, lng: 139.6425 },
  { name: '新潟県', lat: 37.9026, lng: 139.0236 },
  { name: '富山県', lat: 36.6953, lng: 137.2114 },
  { name: '石川県', lat: 36.5947, lng: 136.6256 },
  { name: '福井県', lat: 36.0652, lng: 136.2216 },
  { name: '山梨県', lat: 35.6642, lng: 138.5684 },
  { name: '長野県', lat: 36.6513, lng: 138.1810 },
  { name: '岐阜県', lat: 35.3912, lng: 136.7223 },
  { name: '静岡県', lat: 34.9769, lng: 138.3831 },
  { name: '愛知県', lat: 35.1802, lng: 136.9066 },
  { name: '三重県', lat: 34.7303, lng: 136.5086 },
  { name: '滋賀県', lat: 35.0045, lng: 135.8686 },
  { name: '京都府', lat: 35.0116, lng: 135.7681 },
  { name: '大阪府', lat: 34.6863, lng: 135.5200 },
  { name: '兵庫県', lat: 34.6913, lng: 135.1830 },
  { name: '奈良県', lat: 34.6851, lng: 135.8328 },
  { name: '和歌山県', lat: 34.2261, lng: 135.1675 },
  { name: '鳥取県', lat: 35.5039, lng: 134.2381 },
  { name: '島根県', lat: 35.4723, lng: 133.0505 },
  { name: '岡山県', lat: 34.6618, lng: 133.9344 },
  { name: '広島県', lat: 34.3966, lng: 132.4596 },
  { name: '山口県', lat: 34.1859, lng: 131.4714 },
  { name: '徳島県', lat: 34.0658, lng: 134.5593 },
  { name: '香川県', lat: 34.3401, lng: 134.0434 },
  { name: '愛媛県', lat: 33.8416, lng: 132.7657 },
  { name: '高知県', lat: 33.5597, lng: 133.5311 },
  { name: '福岡県', lat: 33.6064, lng: 130.4183 },
  { name: '佐賀県', lat: 33.2494, lng: 130.2988 },
  { name: '長崎県', lat: 32.7448, lng: 129.8737 },
  { name: '熊本県', lat: 32.7898, lng: 130.7417 },
  { name: '大分県', lat: 33.2382, lng: 131.6126 },
  { name: '宮崎県', lat: 31.9111, lng: 131.4239 },
  { name: '鹿児島県', lat: 31.5602, lng: 130.5581 },
  { name: '沖縄県', lat: 26.2124, lng: 127.6809 }
];

// 月星座データ（SVGアイコン）
const zodiacSigns = [
  {
    name: '牡羊座',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M30 70 Q30 30 50 30 Q70 30 70 70 M50 30 L50 80"/></svg>',
    description: '月星座が牡羊座のあなたは、感情がストレートで行動的。内面には強いエネルギーと情熱を秘めています。困難に直面しても前向きに突き進む力を持ち、新しいことへの挑戦を恐れません。'
  },
  {
    name: '牡牛座',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><circle cx="50" cy="58" r="22"/><path d="M28 40 Q28 20 50 20 Q72 20 72 40"/></svg>',
    description: '月星座が牡牛座のあなたは、安定と安心を求める穏やかな心の持ち主。五感が鋭く、美しいものや心地よいものに癒されます。一度決めたことはじっくりと取り組む粘り強さがあります。'
  },
  {
    name: '双子座',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M25 20 L75 20 M25 80 L75 80 M35 20 L35 80 M65 20 L65 80"/></svg>',
    description: '月星座が双子座のあなたは、好奇心旺盛で知的な刺激を求めます。コミュニケーション能力が高く、様々な人と繋がることで心が満たされます。変化を楽しむ柔軟な精神の持ち主です。'
  },
  {
    name: '蟹座',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><circle cx="35" cy="45" r="15"/><circle cx="65" cy="45" r="15"/><path d="M35 60 Q35 75 50 75 Q65 75 65 60"/></svg>',
    description: '月星座が蟹座のあなたは、感受性が豊かで家族や親しい人を大切にします。温かい心で周囲を包み込む力があり、直感力にも優れています。安心できる居場所があることで力を発揮します。'
  },
  {
    name: '獅子座',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><circle cx="40" cy="35" r="18"/><path d="M52 48 Q70 55 65 75 Q60 85 50 80"/></svg>',
    description: '月星座が獅子座のあなたは、自己表現への欲求が強く、認められることで輝きます。寛大で温かい心を持ち、創造性に溢れています。人を楽しませることに喜びを感じる情熱的な性格です。'
  },
  {
    name: '乙女座',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M30 20 L30 65 Q30 80 45 80 M45 20 L45 80 M60 20 L60 65 Q75 65 75 80 L80 85 M60 50 L75 50"/></svg>',
    description: '月星座が乙女座のあなたは、細やかな気配りができる実務家タイプ。完璧を求める傾向があり、分析力に優れています。人の役に立つことで心が満たされ、健康や日常生活を大切にします。'
  },
  {
    name: '天秤座',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 75 L80 75 M50 75 L50 45 M25 45 L75 45 M25 45 L20 30 Q35 25 25 45 M75 45 L80 30 Q65 25 75 45"/></svg>',
    description: '月星座が天秤座のあなたは、調和とバランスを重視する平和主義者。美的センスに優れ、人間関係を大切にします。公平さを求め、争いを好まない穏やかな性格です。'
  },
  {
    name: '蠍座',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M25 20 L25 65 Q25 80 40 80 L40 20 M40 80 L55 80 L55 20 M55 65 Q55 80 70 80 L80 70 M75 65 L80 70 L75 75"/></svg>',
    description: '月星座が蠍座のあなたは、深い感情と強い意志を持っています。一度心を開いた相手には深い愛情を注ぎ、物事の本質を見抜く洞察力があります。変容と再生の力を秘めています。'
  },
  {
    name: '射手座',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M25 75 L75 25 M55 25 L75 25 L75 45 M30 50 L70 50"/></svg>',
    description: '月星座が射手座のあなたは、自由を愛し、冒険心に溢れています。楽観的で前向きな性格で、哲学的なことや異文化に興味を持ちます。束縛を嫌い、広い世界を見たいという欲求があります。'
  },
  {
    name: '山羊座',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M30 25 Q45 25 50 45 L50 60 Q50 80 65 80 Q80 80 80 65 Q80 50 65 50 Q50 50 50 60"/></svg>',
    description: '月星座が山羊座のあなたは、責任感が強く、目標に向かって着実に進む努力家。内面は意外と繊細で、信頼できる人間関係を築くことを大切にします。社会的な成功を目指す野心を持っています。'
  },
  {
    name: '水瓶座',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 35 Q35 45 50 35 Q65 25 80 35 M20 55 Q35 65 50 55 Q65 45 80 55"/></svg>',
    description: '月星座が水瓶座のあなたは、独創的で自由な発想の持ち主。常識にとらわれず、個性を大切にします。人道的な考えを持ち、社会をより良くしたいという理想を抱いています。'
  },
  {
    name: '魚座',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M25 30 Q45 50 25 70 M25 30 Q5 50 25 70 M75 30 Q55 50 75 70 M75 30 Q95 50 75 70 M25 50 L75 50"/></svg>',
    description: '月星座が魚座のあなたは、豊かな想像力と共感力を持っています。芸術的なセンスに恵まれ、スピリチュアルなことに惹かれます。優しく繊細な心で、人の痛みに寄り添うことができます。'
  }
];

// DOM要素
const birthYearSelect = document.getElementById('birthYear');
const birthMonthSelect = document.getElementById('birthMonth');
const birthDaySelect = document.getElementById('birthDay');
const birthHourSelect = document.getElementById('birthHour');
const birthMinuteSelect = document.getElementById('birthMinute');
const birthPlaceSelect = document.getElementById('birthPlace');
const birthForm = document.getElementById('birthForm');
const resultSection = document.getElementById('result');

// セレクトボックスの初期化
function initializeSelects() {
  // 年（1920〜現在）
  const currentYear = new Date().getFullYear();
  for (let year = currentYear; year >= 1920; year--) {
    const option = document.createElement('option');
    option.value = year;
    option.textContent = `${year}年`;
    birthYearSelect.appendChild(option);
  }

  // 月
  for (let month = 1; month <= 12; month++) {
    const option = document.createElement('option');
    option.value = month;
    option.textContent = `${month}月`;
    birthMonthSelect.appendChild(option);
  }

  // 日
  for (let day = 1; day <= 31; day++) {
    const option = document.createElement('option');
    option.value = day;
    option.textContent = `${day}日`;
    birthDaySelect.appendChild(option);
  }

  // 時
  for (let hour = 0; hour <= 23; hour++) {
    const option = document.createElement('option');
    option.value = hour;
    option.textContent = `${hour}時`;
    birthHourSelect.appendChild(option);
  }

  // 分
  for (let minute = 0; minute <= 59; minute++) {
    const option = document.createElement('option');
    option.value = minute;
    option.textContent = `${minute}分`;
    birthMinuteSelect.appendChild(option);
  }

  // 都道府県
  prefectures.forEach((pref, index) => {
    const option = document.createElement('option');
    option.value = index;
    option.textContent = pref.name;
    birthPlaceSelect.appendChild(option);
  });
}

// 黄道経度から星座を取得
function getZodiacFromLongitude(longitude) {
  // 黄道経度を0-360の範囲に正規化
  let normalizedLong = longitude % 360;
  if (normalizedLong < 0) normalizedLong += 360;

  // 30度ごとに星座が変わる
  const signIndex = Math.floor(normalizedLong / 30);
  return zodiacSigns[signIndex];
}

// 月星座を計算
function calculateMoonSign(year, month, day, hour, minute, prefIndex) {
  const pref = prefectures[prefIndex];

  // Astronomy EngineのMakeTimeにローカル時間を渡す
  // MakeTimeはDate objectを受け取り、自動的にUTCとして扱う
  // 日本時間(JST = UTC+9)からUTCに変換
  const utcHour = hour - 9;
  let utcDay = day;
  let utcMonth = month;
  let utcYear = year;

  let adjustedHour = utcHour;
  if (utcHour < 0) {
    adjustedHour = utcHour + 24;
    utcDay -= 1;
    if (utcDay < 1) {
      utcMonth -= 1;
      if (utcMonth < 1) {
        utcMonth = 12;
        utcYear -= 1;
      }
      // 前月の最終日を取得
      utcDay = new Date(utcYear, utcMonth, 0).getDate();
    }
  }

  // Astronomy Engineで月の黄道座標を計算
  const time = Astronomy.MakeTime(new Date(Date.UTC(utcYear, utcMonth - 1, utcDay, adjustedHour, minute, 0)));

  // 月の黄道座標を取得
  const moon = Astronomy.EclipticGeoMoon(time);

  console.log(`Input: ${year}/${month}/${day} ${hour}:${minute}`);
  console.log(`UTC: ${utcYear}/${utcMonth}/${utcDay} ${adjustedHour}:${minute}`);
  console.log(`Moon longitude: ${moon.lon}`);
  console.log(`Zodiac index: ${Math.floor(moon.lon / 30)}`);

  return getZodiacFromLongitude(moon.lon);
}

// Google スプレッドシートにデータを送信
const SHEET_URL = 'https://script.google.com/macros/s/AKfycbyYDkEX_SeQdbVJKpmppr124wkt6Y1TQUyHTuoF8-hAqq4q_x1mflEuXiwgbm-xoV-E/exec';

function sendToSheet(data) {
  fetch(SHEET_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data)
  }).catch(err => console.log('Sheet送信エラー:', err));
}

// SNSシェアURLを生成
function updateShareLinks(signName) {
  const text = `私の月星座は「${signName}」でした！あなたも調べてみませんか？`;
  const url = window.location.href;

  // X (Twitter)
  const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
  document.getElementById('shareX').href = xUrl;

  // LINE
  const lineUrl = `https://line.me/R/msg/text/?${encodeURIComponent(text + '\n' + url)}`;
  document.getElementById('shareLine').href = lineUrl;
}

// フォーム送信処理
birthForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const year = parseInt(birthYearSelect.value);
  const month = parseInt(birthMonthSelect.value);
  const day = parseInt(birthDaySelect.value);
  const hour = parseInt(birthHourSelect.value);
  const minute = parseInt(birthMinuteSelect.value);
  const prefIndex = parseInt(birthPlaceSelect.value);

  // 月星座を計算
  const moonSign = calculateMoonSign(year, month, day, hour, minute, prefIndex);

  // スプレッドシートにデータ送信
  sendToSheet({
    birthDate: `${year}/${month}/${day}`,
    birthTime: `${hour}:${String(minute).padStart(2, '0')}`,
    birthPlace: prefectures[prefIndex].name,
    result: moonSign.name
  });

  // 結果を表示
  document.getElementById('moonIcon').innerHTML = moonSign.icon;
  document.getElementById('resultSign').textContent = moonSign.name;
  document.getElementById('resultDescription').textContent = moonSign.description;

  // シェアリンクを更新
  updateShareLinks(moonSign.name);

  // 結果セクションを表示
  resultSection.style.display = 'block';

  // 結果セクションまでスクロール
  resultSection.scrollIntoView({ behavior: 'smooth' });
});

// 初期化
initializeSelects();
