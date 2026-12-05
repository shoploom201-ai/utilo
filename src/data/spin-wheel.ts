// 돌림판 화면 문구와 나라별 기본 목록 (8개 언어). 화면: src/widgets/SpinWheel.astro
import type { Locale } from '../i18n';

export type SpinWheelUi = {
  items: string;
  itemsHint: string;
  count: string; // {n}
  needTwo: string;
  spin: string;
  spinning: string;
  result: string;
  removeWinner: string;
  sound: string;
  shuffle: string;
  restore: string;
  share: string;
  copied: string;
  fullscreen: string;
  history: string;
  presets: { label: string; items: string[] }[];
};

const nums = Array.from({ length: 10 }, (_, i) => String(i + 1));

export const SPIN_WHEEL: Record<Locale, SpinWheelUi> = {
  ko: {
    items: '항목',
    itemsHint: '한 줄에 하나씩 적어 주세요. “피자 *3”처럼 쓰면 3배 잘 나와요.',
    count: '{n}개 항목',
    needTwo: '항목을 2개 이상 넣어 주세요.',
    spin: '돌리기',
    spinning: '돌아가는 중…',
    result: '결과',
    removeWinner: '뽑힌 항목은 빼고 돌리기',
    sound: '소리',
    shuffle: '순서 섞기',
    restore: '뺀 항목 되돌리기',
    share: '링크로 공유',
    copied: '링크를 복사했어요',
    fullscreen: '크게 보기',
    history: '최근 결과',
    presets: [
      { label: '🍚 점심 메뉴', items: ['김치찌개', '된장찌개', '짜장면', '짬뽕', '돈까스', '비빔밥', '떡볶이', '치킨', '햄버거', '초밥'] },
      { label: '🎲 벌칙', items: ['노래 한 곡', '커피 쏘기', '설거지', '애교 3종 세트', '엉덩이로 이름 쓰기', '통과!'] },
      { label: '⭕ 예 / 아니오', items: ['예', '아니오'] },
      { label: '🔢 숫자 1~10', items: nums },
    ],
  },
  en: {
    items: 'Entries',
    itemsHint: 'One entry per line. Write “Pizza *3” to make it three times as likely.',
    count: '{n} entries',
    needTwo: 'Add at least two entries.',
    spin: 'Spin',
    spinning: 'Spinning…',
    result: 'Result',
    removeWinner: 'Remove the winner after each spin',
    sound: 'Sound',
    shuffle: 'Shuffle',
    restore: 'Bring back removed entries',
    share: 'Share link',
    copied: 'Link copied',
    fullscreen: 'Full screen',
    history: 'Recent results',
    presets: [
      { label: '🍕 What to eat', items: ['Pizza', 'Burger', 'Sushi', 'Tacos', 'Pasta', 'Salad', 'Ramen', 'Curry', 'Sandwich', 'Fried chicken'] },
      { label: '🧹 Chores', items: ['Dishes', 'Laundry', 'Vacuum', 'Take out the trash', 'Cook dinner', 'Groceries'] },
      { label: '⭕ Yes / No', items: ['Yes', 'No'] },
      { label: '🔢 Numbers 1–10', items: nums },
    ],
  },
  ja: {
    items: '項目',
    itemsHint: '1行に1つずつ書いてください。「ピザ *3」と書くと3倍当たりやすくなります。',
    count: '{n}項目',
    needTwo: '項目を2つ以上入れてください。',
    spin: '回す',
    spinning: '回転中…',
    result: '結果',
    removeWinner: '当たった項目を外して回す',
    sound: '音',
    shuffle: '並びをシャッフル',
    restore: '外した項目を戻す',
    share: 'リンクで共有',
    copied: 'リンクをコピーしました',
    fullscreen: '大きく表示',
    history: '最近の結果',
    presets: [
      { label: '🍜 ランチ', items: ['ラーメン', 'カレー', '牛丼', '寿司', 'うどん', 'そば', '定食', 'パスタ', 'ハンバーガー', '焼肉'] },
      { label: '🎲 罰ゲーム', items: ['一曲歌う', 'ジュースをおごる', '腕立て10回', 'モノマネ', '一発ギャグ', 'セーフ！'] },
      { label: '⭕ はい / いいえ', items: ['はい', 'いいえ'] },
      { label: '🔢 1〜10', items: nums },
    ],
  },
  es: {
    items: 'Opciones',
    itemsHint: 'Una opción por línea. Escribe “Pizza *3” para que salga tres veces más.',
    count: '{n} opciones',
    needTwo: 'Añade al menos dos opciones.',
    spin: 'Girar',
    spinning: 'Girando…',
    result: 'Resultado',
    removeWinner: 'Quitar la opción ganadora en cada giro',
    sound: 'Sonido',
    shuffle: 'Mezclar',
    restore: 'Recuperar las opciones quitadas',
    share: 'Compartir enlace',
    copied: 'Enlace copiado',
    fullscreen: 'Pantalla completa',
    history: 'Últimos resultados',
    presets: [
      { label: '🌮 ¿Qué comemos?', items: ['Pizza', 'Tacos', 'Paella', 'Hamburguesa', 'Sushi', 'Ensalada', 'Empanadas', 'Pasta', 'Pollo asado', 'Arepas'] },
      { label: '🧹 Tareas de casa', items: ['Lavar los platos', 'Sacar la basura', 'Barrer', 'Cocinar', 'Hacer la compra', 'Poner la lavadora'] },
      { label: '⭕ Sí / No', items: ['Sí', 'No'] },
      { label: '🔢 Números 1–10', items: nums },
    ],
  },
  de: {
    items: 'Einträge',
    itemsHint: 'Ein Eintrag pro Zeile. Mit „Pizza *3“ kommt der Eintrag dreimal so oft.',
    count: '{n} Einträge',
    needTwo: 'Bitte mindestens zwei Einträge eingeben.',
    spin: 'Drehen',
    spinning: 'Dreht sich…',
    result: 'Ergebnis',
    removeWinner: 'Gewinner nach jedem Drehen entfernen',
    sound: 'Ton',
    shuffle: 'Mischen',
    restore: 'Entfernte Einträge zurückholen',
    share: 'Link teilen',
    copied: 'Link kopiert',
    fullscreen: 'Vollbild',
    history: 'Letzte Ergebnisse',
    presets: [
      { label: '🍕 Was essen wir?', items: ['Pizza', 'Döner', 'Schnitzel', 'Currywurst', 'Sushi', 'Pasta', 'Salat', 'Burger', 'Käsespätzle', 'Asiatisch'] },
      { label: '🧹 Haushalt', items: ['Abwasch', 'Müll rausbringen', 'Staubsaugen', 'Kochen', 'Einkaufen', 'Wäsche'] },
      { label: '⭕ Ja / Nein', items: ['Ja', 'Nein'] },
      { label: '🔢 Zahlen 1–10', items: nums },
    ],
  },
  fr: {
    items: 'Choix',
    itemsHint: 'Un choix par ligne. Écrivez « Pizza *3 » pour qu’il sorte trois fois plus souvent.',
    count: '{n} choix',
    needTwo: 'Ajoutez au moins deux choix.',
    spin: 'Tourner',
    spinning: 'Ça tourne…',
    result: 'Résultat',
    removeWinner: 'Retirer le gagnant après chaque tour',
    sound: 'Son',
    shuffle: 'Mélanger',
    restore: 'Remettre les choix retirés',
    share: 'Partager le lien',
    copied: 'Lien copié',
    fullscreen: 'Plein écran',
    history: 'Derniers résultats',
    presets: [
      { label: '🥐 On mange quoi ?', items: ['Pizza', 'Crêpes', 'Burger', 'Sushi', 'Raclette', 'Salade', 'Pâtes', 'Kebab', 'Couscous', 'Quiche'] },
      { label: '🧹 Corvées', items: ['Vaisselle', 'Poubelles', 'Aspirateur', 'Cuisine', 'Courses', 'Lessive'] },
      { label: '⭕ Oui / Non', items: ['Oui', 'Non'] },
      { label: '🔢 Nombres 1–10', items: nums },
    ],
  },
  'zh-hant': {
    items: '選項',
    itemsHint: '一行寫一個選項。寫成「披薩 *3」，抽中機率就變成 3 倍。',
    count: '{n} 個選項',
    needTwo: '請至少輸入兩個選項。',
    spin: '轉動',
    spinning: '轉動中…',
    result: '結果',
    removeWinner: '抽中的選項移除後再轉',
    sound: '音效',
    shuffle: '打亂順序',
    restore: '放回移除的選項',
    share: '分享連結',
    copied: '已複製連結',
    fullscreen: '全螢幕',
    history: '最近結果',
    presets: [
      { label: '🍱 午餐吃什麼', items: ['滷肉飯', '牛肉麵', '便當', '水餃', '拉麵', '火鍋', '麥當勞', '壽司', '炒飯', '義大利麵'] },
      { label: '🎲 懲罰', items: ['唱一首歌', '請大家喝飲料', '做 10 個伏地挺身', '學動物叫', '講一個冷笑話', '安全過關！'] },
      { label: '⭕ 是 / 否', items: ['是', '否'] },
      { label: '🔢 數字 1–10', items: nums },
    ],
  },
  hi: {
    items: 'विकल्प',
    itemsHint: 'हर लाइन में एक विकल्प लिखें। “पिज़्ज़ा *3” लिखने से वह तीन गुना ज़्यादा आएगा।',
    count: '{n} विकल्प',
    needTwo: 'कम से कम दो विकल्प लिखें।',
    spin: 'घुमाएँ',
    spinning: 'घूम रहा है…',
    result: 'नतीजा',
    removeWinner: 'हर बार चुना गया विकल्प हटा दें',
    sound: 'आवाज़',
    shuffle: 'क्रम बदलें',
    restore: 'हटाए गए विकल्प वापस लाएँ',
    share: 'लिंक शेयर करें',
    copied: 'लिंक कॉपी हो गया',
    fullscreen: 'फ़ुल स्क्रीन',
    history: 'हाल के नतीजे',
    presets: [
      { label: '🍛 आज क्या खाएँ', items: ['पराठा', 'बिरयानी', 'छोले भटूरे', 'डोसा', 'पिज़्ज़ा', 'पाव भाजी', 'राजमा चावल', 'मैगी', 'समोसा', 'थाली'] },
      { label: '🧹 घर के काम', items: ['बर्तन धोना', 'कचरा फेंकना', 'झाड़ू लगाना', 'खाना बनाना', 'सब्ज़ी लाना', 'कपड़े धोना'] },
      { label: '⭕ हाँ / नहीं', items: ['हाँ', 'नहीं'] },
      { label: '🔢 नंबर 1–10', items: nums },
    ],
  },
};
