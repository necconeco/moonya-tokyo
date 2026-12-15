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
    catch: 'まっすぐな火を、胸に灯している人',
    comfort: '自分で決めて、すぐ動ける自由',
    stress: '急にイライラが増えたら、思うように動けていないサイン',
    recoveryLines: ['まず体を動かして。', '少し歩くだけでも、', '気持ちがすっと軽くなるよ'],
    recovery: 'まず体を動かして。少し歩くだけでも、気持ちがすっと軽くなるよ。',
    honne: '思ったことがすぐ顔に出るタイプ。黙りこんだら、それが一番の本音。',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M30 70 Q30 30 50 30 Q70 30 70 70 M50 30 L50 80"/></svg>',
    description: '気持ちがそのまま行動になる人。うれしいも悔しいもすぐ顔に出て、そのぶん引きずらないのが強みです。待たされることや、気持ちを押さえこむことが、いちばん心を疲れさせます。'
  },
  {
    name: '牡牛座',
    catch: 'ゆっくり、確かなものを愛する人',
    comfort: 'いつもの場所、いつもの味、ゆっくり流れる時間',
    stress: '頑固になってきたら、変化に疲れているサイン',
    recoveryLines: ['五感を満たしてあげて。', 'おいしいごはんと、', 'やわらかい毛布'],
    recovery: '五感を満たしてあげて。おいしいごはんと、やわらかい毛布。',
    honne: '好きなものをすすめてきたら、心を許しているサイン。',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><circle cx="50" cy="58" r="22"/><path d="M28 40 Q28 20 50 20 Q72 20 72 40"/></svg>',
    description: '心が落ち着くのは、変わらないものに囲まれているとき。食べもの、手ざわり、香りなど、五感が満たされると気持ちも整います。急な変化や、せかされることが苦手です。'
  },
  {
    name: '双子座',
    catch: 'ことばで心をほどく人',
    comfort: '気軽に話せる人と、ほどよい刺激',
    stress: '頭の中がずっと忙しいときは、休めていないサイン',
    recoveryLines: ['話す・書くで外に出して。', '頭の中をメモに', '書くだけでもいいよ'],
    recovery: '話す・書くで外に出して。頭の中をメモに書くだけでもいいよ。',
    honne: '口数がいつもより多いときほど、本当の気持ちは別のところに。',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M25 20 L75 20 M25 80 L75 80 M35 20 L35 80 M65 20 L65 80"/></svg>',
    description: '気持ちは、話したり書いたりすることで整理されていく人。新しい情報や会話が心の栄養です。同じことの繰り返しや、話せる相手がいない状態がいちばんこたえます。'
  },
  {
    name: '蟹座',
    catch: '大切な人を、まるごと包む人',
    comfort: '家、なじみの人、思い出のあるもの',
    stress: '殻にこもりがちになったら、傷ついているサイン',
    recoveryLines: ['安心できる場所に', 'こもっていいよ。', '温かい飲みものをそばに'],
    recovery: '安心できる場所にこもっていいよ。温かい飲みものをそばに。',
    honne: '「大丈夫」が増えてきたら、本当は寂しいのかも。',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><circle cx="35" cy="45" r="15"/><circle cx="65" cy="45" r="15"/><path d="M35 60 Q35 75 50 75 Q65 75 65 60"/></svg>',
    description: '月がもっとも居心地よく働く星座です。身近な人の気持ちに敏感で、守りたいものがあるほど強くなれます。そのぶん、安心できる居場所がないと、心が一気に不安定になります。'
  },
  {
    name: '獅子座',
    catch: 'あたたかい光で、まわりを照らす人',
    comfort: '好きなことに打ちこめる時間と、見ていてくれる人',
    stress: '明るくふるまうのがしんどくなったら、疲れているサイン',
    recoveryLines: ['好きな服、好きなこと。', '「わたし、がんばってる」って', '認めてあげて'],
    recovery: '好きな服、好きなこと。「わたし、がんばってる」って認めてあげて。',
    honne: 'さらっと自分の話をしてきたら、「見ていてほしい」の合図。',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><circle cx="40" cy="35" r="18"/><path d="M52 48 Q70 55 65 75 Q60 85 50 80"/></svg>',
    description: '心が満たされるのは、自分らしさを認めてもらえたとき。人を楽しませるのが上手で、まわりの良さを見つけるのも得意です。無視されたり、軽く扱われたりすると、深く傷つきます。'
  },
  {
    name: '乙女座',
    catch: '小さなやさしさを、毎日積みかさねる人',
    comfort: '整った部屋と、決まった毎日のリズム',
    stress: '自分へのダメ出しが増えたら、がんばりすぎのサイン',
    recoveryLines: ['小さく整えると落ち着くよ。', '机の上をひとつ', '片づけるだけでいい'],
    recovery: '小さく整えると落ち着くよ。机の上をひとつ片づけるだけでいい。',
    honne: '細かいことを気にしはじめたら、不安がたまっているサイン。',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M30 20 L30 65 Q30 80 45 80 M45 20 L45 80 M60 20 L60 65 Q75 65 75 80 L80 85 M60 50 L75 50"/></svg>',
    description: '気持ちは表に出しにくいけれど、内側はとても繊細。人の役に立てたときや、身のまわりが整っているときに落ち着きます。先の見えない状況では、心配ごとが頭から離れなくなりがちです。'
  },
  {
    name: '天秤座',
    catch: '心地よい関係を、そっと整える人',
    comfort: '調和のとれた人間関係と、きれいなもの',
    stress: '決められない時間が長いときは、気をつかいすぎのサイン',
    recoveryLines: ['きれいなものに触れて。', 'お花や景色、', '好きな人とのお茶'],
    recovery: 'きれいなものに触れて。お花や景色、好きな人とのお茶。',
    honne: '「どっちでもいいよ」が続いたら、言えない本音を抱えているのかも。',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 75 L80 75 M50 75 L50 45 M25 45 L75 45 M25 45 L20 30 Q35 25 25 45 M75 45 L80 30 Q65 25 75 45"/></svg>',
    description: 'まわりが穏やかだと、自分の心も穏やかでいられる人。美しいものや、気の合う人との時間が心を満たします。争いごとや、白黒をはっきりつけなければいけない場面が苦手です。'
  },
  {
    name: '蠍座',
    catch: '深く、一途に感じる人',
    comfort: '心から信頼できる、ごく少数の人',
    stress: '白黒つけたくなったら、不安が大きくなっているサイン',
    recoveryLines: ['誰にも邪魔されない', '時間をつくって。', 'ひとりで深く没頭できるもの'],
    recovery: '誰にも邪魔されない時間をつくって。ひとりで深く没頭できるもの。',
    honne: '急に距離をとったら、深く考えている途中。',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M25 20 L25 65 Q25 80 40 80 L40 20 M40 80 L55 80 L55 20 M55 65 Q55 80 70 80 L80 70 M75 65 L80 70 L75 75"/></svg>',
    description: '感情の深さは12星座でいちばん。めったに見せないぶん、信頼した相手には心をまるごと預けます。表面だけの付き合いや、裏切りにはとても敏感です。'
  },
  {
    name: '射手座',
    catch: '心に、いつも遠くの景色を持つ人',
    comfort: '自由に動ける余白と、これからの楽しみ',
    stress: '投げやりな気持ちになったら、窮屈さが限界のサイン',
    recoveryLines: ['いつもと違う景色へ。', '行ってみたい場所を', '思い浮かべるだけでも'],
    recovery: 'いつもと違う景色へ。行ってみたい場所を思い浮かべるだけでも。',
    honne: '「どこか行きたいな」は、今の場所が少し窮屈なサイン。',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M25 75 L75 25 M55 25 L75 25 L75 45 M30 50 L70 50"/></svg>',
    description: '心が元気になるのは、新しい世界にふれたとき。旅や学び、まだ知らない考え方が栄養です。縛られることや、同じ場所にとどまり続けることが、いちばん息苦しく感じます。'
  },
  {
    name: '山羊座',
    catch: '静かに、責任を背負える人',
    comfort: '自分で決めた目標と、積み上げてきたもの',
    stress: '「休んじゃだめ」と思いはじめたら、休みどきのサイン',
    recoveryLines: ['予定をひとつ減らして。', '「休む」も', '大事な仕事だよ'],
    recovery: '予定をひとつ減らして。「休む」も大事な仕事だよ。',
    honne: 'ぐちをこぼしてくれたら、それは信頼のしるし。',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M30 25 Q45 25 50 45 L50 60 Q50 80 65 80 Q80 80 80 65 Q80 50 65 50 Q50 50 50 60"/></svg>',
    description: '弱音を吐くより、黙ってやるべきことをこなす人。きちんと結果を出せたときに安心します。そのぶん甘えたり休んだりするのが苦手で、気づけば疲れをためこんでいることも。'
  },
  {
    name: '水瓶座',
    catch: '自分のままでいる自由を、大切にする人',
    comfort: 'ひとりの時間と、ほどよい距離の仲間',
    stress: 'そっけなくなったら、心の余白が足りないサイン',
    recoveryLines: ['少し距離をとって、ひとりに。', '自由な時間が', '心を戻してくれる'],
    recovery: '少し距離をとって、ひとりに。自由な時間が心を戻してくれる。',
    honne: 'ふと連絡が途絶えたら、ひとりで気持ちを整理したいだけ。',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 35 Q35 45 50 35 Q65 25 80 35 M20 55 Q35 65 50 55 Q65 45 80 55"/></svg>',
    description: '感情にのみこまれるより、少し離れて眺めるほうが落ち着く人。人と同じでなくていい、と思える場所で心がほどけます。べったりした関係や、決めつけられることが苦手です。'
  },
  {
    name: '魚座',
    catch: '人の気持ちに、そっと寄りそえる人',
    comfort: '想像の世界にひたれる時間と、受けとめてくれる人',
    stress: 'ぼんやりが続いたら、受けとりすぎのサイン',
    recoveryLines: ['音楽、湯船、眠り。', '心がゆるむものに', '身をまかせて'],
    recovery: '音楽、湯船、眠り。心がゆるむものに身をまかせて。',
    honne: '涙もろくなっていたら、心がいっぱいになっているサイン。',
    icon: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M25 30 Q45 50 25 70 M25 30 Q5 50 25 70 M75 30 Q55 50 75 70 M75 30 Q95 50 75 70 M25 50 L75 50"/></svg>',
    description: 'まわりの感情を自分のことのように感じる、とてもやさしい人。音楽や物語、夢の世界で心が回復します。そのぶん人の気持ちを受けとりすぎて、自分の気持ちがわからなくなることも。'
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


// 太陽星座を計算（日本時間で入力された日時）
function calculateSunSign(year, month, day, hour, minute) {
  const date = new Date(Date.UTC(year, month - 1, day, hour - 9, minute, 0));
  const sun = Astronomy.SunPosition(Astronomy.MakeTime(date));
  return getZodiacFromLongitude(sun.elon);
}

const LINE_ADD_URL = 'https://line.me/R/ti/p/@878zgfzr';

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
  const sunSign = calculateSunSign(year, month, day, hour, minute);

  // スプレッドシートにデータ送信
  sendToSheet({
    birthDate: `${year}/${month}/${day}`,
    birthTime: `${hour}:${String(minute).padStart(2, '0')}`,
    birthPlace: prefectures[prefIndex].name,
    result: moonSign.name
  });

  // 結果を表示
  const signIndex = zodiacSigns.indexOf(moonSign);
  currentSign = moonSign;
  currentPhase = phaseForSign(signIndex);
  document.getElementById('resultMoon').innerHTML = moonPhaseSvg(currentPhase, 120, 1.4);
  document.getElementById('resultGlyph').innerHTML = glyphSvg(moonSign.name, 26);
  document.getElementById('resultSign').textContent = moonSign.name;
  document.getElementById('resultDescription').textContent = moonSign.description;
  document.getElementById('resultRecovery').textContent = moonSign.recovery;
  document.getElementById('resultCatch').textContent = moonSign.catch;
  document.getElementById('resultComfort').textContent = moonSign.comfort;
  document.getElementById('resultStress').textContent = moonSign.stress;
  document.getElementById('resultHonne').textContent = moonSign.honne;
  document.getElementById('imageWrap').hidden = true;
  document.getElementById('sunSignName').textContent = sunSign.name;
  document.getElementById('moonSignName').textContent = moonSign.name;
  document.getElementById('aikotoba').textContent = `${sunSign.name}×${moonSign.name}`;
  document.getElementById('copyNote').textContent = '';

  // シェアリンクを更新
  updateShareLinks(moonSign.name);

  // 結果セクションを表示
  resultSection.hidden = false;

  // 結果セクションまでスクロール
  resultSection.scrollIntoView({ behavior: 'smooth' });
});

// ===== 月の満ち欠けの線画 =====
const INK = '#1F1A1A';
let currentSign = null;
let currentPhase = 0;

// 星座ごとに満ち欠けを少しずつずらす（Instagram投稿と同じ並び）
function phaseForSign(index) {
  return (index + 0.5) / 12;
}

// t: 0=新月 → 0.5=満月 → 1=新月
function moonPhasePath(t, c, r) {
  const k = Math.cos(2 * Math.PI * t);
  const rx = Math.max(0.5, Math.abs(k) * r);
  const top = `${c},${c - r}`;
  const bot = `${c},${c + r}`;
  if (t < 0.5) {
    const s = t < 0.25 ? 0 : 1;
    return `M${top} A${r} ${r} 0 0 1 ${bot} A${rx} ${r} 0 0 ${s} ${top}Z`;
  }
  const s = t > 0.75 ? 1 : 0;
  return `M${top} A${r} ${r} 0 0 0 ${bot} A${rx} ${r} 0 0 ${s} ${top}Z`;
}

function moonPhaseSvg(t, size, sw) {
  const c = size / 2;
  const r = c - sw;
  return `<svg viewBox="0 0 ${size} ${size}" aria-hidden="true"><path d="${moonPhasePath(t, c, r)}" fill="${INK}" fill-opacity="0.14"/><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${INK}" stroke-width="${sw}"/></svg>`;
}

// 12星座の記号（線画、100×100）
const ZODIAC_GLYPHS = {
  "牡羊座": [
    "M50 88 V42",
    "M50 42 A17 17 0 0 0 16 42 A9 9 0 0 0 25 51",
    "M50 42 A17 17 0 0 1 84 42 A9 9 0 0 1 75 51"
  ],
  "牡牛座": [
    "M16 16 A34 34 0 0 0 84 16",
    "M60.00 87.32 A20.0 20.0 0 1 1 70.00 70.00"
  ],
  "双子座": [
    "M22 18 Q50 28 78 18",
    "M22 84 Q50 74 78 84",
    "M38 25 V77",
    "M62 25 V77"
  ],
  "蟹座": [
    "M21.54 36.92 A9.0 9.0 0 1 1 23.11 45.79",
    "M30 31 A44 44 0 0 1 86 38",
    "M78.46 65.08 A9.0 9.0 0 1 1 76.89 56.21",
    "M70 71 A44 44 0 0 1 14 64"
  ],
  "獅子座": [
    "M22.29 71.19 A12.0 12.0 0 1 1 34.10 73.28",
    "M40 55 C34 34 46 16 62 16 C76 16 84 28 80 42 C76 56 66 62 66 74 C66 84 74 88 84 82"
  ],
  "乙女座": [
    "M14 32 V80",
    "M14 42 A10 10 0 0 1 34 42 V80",
    "M34 42 A10 10 0 0 1 54 42 V80",
    "M54 60 C62 50 80 52 80 66 C80 78 68 84 58 92"
  ],
  "天秤座": [
    "M14 82 H86",
    "M14 64 H33 A18 18 0 1 1 67 64 H86"
  ],
  "蠍座": [
    "M12 32 V80",
    "M12 42 A10 10 0 0 1 32 42 V80",
    "M32 42 A10 10 0 0 1 52 42 V72 A12 12 0 0 0 64 84 H86",
    "M78 76 L86 84 L78 92"
  ],
  "射手座": [
    "M18 84 L80 22",
    "M56 22 H80 V46",
    "M34 50 L52 68"
  ],
  "山羊座": [
    "M12 26 C20 26 26 36 30 60 C34 36 40 26 48 26 V70 C48 84 56 90 66 90 A11 11 0 1 0 55 78"
  ],
  "水瓶座": [
    "M12 42 Q21 30 30 42 T48 42 T66 42 T84 42",
    "M12 66 Q21 54 30 66 T48 66 T66 66 T84 66"
  ],
  "魚座": [
    "M22 14 A52 52 0 0 1 22 86",
    "M78 14 A52 52 0 0 0 78 86",
    "M18 50 H82"
  ]
};

function glyphSvg(name, size) {
  const paths = (ZODIAC_GLYPHS[name] || []).map(d => `<path d="${d}"/>`).join('');
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

function renderHeroPhases() {
  const wrap = document.getElementById('heroPhases');
  wrap.innerHTML = [0.12, 0.3, 0.5, 0.7, 0.88].map(t => moonPhaseSvg(t, 22, 1.1)).join('');
}

// ===== シェア用画像（1080×1920、ストーリーズ向け）=====
const logoImage = new Image();
logoImage.src = 'assets/logo.png';

function wrapLines(ctx, text, maxWidth) {
  const lines = [];
  let line = '';
  for (const ch of text) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line) {
      // 句読点や閉じ括弧が行頭に来ないようにする
      if ('、。」）'.includes(ch)) {
        line = test;
        continue;
      }
      lines.push(line);
      line = ch;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

async function buildShareImage(sign, phase) {
  const W = 1080, H = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const font = (weight, size) => `${weight} ${size}px 'Zen Maru Gothic', sans-serif`;

  try {
    await Promise.all([
      document.fonts.load(font(700, 200), sign.name),
      document.fonts.load(font(500, 46), sign.recovery),
      logoImage.decode()
    ]);
  } catch (e) {
    // フォントやロゴが読めなくても画像はつくる
  }

  ctx.fillStyle = '#F2E5E5';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  if (logoImage.complete && logoImage.naturalWidth) {
    const lw = 300;
    const lh = lw * logoImage.naturalHeight / logoImage.naturalWidth;
    ctx.drawImage(logoImage, (W - lw) / 2, 250, lw, lh);
  }

  ctx.font = font(500, 44);
  ctx.fillStyle = '#6B5F5F';
  ctx.fillText('わたしの月星座は', W / 2, 520);

  const size = 260, sw = 5;
  const c = size / 2, r = c - sw;
  ctx.save();
  ctx.translate((W - size) / 2, 580);
  ctx.fillStyle = 'rgba(31, 26, 26, 0.14)';
  ctx.fill(new Path2D(moonPhasePath(phase, c, r)));
  ctx.beginPath();
  ctx.arc(c, c, r, 0, Math.PI * 2);
  ctx.strokeStyle = INK;
  ctx.lineWidth = sw;
  ctx.stroke();
  ctx.restore();

  // 星座記号
  ctx.save();
  const gs = 96;
  ctx.translate((W - gs) / 2, 870);
  ctx.scale(gs / 100, gs / 100);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  (ZODIAC_GLYPHS[sign.name] || []).forEach(d => ctx.stroke(new Path2D(d)));
  ctx.restore();

  ctx.fillStyle = INK;
  ctx.font = font(700, 180);
  ctx.fillText(sign.name, W / 2, 1150);

  ctx.fillRect(W / 2 - 50, 1210, 100, 3);

  ctx.font = font(700, 36);
  ctx.fillStyle = '#6B5F5F';
  ctx.fillText('心が疲れたときは', W / 2, 1310);

  ctx.font = font(500, 46);
  ctx.fillStyle = INK;
  const lines = (sign.recoveryLines || []).flatMap(l => wrapLines(ctx, l, 900));
  lines.forEach((l, i) => ctx.fillText(l, W / 2, 1390 + i * 76));

  ctx.font = font(500, 40);
  ctx.fillStyle = '#6B5F5F';
  ctx.fillText('あなたの月星座は moonya.tokyo で', W / 2, 1700);

  return new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
}

let shareBlob = null;

document.getElementById('makeImage').addEventListener('click', async function() {
  if (!currentSign) return;
  this.disabled = true;
  shareBlob = await buildShareImage(currentSign, currentPhase);
  this.disabled = false;
  if (!shareBlob) return;
  const img = document.getElementById('shareImage');
  img.src = URL.createObjectURL(shareBlob);
  document.getElementById('imageWrap').hidden = false;

  const file = new File([shareBlob], 'moonya.png', { type: 'image/png' });
  const btn = document.getElementById('shareImageBtn');
  btn.hidden = !(navigator.canShare && navigator.canShare({ files: [file] }));
  if (typeof gtag === 'function') gtag('event', 'make_share_image', { sign: currentSign.name });
});

document.getElementById('shareImageBtn').addEventListener('click', async function() {
  if (!shareBlob) return;
  const file = new File([shareBlob], 'moonya.png', { type: 'image/png' });
  try {
    await navigator.share({ files: [file], text: `私の月星座は「${currentSign.name}」でした #moonya #月星座` });
  } catch (e) {
    // キャンセルされたときは何もしない
  }
});



// ===== 12星座の一覧：タップでポップアップ =====
function renderZodiacList() {
  const list = document.getElementById('zodiacList');
  list.innerHTML = zodiacSigns.map((z, i) =>
    `<li><button type="button" class="zodiac-btn" data-index="${i}" aria-haspopup="dialog">${glyphSvg(z.name, 40)}<span>${z.name}</span></button></li>`
  ).join('');
  list.addEventListener('click', function(e) {
    const btn = e.target.closest('.zodiac-btn');
    if (btn) showZodiacDetail(zodiacSigns[Number(btn.dataset.index)]);
  });

  const dialog = document.getElementById('zodiacDialog');
  // 外側（暗いところ）をタップしたら閉じる
  dialog.addEventListener('click', function(e) {
    if (e.target === dialog) dialog.close();
  });
}

const MOON_PAGE_SLUGS = { '牡羊座': 'aries', '牡牛座': 'taurus', '双子座': 'gemini', '蟹座': 'cancer', '獅子座': 'leo', '乙女座': 'virgo', '天秤座': 'libra', '蠍座': 'scorpio', '射手座': 'sagittarius', '山羊座': 'capricorn', '水瓶座': 'aquarius', '魚座': 'pisces' };

function showZodiacDetail(z) {
  const dialog = document.getElementById('zodiacDialog');
  const panel = document.getElementById('zodiacDetail');
  panel.innerHTML = `
    <button type="button" class="detail-x" aria-label="とじる">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
    <div class="detail-head">
      <span class="detail-glyph">${glyphSvg(z.name, 36)}</span>
      <p class="detail-label">月星座</p>
      <p class="detail-sign" id="detailSign">${z.name}</p>
      <p class="detail-catch">${z.catch}</p>
    </div>
    <p class="detail-desc">${z.description}</p>
    <dl class="detail-list">
      <div><dt>安心できるもの</dt><dd>${z.comfort}</dd></div>
      <div><dt>回復法</dt><dd>${z.recovery}</dd></div>
      <div><dt>本音のサイン</dt><dd>${z.honne}</dd></div>
      <div><dt>疲れのサイン</dt><dd>${z.stress}</dd></div>
    </dl>
    <a class="zodiac-more" href="/moon/${MOON_PAGE_SLUGS[z.name]}/">月星座｜${z.name}のページを読む</a>
    <button type="button" class="outline-btn detail-close">とじる</button>`;
  panel.querySelectorAll('.detail-x, .detail-close').forEach(b => b.addEventListener('click', () => dialog.close()));
  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
  panel.scrollTop = 0;
}

// ===== 今夜の月（夜9時・東京の月の位置） =====
const TONIGHT_MESSAGES = {
  '牡羊座': '思い立ったら、すぐ動いていい夜。',
  '牡牛座': 'おいしいものと、やわらかい毛布で満たされる夜。',
  '双子座': '気になる人に、ひとこと送ってみる夜。',
  '蟹座': '家でゆっくり、安心できる人と過ごす夜。',
  '獅子座': '好きなものを、好きと言っていい夜。',
  '乙女座': '机の上をひとつ片づけると、心も整う夜。',
  '天秤座': 'きれいなものを見て、気持ちを整える夜。',
  '蠍座': 'ひとりで深く、気持ちを感じきる夜。',
  '射手座': '行ってみたい場所を、思い浮かべる夜。',
  '山羊座': '予定をひとつ減らして、早めに休む夜。',
  '水瓶座': '誰にも合わせない時間を、すこしだけ。',
  '魚座': '音楽と湯船で、心をゆるめる夜。'
};

function phaseName(angle) {
  // 新月・上弦・満月・下弦は、ちょうどの日の前後1日ほど（±12°）だけその名前にする
  const a = ((angle % 360) + 360) % 360;
  if (a < 12 || a >= 348) return '新月';
  if (a < 45) return '三日月';
  if (a < 78) return '満ちていく月';
  if (a < 102) return '上弦の月';
  if (a < 168) return '満ちていく月';
  if (a < 192) return '満月';
  if (a < 258) return '欠けていく月';
  if (a < 282) return '下弦の月';
  if (a < 315) return '欠けていく月';
  return '有明月';
}

function renderTonight() {
  if (typeof Astronomy === 'undefined') return;
  try {
    // 今日の21時（日本時間）
    const now = new Date();
    const jst = new Date(now.getTime() + 9 * 3600e3);
    const t = new Date(Date.UTC(jst.getUTCFullYear(), jst.getUTCMonth(), jst.getUTCDate(), 12, 0));
    const lon = Astronomy.EclipticGeoMoon(Astronomy.MakeTime(t)).lon;
    const sign = zodiacSigns[Math.floor(((lon % 360) + 360) % 360 / 30)];
    const angle = Astronomy.MoonPhase(t);
    document.getElementById('heroMoon').innerHTML = moonPhaseSvg(angle / 360, 240, 1.6);
    document.getElementById('tonightSign').textContent = sign.name;
    document.getElementById('tonightPhase').textContent = phaseName(angle);
    document.getElementById('tonightMsg').textContent = TONIGHT_MESSAGES[sign.name] || '';
    document.getElementById('tonight').hidden = false;
  } catch (e) {
    // 計算できないときは、表紙の月をそのまま見せる
  }
}

document.getElementById('copyAikotoba').addEventListener('click', async function() {
  const text = document.getElementById('aikotoba').textContent;
  const note = document.getElementById('copyNote');
  try {
    await navigator.clipboard.writeText(text);
    note.textContent = 'コピーしました';
  } catch (e) {
    note.textContent = '長押しでコピーしてください';
  }
});

document.getElementById('lineButton').addEventListener('click', function() {
  if (typeof gtag === 'function') gtag('event', 'line_click', { aikotoba: document.getElementById('aikotoba').textContent });
});

// 初期化
initializeSelects();
renderTonight();
renderHeroPhases();
renderZodiacList();
