import OpenAI from "openai";

const TOPIC_KNOWLEDGE = [
  {
    id: "idea",
    keywords: ["idea", "gagasan", "cadangan", "27 mei", "1961", "tunku abdul rahman", "hotel adelphi"],
    answer: "Idea pembentukan Malaysia dikemukakan oleh Tunku Abdul Rahman Putra Al-Haj pada 27 Mei 1961 dalam satu ucapan di Hotel Adelphi, Singapura. Cadangan itu melibatkan Persekutuan Tanah Melayu, Singapura, Sarawak, Borneo Utara yang kini dikenali sebagai Sabah, dan Brunei. Matlamatnya adalah untuk membentuk sebuah persekutuan yang lebih kukuh dari segi politik, keselamatan dan ekonomi."
  },
  {
    id: "sebab",
    keywords: ["sebab", "mengapa", "kenapa", "tujuan", "kepentingan", "dibentuk"],
    answer: "Malaysia dibentuk untuk mempercepat kemerdekaan Sabah, Sarawak dan Singapura, mengukuhkan keselamatan, membendung ancaman komunis, mewujudkan kerjasama ekonomi, menyeimbangkan komposisi penduduk dan memperkukuh kerjasama politik antara wilayah. Secara ringkas, pembentukan Malaysia bertujuan mewujudkan sebuah negara yang lebih aman, stabil dan maju."
  },
  {
    id: "jppm",
    keywords: ["jppm", "jawatankuasa perundingan perpaduan malaysia", "perundingan perpaduan", "mscc"],
    answer: "Jawatankuasa Perundingan Perpaduan Malaysia ditubuhkan untuk menerangkan gagasan Malaysia kepada pemimpin dan penduduk wilayah yang terlibat. Jawatankuasa ini mengadakan perbincangan, menyampaikan maklumat dan membantu membina persefahaman sebelum keputusan lanjut dibuat."
  },
  {
    id: "cobbold",
    keywords: ["cobbold", "suruhanjaya cobbold", "lord cobbold", "tinjau pandangan", "sabah sarawak"],
    answer: "Suruhanjaya Cobbold ditubuhkan pada tahun 1962 untuk meninjau pandangan penduduk Sabah dan Sarawak terhadap gagasan Malaysia. Suruhanjaya ini menerima memorandum, menemui penduduk dan menyediakan laporan kepada kerajaan British serta Persekutuan Tanah Melayu. Laporannya menunjukkan bahawa sebahagian besar penduduk menyokong pembentukan Malaysia, sama ada secara terus atau dengan syarat tertentu."
  },
  {
    id: "referendum",
    keywords: ["referendum", "singapura", "undi", "pungutan suara"],
    answer: "Referendum Singapura diadakan pada tahun 1962 untuk mendapatkan pandangan rakyat Singapura tentang bentuk penggabungan dengan Malaysia. Keputusan referendum menunjukkan majoriti pengundi menyokong penyertaan Singapura dalam Malaysia berdasarkan pilihan yang ditawarkan."
  },
  {
    id: "jak",
    keywords: ["jak", "jawatankuasa antara kerajaan", "inter-governmental committee", "hak sabah", "hak sarawak", "perlindungan"],
    answer: "Jawatankuasa Antara Kerajaan membincangkan perlindungan hak dan kepentingan Sabah serta Sarawak sebelum menyertai Malaysia. Perkara yang diberi perhatian termasuk agama, bahasa, imigresen, pendidikan, perkhidmatan awam dan kuasa pentadbiran tertentu. Cadangan jawatankuasa ini menjadi asas penting dalam pembentukan Malaysia."
  },
  {
    id: "perjanjian",
    keywords: ["perjanjian malaysia", "malaysia agreement", "ma63", "9 julai 1963", "ditandatangani"],
    answer: "Perjanjian Malaysia 1963 ditandatangani pada 9 Julai 1963 di London. Perjanjian ini menjadi asas undang-undang bagi pembentukan Malaysia dan melibatkan United Kingdom, Persekutuan Tanah Melayu, Sabah, Sarawak dan Singapura."
  },
  {
    id: "tarikh",
    keywords: ["16 september", "tarikh", "bila", "diisytiharkan", "ditubuhkan", "hari malaysia"],
    answer: "Malaysia diisytiharkan pada 16 September 1963. Pada ketika itu, Malaysia terdiri daripada Persekutuan Tanah Melayu, Sabah, Sarawak dan Singapura. Tarikh ini diperingati sebagai Hari Malaysia. Singapura kemudiannya keluar daripada Malaysia pada 9 Ogos 1965."
  },
  {
    id: "langkah",
    keywords: ["langkah", "proses", "kronologi", "urutan", "susun", "peringkat"],
    answer: "Urutan utama pembentukan Malaysia ialah: (1) 27 Mei 1961 – Tunku Abdul Rahman mengemukakan gagasan Malaysia; (2) Jawatankuasa Perundingan Perpaduan Malaysia ditubuhkan; (3) Suruhanjaya Cobbold meninjau pandangan penduduk Sabah dan Sarawak; (4) referendum diadakan di Singapura; (5) Jawatankuasa Antara Kerajaan membincangkan perlindungan hak Sabah dan Sarawak; (6) Perjanjian Malaysia ditandatangani pada 9 Julai 1963; dan (7) Malaysia diisytiharkan pada 16 September 1963."
  },
  {
    id: "tokoh",
    keywords: ["tokoh", "pemimpin", "siapa", "peranan", "sumbangan", "tunku", "razak", "donald stephens", "datu mustapha", "temenggung jugah", "lee kuan yew", "ghazali shafie"],
    answer: "Tokoh penting termasuk Tunku Abdul Rahman Putra Al-Haj yang mengemukakan gagasan Malaysia; Tun Abdul Razak Hussein dan Tun Muhammad Ghazali Shafie yang terlibat dalam rundingan; Donald Stephens dan Datu Mustapha Datu Harun dari Sabah; Temenggung Jugah anak Barieng dari Sarawak; serta Lee Kuan Yew dari Singapura. Mereka membantu menjelaskan gagasan, berunding dan mendapatkan persetujuan wilayah masing-masing."
  },
  {
    id: "wilayah",
    keywords: ["negeri", "wilayah", "anggota", "terdiri", "tanah melayu", "sabah", "sarawak", "singapura", "brunei"],
    answer: "Pada 16 September 1963, Malaysia terdiri daripada Persekutuan Tanah Melayu, Sabah, Sarawak dan Singapura. Brunei tidak menyertai Malaysia. Singapura pula keluar daripada Malaysia pada 9 Ogos 1965."
  },
  {
    id: "cabaran",
    keywords: ["cabaran", "tentangan", "konfrontasi", "indonesia", "filipina", "brunei", "ancaman", "masalah"],
    answer: "Pembentukan Malaysia menghadapi beberapa cabaran, antaranya Konfrontasi Indonesia, tuntutan Filipina terhadap Sabah, tentangan Parti Rakyat Brunei, keraguan sesetengah penduduk serta keperluan melindungi hak Sabah dan Sarawak. Cabaran ini ditangani melalui rundingan diplomatik, penerangan kepada rakyat, tinjauan pendapat dan jaminan perlembagaan."
  },
  {
    id: "indonesia",
    keywords: ["konfrontasi indonesia", "ganyang malaysia", "sukarno", "indonesia menentang"],
    answer: "Indonesia menentang pembentukan Malaysia dan melancarkan Konfrontasi. Penentangan ini berlaku kerana kepimpinan Indonesia menganggap pembentukan Malaysia sebagai satu bentuk pengaruh penjajah British. Malaysia menangani cabaran tersebut melalui pertahanan, diplomasi dan rundingan sehingga hubungan dipulihkan."
  },
  {
    id: "filipina",
    keywords: ["filipina", "tuntutan sabah", "philippines"],
    answer: "Filipina menuntut Sabah berdasarkan dakwaan hubungan sejarah dengan Kesultanan Sulu. Tuntutan ini menjadi salah satu cabaran dalam proses pembentukan Malaysia dan ditangani melalui saluran diplomatik serta pendirian bahawa masa depan Sabah perlu mengambil kira kehendak penduduknya."
  },
  {
    id: "brunei",
    keywords: ["brunei", "azahari", "parti rakyat brunei", "pemberontakan brunei", "tidak menyertai"],
    answer: "Brunei pada awalnya terlibat dalam perbincangan tentang gagasan Malaysia tetapi akhirnya tidak menyertai Malaysia. Antara faktor yang sering dikaitkan ialah isu hasil minyak, kedudukan Sultan Brunei dan tentangan Parti Rakyat Brunei."
  },
  {
    id: "kesan",
    keywords: ["kesan", "hasil", "kepentingan pembentukan", "selepas pembentukan", "manfaat"],
    answer: "Pembentukan Malaysia memperluas kerjasama politik dan ekonomi, membantu Sabah dan Sarawak mencapai kemerdekaan melalui Malaysia, memperkukuh keselamatan serantau dan mewujudkan sebuah persekutuan yang lebih besar. Pada masa yang sama, kerajaan perlu terus memelihara perpaduan serta menghormati kepelbagaian wilayah dan masyarakat."
  },
  {
    id: "nilai",
    keywords: ["nilai", "iktibar", "pengajaran", "patriotisme", "teladan"],
    answer: "Antara nilai dan iktibar daripada pembentukan Malaysia ialah kerjasama, toleransi, kebijaksanaan dalam rundingan, keberanian menghadapi cabaran, patriotisme, menghormati pandangan rakyat dan memelihara perpaduan dalam kepelbagaian."
  },
  {
    id: "perbezaan",
    keywords: ["beza", "perbezaan", "31 ogos", "16 september", "hari merdeka", "hari malaysia"],
    answer: "31 Ogos 1957 ialah tarikh kemerdekaan Persekutuan Tanah Melayu, manakala 16 September 1963 ialah tarikh pembentukan Malaysia yang melibatkan Persekutuan Tanah Melayu, Sabah, Sarawak dan Singapura. Oleh itu, Hari Kebangsaan dan Hari Malaysia memperingati dua peristiwa yang berbeza."
  }
];

const KNOWLEDGE_TEXT = TOPIC_KNOWLEDGE.map((item) => item.answer).join("\n");

const INSTRUCTIONS = `Anda ialah H-Verso, tutor AI rasmi HistoryVerse untuk murid Tahun 6 di Malaysia.
Skop anda ialah Sejarah KSSR Tahun 6, Tajuk 1: Pembentukan Malaysia. Jawab apa-apa soalan yang masih berkaitan dengan tajuk ini, termasuk idea, sebab, kronologi, tokoh, wilayah, jawatankuasa, Suruhanjaya Cobbold, referendum, Perjanjian Malaysia 1963, cabaran, kesan, nilai, perbandingan tarikh, kuiz, latihan dan soalan KBAT.
Jawab dalam Bahasa Melayu yang mudah, tepat dan mesra murid. Jangan mereka-reka fakta. Jika maklumat khusus tidak terdapat dalam pengetahuan yang diberi atau anda tidak pasti, nyatakan bahawa maklumat itu perlu disemak melalui buku teks atau sumber rasmi.
Untuk permintaan kuiz, ikut bilangan soalan yang diminta. Jika murid menjawab satu pilihan seperti A, B, C atau D, semak jawapan berdasarkan soalan kuiz terakhir dalam sejarah perbualan dan jelaskan sebabnya.
Hadkan jawapan biasa kepada sekitar 60 hingga 200 patah perkataan. Gunakan senarai atau jadual ringkas apabila sesuai. Jangan meminta atau menyimpan maklumat peribadi murid.

Pengetahuan rujukan:
${KNOWLEDGE_TEXT}`;

function normalize(text = "") {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

function buildQuiz(count = 5) {
  const questions = [
    "1. Siapakah yang mengemukakan gagasan Malaysia pada 27 Mei 1961?\nA. Tun Abdul Razak\nB. Tunku Abdul Rahman\nC. Lee Kuan Yew\nD. Lord Cobbold",
    "2. Apakah tujuan utama Suruhanjaya Cobbold?\nA. Menggubal lagu kebangsaan\nB. Meninjau pandangan penduduk Sabah dan Sarawak\nC. Menentukan sempadan negeri\nD. Mengurus pilihan raya umum",
    "3. Bilakah Perjanjian Malaysia 1963 ditandatangani?\nA. 31 Ogos 1957\nB. 27 Mei 1961\nC. 9 Julai 1963\nD. 16 September 1963",
    "4. Bilakah Malaysia diisytiharkan?\nA. 31 Ogos 1957\nB. 16 September 1963\nC. 9 Ogos 1965\nD. 27 Mei 1961",
    "5. Yang manakah merupakan cabaran pembentukan Malaysia?\nA. Konfrontasi Indonesia\nB. Pembukaan Melaka\nC. Penubuhan ASEAN\nD. Darurat 1948",
    "6. Apakah peranan Jawatankuasa Antara Kerajaan?\nA. Membina sekolah\nB. Membincangkan perlindungan hak Sabah dan Sarawak\nC. Mengadakan referendum di Brunei\nD. Mengurus kemerdekaan Tanah Melayu",
    "7. Wilayah manakah tidak menyertai Malaysia pada 16 September 1963?\nA. Sabah\nB. Sarawak\nC. Brunei\nD. Singapura",
    "8. Apakah nilai utama yang dapat dipelajari daripada proses pembentukan Malaysia?\nA. Persaingan\nB. Kerjasama dan toleransi\nC. Mementingkan diri\nD. Mengelakkan rundingan"
  ];
  const safeCount = Math.max(1, Math.min(Number(count) || 5, questions.length));
  return `Berikut ialah ${safeCount} soalan kuiz:\n\n${questions.slice(0, safeCount).join("\n\n")}\n\nJawab dalam format seperti: 1B, 2B, 3C, 4B, 5A.`;
}

function gradeQuizAnswer(message = "", history = []) {
  const q = normalize(message);
  const joined = history.map((x) => x?.content || "").join(" ").toLowerCase();
  if (/^(c|jawapan c)$/.test(q) && joined.includes("pada tarikh bilakah malaysia")) {
    return "Betul! Jawapannya ialah C, 16 September 1963. Tarikh tersebut ialah hari Malaysia diisytiharkan secara rasmi.";
  }
  const matches = [...q.matchAll(/([1-8])\s*([abcd])/g)];
  if (matches.length) {
    const key = {1:"b",2:"b",3:"c",4:"b",5:"a",6:"b",7:"c",8:"b"};
    let correct = 0;
    const feedback = matches.map((m) => {
      const no = m[1], ans = m[2];
      const ok = key[no] === ans;
      if (ok) correct++;
      return `${no}${ans.toUpperCase()}: ${ok ? "Betul" : `Salah, jawapan yang betul ialah ${key[no].toUpperCase()}`}`;
    });
    return `Semakan jawapan:\n${feedback.join("\n")}\n\nSkor: ${correct}/${matches.length}.`;
  }
  return null;
}

function localAnswer(message = "", history = []) {
  const q = normalize(message);
  const graded = gradeQuizAnswer(message, history);
  if (graded) return graded;

  const quizMatch = q.match(/(?:bina|buat|hasilkan|beri)?\s*(?:kuiz|soalan)(?:\s*sebanyak)?\s*(\d+)?/);
  if (quizMatch || q.includes("latihan objektif")) return buildQuiz(quizMatch?.[1] || 5);

  if (q.includes("kbat")) {
    return "Contoh soalan KBAT: Pada pendapat anda, mengapakah rundingan dan tinjauan pandangan rakyat penting sebelum Malaysia dibentuk?\n\nContoh jawapan: Rundingan penting supaya hak dan kepentingan setiap wilayah dapat dibincangkan. Tinjauan pandangan rakyat pula membantu memastikan keputusan yang dibuat mengambil kira kehendak penduduk. Proses ini mengurangkan konflik dan membina persetujuan bersama.";
  }

  let best = null;
  let bestScore = 0;
  for (const item of TOPIC_KNOWLEDGE) {
    let score = 0;
    for (const keyword of item.keywords) {
      const k = normalize(keyword);
      if (q.includes(k)) score += k.split(" ").length + 1;
    }
    if (score > bestScore) { best = item; bestScore = score; }
  }
  if (best && bestScore > 0) return best.answer;

  return "Soalan itu masih boleh dijawab jika berkaitan dengan Tajuk 1: Pembentukan Malaysia. Cuba nyatakan kata kunci yang lebih khusus, contohnya idea pembentukan, sebab, kronologi, tokoh, Suruhanjaya Cobbold, referendum Singapura, Jawatankuasa Antara Kerajaan, Perjanjian Malaysia 1963, cabaran, kesan atau nilai. Dalam mod AI penuh, H-Verso juga boleh menghuraikan soalan terbuka dan KBAT dengan lebih fleksibel.";
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Kaedah tidak dibenarkan." });

  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  const history = Array.isArray(req.body?.history) ? req.body.history.slice(-12) : [];
  if (!message || message.length > 1000) return res.status(400).json({ error: "Soalan tidak sah atau terlalu panjang." });

  if (!process.env.OPENAI_API_KEY) {
    return res.status(200).json({ reply: localAnswer(message, history), mode: "fallback", reason: "missing_api_key" });
  }

  const safeHistory = history
    .filter((x) => x && ["user", "assistant"].includes(x.role) && typeof x.content === "string")
    .map((x) => ({ role: x.role, content: x.content.slice(0, 1800) }));

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5-mini",
      instructions: INSTRUCTIONS,
      input: [...safeHistory, { role: "user", content: message }],
      max_output_tokens: 700,
      store: false
    });

    const reply = response.output_text?.trim();
    if (!reply) throw new Error("EMPTY_RESPONSE");
    return res.status(200).json({ reply, mode: "ai" });
  } catch (error) {
    console.error("H-Verso API error", { name: error?.name, status: error?.status, code: error?.code, type: error?.type, message: error?.message });
    return res.status(200).json({ reply: localAnswer(message, history), mode: "fallback", reason: error?.code || error?.type || "api_unavailable" });
  }
}
