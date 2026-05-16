// All bilingual content lives here. EN + 中文 side-by-side so translation drift is impossible.

export type Lang = "en" | "zh";

export type SenseKey = "vision" | "hearing" | "touch" | "taste" | "smell" | "body" | "cortex";

export interface Sense {
  key: SenseKey;
  index: number; // 1..7
  hex: string;
  name: Record<Lang, string>;
  organ: Record<Lang, string>;
  carrier: Record<Lang, string>; // photon / pressure wave / pressure / molecule / molecule / posture / neural state
  bandwidth: number; // bits per second, rough order of magnitude
  bandwidthLabel: Record<Lang, string>;
  persistence: Record<Lang, string>; // can it be recorded?
  reach: Record<Lang, string>; // how far it propagates
  blurb: Record<Lang, string>;
  longform: Record<Lang, string[]>; // multi-paragraph deep dive
}

export const SENSES: Sense[] = [
  {
    key: "vision",
    index: 1,
    hex: "#a78bfa",
    name: { en: "Vision", zh: "视觉" },
    organ: { en: "Eye · retina", zh: "眼 · 视网膜" },
    carrier: { en: "Photons", zh: "光子" },
    bandwidth: 1e7,
    bandwidthLabel: { en: "≈ 10 Mbit/s", zh: "约 10 Mbit/s" },
    persistence: {
      en: "Trivially recordable. The earliest cave paintings froze photons into pigment 40,000 years ago.",
      zh: "极易记录。最早的洞穴壁画在四万年前就把光子固定在了颜料里。",
    },
    reach: {
      en: "Line of sight, kilometers. Mirrors, lenses and screens push it further.",
      zh: "可视范围内，公里量级。镜面、镜头与屏幕能延伸更远。",
    },
    blurb: {
      en: "The widest channel. Photons travel at light speed, do not diffuse, and can be reflected, focused, archived. Almost every long-lived language we know has a visual instantiation.",
      zh: "最宽的通道。光子以光速传播、不扩散、可反射、可聚焦、可归档。我们所知几乎所有长寿的语言都有视觉化身。",
    },
    longform: {
      en: [
        "Vision is the bandwidth king. The optic nerve pushes roughly one megabyte per second into the cortex; the rest of the senses combined are an order of magnitude less.",
        "Crucially, photons are particles of pure information. They don't drift, they don't decay over the timescales of human action, and they can be turned into pigment, ink, etched glass or arrayed pixels. A sentence written today can still be read in a thousand years.",
        "This is why every civilisation eventually invents writing, why most signaling systems converge on visual form (flags, icons, road signs, fonts), and why the screen has become the dominant interface between humans and machines.",
      ],
      zh: [
        "视觉是带宽之王。视神经向大脑传送的数据量约为每秒一兆字节；其他所有感官加起来还要少一个数量级。",
        "关键在于：光子是纯信息的载体。它不会漂移、不会在人类活动的时间尺度上衰变，并且可以被颜料、墨水、蚀刻玻璃或像素阵列固定下来。今天写下的一句话，一千年后仍可被阅读。",
        "这就是为什么每一个文明最终都会发明文字，为什么大多数信号系统都汇聚到视觉形式（旗帜、图标、路牌、字体），也是为什么屏幕已成为人与机器之间最主要的界面。",
      ],
    },
  },
  {
    key: "hearing",
    index: 2,
    hex: "#6366f1",
    name: { en: "Hearing", zh: "听觉" },
    organ: { en: "Ear · cochlea", zh: "耳 · 耳蜗" },
    carrier: { en: "Pressure waves in air", zh: "空气压力波" },
    bandwidth: 1e5,
    bandwidthLabel: { en: "≈ 100 kbit/s", zh: "约 100 kbit/s" },
    persistence: {
      en: "Recordable since the phonograph (1877). Before that, only memory and notation captured it.",
      zh: "自留声机（1877）起可记录。在此之前只能靠记忆与乐谱保存。",
    },
    reach: {
      en: "Tens of meters in air, with shouting. Radio and telephony extend it to the planet.",
      zh: "空气中数十米（喊叫的距离）。无线电与电话将其延伸到全球。",
    },
    blurb: {
      en: "Time-shaped. Sound is intrinsically sequential, which is why our deepest grammars — spoken language, music, code — first emerged here.",
      zh: "时间塑形的通道。声音本质上是顺序的，因此我们最深的语法——口语、音乐、节律——都首先在这里诞生。",
    },
    longform: {
      en: [
        "Where vision is spatial, hearing is temporal. A sound exists only across time; there is no static image of it. This is why grammar — sequence, rhythm, tense — was invented in the ear before it was invented in the eye.",
        "Hearing's bandwidth is about a hundredth of vision's, but its information density per bit is extraordinary: micro-pauses, pitch, timbre and stress all carry meaning in parallel. A spoken sentence is closer to a chord than to a string of letters.",
        "Music is the purest auditory language. It has no obligation to denote anything in the world — its grammar is its meaning — and that is why it crosses cultures faster than speech.",
      ],
      zh: [
        "视觉是空间性的，听觉是时间性的。声音只在时间中存在；没有声音的静态影像。因此语法——顺序、节奏、时态——是先在耳中被发明的，然后才进入眼睛。",
        "听觉的带宽只有视觉的百分之一，但每一位的信息密度极高：微停顿、音高、音色与重音并行承载意义。一个口语句子更像一个和弦，而不是一串字母。",
        "音乐是最纯粹的听觉语言。它无需指涉外部世界——其语法本身就是意义——这就是它比口语更快跨越文化的原因。",
      ],
    },
  },
  {
    key: "touch",
    index: 3,
    hex: "#3b82f6",
    name: { en: "Touch", zh: "触觉" },
    organ: { en: "Skin · mechanoreceptors", zh: "皮肤 · 机械感受器" },
    carrier: { en: "Pressure on skin", zh: "皮肤上的压力" },
    bandwidth: 1e4,
    bandwidthLabel: { en: "≈ 10 kbit/s", zh: "约 10 kbit/s" },
    persistence: {
      en: "Recordable as raised surface (Braille, embossing). The pattern persists; the touch must be performed again to read it.",
      zh: "可作为凸起表面记录（盲文、压印）。图案持久，但每次阅读都必须重新触摸。",
    },
    reach: {
      en: "Contact only. Zero meters. The intimacy of touch is its physical signature.",
      zh: "仅在接触时存在，零米。触觉的亲密性正是其物理特征。",
    },
    blurb: {
      en: "Zero-range, highest privacy. A touch language reaches exactly one person. Braille is the only complete writing system we have here — but it could host much more.",
      zh: "零距离、最高私密。触觉语言只能抵达一个人。盲文是我们在此通道上唯一完整的书写系统——但这里其实可以承载更多。",
    },
    longform: {
      en: [
        "Touch is the channel of intimacy and privacy. To say something in Braille, you must hand the page to exactly the person you mean to reach.",
        "It is also under-colonized by language. Beyond Braille, we have almost no formal tactile grammars — and yet haptic devices, prosthetics and AR gloves are about to flood this channel with new information. What does a touch-native programming language look like?",
        "The dolphin's clicks, the bee's waggle, the lover's squeeze — most of life's tactile signaling sits in the protolinguistic layer below symbolic grammar. There is enormous unclaimed territory here.",
      ],
      zh: [
        "触觉是亲密与私密的通道。要用盲文说出一句话，你必须把那页纸交到你想说的那个人手中。",
        "它也是被语言开垦得最少的通道。除了盲文，我们几乎没有任何正式的触觉语法——然而触觉设备、义肢与 AR 手套即将向这条通道倾泻新的信息。一种「以触觉为母语」的编程语言会是什么样子？",
        "海豚的咔嗒声、蜜蜂的摇摆舞、爱人的轻握——生命中大多数触觉信号都停留在符号语法之下的原语言层。这里有大片未被认领的疆域。",
      ],
    },
  },
  {
    key: "taste",
    index: 4,
    hex: "#10b981",
    name: { en: "Taste", zh: "味觉" },
    organ: { en: "Tongue · taste buds", zh: "舌 · 味蕾" },
    carrier: { en: "Molecules in solution", zh: "溶液中的分子" },
    bandwidth: 1e2,
    bandwidthLabel: { en: "≈ 100 bit/s", zh: "约 100 bit/s" },
    persistence: {
      en: "Practically zero. Molecules diffuse, react, decay. A flavour cannot be replayed; it can only be re-cooked.",
      zh: "几乎为零。分子扩散、反应、降解。味道无法被回放，只能被重新烹饪。",
    },
    reach: {
      en: "Tongue contact only. The most local of all channels.",
      zh: "仅在舌头接触时存在，是所有通道中最局部的。",
    },
    blurb: {
      en: "No native language has ever taken root here. The reason is physical: taste rides on Brownian molecules, and Brownian molecules cannot be archived.",
      zh: "这条通道上从未生长出任何原生语言。原因是物理性的：味觉乘坐布朗运动的分子，而布朗运动的分子无法被归档。",
    },
    longform: {
      en: [
        "Taste is a five-channel signal: sweet, sour, salty, bitter, umami. Five symbols is not much grammar.",
        "More importantly, the substrate refuses to hold still. Taste rides on molecules dissolved in saliva — molecules that diffuse, react and bind. There is no taste equivalent of the printing press, because the moment a flavour exists it begins to vanish.",
        "Cuisine is the closest thing we have to a taste language, and it is encoded indirectly — in recipes (visual), in technique (kinesthetic), in tradition (oral). The taste itself is the performance, never the score.",
      ],
      zh: [
        "味觉是一个五通道信号：甜、酸、咸、苦、鲜。五个符号撑不起多少语法。",
        "更重要的是，载体拒绝静止。味觉乘坐溶于唾液的分子——这些分子扩散、反应、结合。味觉没有印刷术的对应物，因为味道一旦存在便开始消散。",
        "烹饪是我们最接近「味觉语言」的事物，但它的编码都是间接的——以文字（视觉）、以技艺（身体）、以传统（口述）。味道本身始终是表演，从不是乐谱。",
      ],
    },
  },
  {
    key: "smell",
    index: 5,
    hex: "#eab308",
    name: { en: "Smell", zh: "嗅觉" },
    organ: { en: "Nose · olfactory bulb", zh: "鼻 · 嗅球" },
    carrier: { en: "Airborne molecules", zh: "空气中的分子" },
    bandwidth: 1e3,
    bandwidthLabel: { en: "≈ 1 kbit/s", zh: "约 1 kbit/s" },
    persistence: {
      en: "Brief. A scent lingers for minutes to hours, then drifts away on Brownian winds.",
      zh: "短暂。一缕气味停留几分钟到几小时，然后随布朗运动飘散。",
    },
    reach: {
      en: "Meters, downwind. Many animals broadcast and read territory at this range.",
      zh: "顺风数米。许多动物在这个范围内广播并阅读领地信息。",
    },
    blurb: {
      en: "The only channel where another kingdom of life — mammals, insects — runs richer protocols than we do. Animal scent-marking is a primitive but real grammar.",
      zh: "这是唯一一个其他生命王国（哺乳类、昆虫）运行的协议比我们更丰富的通道。动物的气味标记是一种原始却真实的语法。",
    },
    longform: {
      en: [
        "Of the seven channels, smell is where humans are linguistically poorest and other species are linguistically richest. A dog's nose runs vocabularies of identity, mood, sex, threat, age and trail that no human language can replicate.",
        "The reason humans never built a scent-language mirrors taste: airborne molecules diffuse, oxidise and dilute. You cannot transcribe a smell into a stable medium. Perfume notation is the closest analogue, and it is parasitic on writing.",
        "Future synthetic biology may close this gap. Programmable scent emitters, paired with high-resolution olfactory sensors, could give humans their first true smell-grammar — a channel of communication our species has never had.",
      ],
      zh: [
        "在七大通道中，嗅觉是人类语言最贫瘠、其他物种语言最丰富的一个。狗的鼻子运行着关于身份、情绪、性别、威胁、年龄、路径的词汇表，没有任何人类语言能够复制。",
        "人类从未建立嗅觉语言的原因与味觉相同：空气中的分子会扩散、氧化、稀释。你无法把一种气味誊录到稳定介质里。香水的「音符记法」已是最接近的尝试，且寄生于文字之上。",
        "未来的合成生物学可能弥合这一差距。可编程气味发生器，加上高分辨率的嗅觉传感器，或许能给人类带来第一个真正的「嗅觉语法」——一个我们这一物种从未拥有过的通信通道。",
      ],
    },
  },
  {
    key: "body",
    index: 6,
    hex: "#f97316",
    name: { en: "Body / Kinesthesia", zh: "身体动作" },
    organ: { en: "Whole body · proprioception", zh: "全身 · 本体感觉" },
    carrier: { en: "Posture, motion, gesture", zh: "姿态、动作、手势" },
    bandwidth: 1e5,
    bandwidthLabel: { en: "≈ 100 kbit/s", zh: "约 100 kbit/s" },
    persistence: {
      en: "Notatable (dance scripts, sign-language video) but never natively storable — only re-performable.",
      zh: "可记谱（舞谱、手语视频），但永远无法原生储存——只能被重新表演。",
    },
    reach: {
      en: "Visible distance — but it's a visual channel of a kinesthetic source.",
      zh: "可视距离——但它本质上是动觉来源的视觉通道。",
    },
    blurb: {
      en: "The oldest channel. Body language predates speech by millions of years. Sign languages and dance are its formal grammars.",
      zh: "最古老的通道。身体语言比口语早数百万年。手语与舞蹈是它的正式语法。",
    },
    longform: {
      en: [
        "Before there were words, there was posture. Body language is the channel we share with every primate, every mammal, every fish. It encodes status, intent, fear, invitation and threat with breath-tight precision.",
        "Sign languages are full natural languages — recursive grammar, phonology, morphology — that happen to use hands and face instead of larynx and lips. They invalidate the notion that 'real' language requires sound.",
        "Dance is the most concentrated kinesthetic grammar we have. It treats the body as a sentence: rhythm is its verb, tension its noun, release its punctuation.",
      ],
      zh: [
        "在词语之前，先有姿态。身体语言是我们与每一种灵长类、每一种哺乳动物、每一条鱼共享的通道。它以呼吸般精确的方式编码地位、意图、恐惧、邀请与威胁。",
        "手语是完整的自然语言——具有递归语法、音系、形态——只是用手与脸代替了喉与唇。它彻底否证了「真正的语言必须有声」这一观念。",
        "舞蹈是我们最浓缩的动觉语法。它把身体当作一句话：节奏是动词，张力是名词，松弛是标点。",
      ],
    },
  },
  {
    key: "cortex",
    index: 7,
    hex: "#ef4444",
    name: { en: "Cortex / Symbol", zh: "大脑皮层 · 逻辑思维" },
    organ: { en: "Neocortex · symbolic system", zh: "新皮层 · 符号系统" },
    carrier: { en: "Pure symbols", zh: "纯粹的符号" },
    bandwidth: 4e1,
    bandwidthLabel: { en: "≈ 40 bit/s (conscious)", zh: "约 40 bit/s（意识层）" },
    persistence: {
      en: "Symbolic — therefore eternal. A theorem proved once is true forever.",
      zh: "符号性的——因此是永恒的。一个被证明过一次的定理，便永远为真。",
    },
    reach: {
      en: "Infinite. A symbol jumps cleanly between minds, centuries and species of brain.",
      zh: "无限。一个符号可以洁净地跨越心灵、世纪与不同种类的大脑。",
    },
    blurb: {
      en: "Not a sense at all — a layer above the senses. The conscious bottleneck is narrow, but what passes through it lasts longest.",
      zh: "根本不是一种感官——而是感官之上的一层。意识的瓶颈很窄，但通过它的东西寿命最长。",
    },
    longform: {
      en: [
        "Strictly, the cortex isn't a sense; it's the layer that processes the others. But it has become its own communication channel — the channel of pure symbol.",
        "Mathematics, formal logic, programming languages: these are tongues that the cortex speaks to other cortices, often without ever passing through eyes or ears in their raw form. A theorem proved in Beijing is the same theorem proved in Berlin.",
        "Conscious bandwidth is famously narrow — about 40 bits per second, ten thousand times less than the optic nerve — but symbols compress further than any other channel. The Pythagorean theorem is a few bytes; the consequences are infinite.",
      ],
      zh: [
        "严格来说，大脑皮层并非一种感官，而是处理其他感官的那一层。但它已经成为它自己的通信通道——纯粹符号的通道。",
        "数学、形式逻辑、编程语言：这些是皮层对皮层说的语言，常常根本不以原始形式经过眼或耳。一个在北京被证明的定理，与一个在柏林被证明的定理是同一个定理。",
        "意识的带宽出了名地狭窄——约每秒 40 位，比视神经少一万倍——但符号比任何其他通道压缩得都更狠。勾股定理只有几个字节；其后果却是无限的。",
      ],
    },
  },
];

// The matrix: each cell is a known language sitting on a sensory channel.
export interface Tongue {
  id: string;
  sense: SenseKey;
  name: Record<Lang, string>;
  born: number; // approximate year, negative = BCE
  bornLabel: Record<Lang, string>;
  example?: string; // a tiny visual sample
  body: Record<Lang, string>;
}

export const TONGUES: Tongue[] = [
  // Vision
  {
    id: "writing",
    sense: "vision",
    name: { en: "Written Language", zh: "自然语言文字" },
    born: -3200,
    bornLabel: { en: "≈ 3200 BCE, Sumer", zh: "约公元前 3200 年，苏美尔" },
    example: "字 · A",
    body: {
      en: "Phonograms (Latin, Cyrillic, hangul) and logograms (Chinese, Mayan glyphs). The first writing system was an accountancy hack — clay tokens tracking grain — and exploded into civilisation within a few centuries.",
      zh: "表音文字（拉丁、西里尔、谚文）与表意文字（汉字、玛雅字形）。最早的书写系统其实是一种会计技巧——用泥制代币追踪粮食——并在几个世纪内炸裂为整个文明。",
    },
  },
  {
    id: "design",
    sense: "vision",
    name: { en: "Design Language", zh: "设计语言" },
    born: 1919,
    bornLabel: { en: "Bauhaus, 1919", zh: "包豪斯，1919" },
    example: "▢ ◯ ▲",
    body: {
      en: "Form follows function — and every form is a sentence. From Bauhaus to Material to Apple HIG, design languages standardise how shape, weight and rhythm carry meaning between maker and user.",
      zh: "形式追随功能——而每一个形式都是一句话。从包豪斯到 Material 到 Apple HIG，设计语言把「形状、重量、节奏如何在创作者与使用者之间传递意义」标准化了。",
    },
  },
  {
    id: "graphic",
    sense: "vision",
    name: { en: "Symbol & Glyph", zh: "图形与符号语言" },
    born: -40000,
    bornLabel: { en: "≈ 40,000 BCE", zh: "约公元前 40,000 年" },
    example: "☼ ☯ ☢",
    body: {
      en: "Cave paintings, road signs, religious iconography, emoji. The visual symbol is the most ancient and most international language we have — comprehensible without translation across millennia.",
      zh: "洞穴壁画、路牌、宗教图像、表情符号。视觉符号是我们最古老、也最国际化的语言——跨越数千年，无需翻译即可被理解。",
    },
  },
  // Hearing
  {
    id: "music",
    sense: "hearing",
    name: { en: "Music", zh: "音乐语言" },
    born: -40000,
    bornLabel: { en: "Bone flute, ≈ 40,000 BCE", zh: "骨笛，约公元前 40,000 年" },
    example: "♪ ♫ ♩",
    body: {
      en: "A complete grammar with no obligation to denote. Music has rhythm (verbs), pitch (nouns), harmony (adjectives) and silence (punctuation). It crosses cultures faster than any other tongue.",
      zh: "一种没有指涉义务的完整语法。音乐有节奏（动词）、音高（名词）、和声（形容词）与静默（标点）。它比任何其他语言都更快地跨越文化。",
    },
  },
  {
    id: "speech",
    sense: "hearing",
    name: { en: "Spoken Language", zh: "自然语言（口语）" },
    born: -100000,
    bornLabel: { en: "≈ 100,000 BCE", zh: "约公元前 100,000 年" },
    example: "你好 · hi",
    body: {
      en: "The mother tongue of mother tongues. Every written script is a transcription of speech, never the other way around. Speech evolved first, and writing remains its parasitic shadow.",
      zh: "母语之母。每一种书写都是口语的转写，反之从不成立。口语先演化出来，文字只是它寄生的影子。",
    },
  },
  {
    id: "morse",
    sense: "hearing",
    name: { en: "Morse Code", zh: "摩斯电码" },
    born: 1836,
    bornLabel: { en: "Samuel Morse, 1836", zh: "塞缪尔·摩尔斯，1836" },
    example: "· − ·",
    body: {
      en: "The first language designed specifically for an electrical channel. Morse is binary in everything but name — dot/dash, short/long — and it predates the digital age by a century.",
      zh: "第一种为电学通道而设计的语言。摩斯电码本质上是二进制（点/划，短/长），比数字时代早了整整一个世纪。",
    },
  },
  // Touch
  {
    id: "braille",
    sense: "touch",
    name: { en: "Braille", zh: "盲文" },
    born: 1824,
    bornLabel: { en: "Louis Braille, 1824", zh: "路易·布莱叶，1824" },
    example: "⠃⠗⠁",
    body: {
      en: "A 6-dot cell, born from military night-codes and refined by a fifteen-year-old. Braille is the only complete writing system we have on the tactile channel — and the proof that touch can carry full literacy.",
      zh: "六点一格，源自军用夜间密码，由一位十五岁少年完善。盲文是我们在触觉通道上唯一完整的书写系统——并证明触觉能够承载完整的读写能力。",
    },
  },
  // Taste — empty
  // Smell
  {
    id: "scent-mark",
    sense: "smell",
    name: { en: "Animal Territory Marking", zh: "动物领地标记" },
    born: -1e9,
    bornLabel: { en: "Pre-human, hundreds of millions of years", zh: "前人类，数亿年" },
    example: "🜁",
    body: {
      en: "Pheromones, urine boundaries, gland scent. Wolves, ants, bees and mice all run scent-grammars more elaborate than any human olfactory language. It works because the receiver shares the encoder's biology.",
      zh: "信息素、尿迹边界、腺体分泌。狼、蚂蚁、蜜蜂、小鼠都运行着比任何人类嗅觉语言更复杂的气味语法。这能成立，是因为接收者与编码者共享相同的生物学。",
    },
  },
  // Body
  {
    id: "body-language",
    sense: "body",
    name: { en: "Body Language", zh: "身体语言" },
    born: -4e6,
    bornLabel: { en: "≈ 4 million BCE", zh: "约四百万年前" },
    example: "🧍 → 🧎",
    body: {
      en: "The protocol every animal speaks. Posture, gaze, breath and micro-expression carry status, intent and emotion in parallel with — and often louder than — words.",
      zh: "每一种动物都使用的协议。姿态、目光、呼吸与微表情与语言并行传递地位、意图与情绪——常常比言语更响亮。",
    },
  },
  {
    id: "sign",
    sense: "body",
    name: { en: "Sign Language", zh: "手语" },
    born: 1755,
    bornLabel: { en: "Abbé de l'Épée, 1755", zh: "德·莱佩神父，1755" },
    example: "🤟 👌",
    body: {
      en: "A full natural language with recursive grammar, phonology and morphology — encoded in hands, body and face. ASL, LSF, BSL, CSL are distinct languages, not transliterations.",
      zh: "一种具有递归语法、音系与形态的完整自然语言——以双手、身体与面部编码。美国手语、法国手语、英国手语、中国手语彼此是不同的语言，并非互相音译。",
    },
  },
  {
    id: "dance",
    sense: "body",
    name: { en: "Dance", zh: "舞蹈语言" },
    born: -10000,
    bornLabel: { en: "≈ 10,000 BCE", zh: "约公元前 10,000 年" },
    example: "💃 🕺",
    body: {
      en: "Laban movement analysis and Feuillet notation are attempts to score dance. But dance, like taste, has resisted full notation — its meaning lives in performance, not transcript.",
      zh: "拉班动作分析与菲耶舞谱是为舞蹈记谱的尝试。但舞蹈如同味觉，抵抗被完全记谱——它的意义活在表演里，而不在抄本中。",
    },
  },
  // Cortex
  {
    id: "math",
    sense: "cortex",
    name: { en: "Mathematics", zh: "数学" },
    born: -3000,
    bornLabel: { en: "≈ 3000 BCE", zh: "约公元前 3000 年" },
    example: "∀x ∃y",
    body: {
      en: "The most cortex-native of all tongues. Math compresses infinite consequence into a handful of symbols and lets the same theorem be read in any natural language, any script, any era.",
      zh: "所有语言中最贴近大脑皮层的一种。数学把无限的推论压缩进几个符号，让同一个定理可以用任何自然语言、任何文字、任何时代来阅读。",
    },
  },
  {
    id: "programming",
    sense: "cortex",
    name: { en: "Programming Languages", zh: "程序语言" },
    born: 1948,
    bornLabel: { en: "Plankalkül, 1948", zh: "Plankalkül，1948" },
    example: "λ → ∞",
    body: {
      en: "The first tongues spoken not just between minds but between minds and machines. C, Python, Lisp, SQL — each a contract for what a machine will do next. With LLMs, natural language is becoming a programming language too.",
      zh: "第一批不仅在心灵之间、也在心灵与机器之间使用的语言。C、Python、Lisp、SQL——每一种都是一份关于机器下一步做什么的契约。随着大模型崛起，自然语言也正在成为一种编程语言。",
    },
  },
];

// Timeline anchor events — same data as TONGUES.born but ordered & curated
export const TIMELINE: { year: number; label: Record<Lang, string>; sense: SenseKey }[] = [
  { year: -1e9, label: { en: "Scent marking · ≥100M y ago", zh: "气味标记 · 一亿年以上" }, sense: "smell" },
  { year: -4e6, label: { en: "Body language · 4M BCE", zh: "身体语言 · 公元前 400 万年" }, sense: "body" },
  { year: -100000, label: { en: "Speech · 100k BCE", zh: "口语 · 公元前 10 万年" }, sense: "hearing" },
  { year: -40000, label: { en: "Cave painting · 40k BCE", zh: "洞穴壁画 · 公元前 4 万年" }, sense: "vision" },
  { year: -40000, label: { en: "Bone flute (music) · 40k BCE", zh: "骨笛（音乐）· 公元前 4 万年" }, sense: "hearing" },
  { year: -10000, label: { en: "Dance ritual · 10k BCE", zh: "仪式舞蹈 · 公元前 1 万年" }, sense: "body" },
  { year: -3200, label: { en: "Writing · 3200 BCE", zh: "文字 · 公元前 3200 年" }, sense: "vision" },
  { year: -3000, label: { en: "Mathematics · 3000 BCE", zh: "数学 · 公元前 3000 年" }, sense: "cortex" },
  { year: 1755, label: { en: "Sign language formalised · 1755", zh: "手语形式化 · 1755" }, sense: "body" },
  { year: 1824, label: { en: "Braille · 1824", zh: "盲文 · 1824" }, sense: "touch" },
  { year: 1836, label: { en: "Morse code · 1836", zh: "摩斯电码 · 1836" }, sense: "hearing" },
  { year: 1919, label: { en: "Bauhaus design language · 1919", zh: "包豪斯设计语言 · 1919" }, sense: "vision" },
  { year: 1948, label: { en: "Programming · Plankalkül 1948", zh: "编程 · Plankalkül 1948" }, sense: "cortex" },
  { year: 2026, label: { en: "Multimodal AI · 2020s", zh: "多模态人工智能 · 2020s" }, sense: "cortex" },
];

// Strings used in the UI chrome (header, nav, etc.)
export const UI = {
  brand: { en: "Seven Tongues", zh: "七语" },
  subtitle: { en: "The Languages of the Senses", zh: "感官的语言" },
  toggleLang: { en: "中文", zh: "EN" },
  nav: {
    en: ["Matrix", "Channels", "Brownian Problem", "Timeline", "Future", "Test Yourself"],
    zh: ["矩阵", "通道", "布朗困境", "时间线", "未来", "自测"],
  },
  hero: {
    eyebrow: { en: "A taxonomy of every language humans speak", zh: "人类所讲的一切语言的分类法" },
    title: {
      en: "How many languages do you actually speak?",
      zh: "你究竟会说多少种语言？",
    },
    body: {
      en: "Most people answer one or two. The honest answer is dozens. You speak music when you whistle, design when you arrange a room, math when you split a bill, body language when you cross your arms. Every human language travels through one of seven sensory channels — and the physics of each channel decides which languages can exist there at all.",
      zh: "大多数人会回答「一两种」。诚实的答案是几十种。当你吹口哨时，你在说音乐；摆设房间时，你在说设计；分账时，你在说数学；交叉手臂时，你在说身体语言。每一种人类语言都行驶在七条感官通道之一上——而每条通道的物理性质决定了哪些语言能在那里存在。",
    },
  },
  matrix: {
    title: { en: "The Matrix of Tongues", zh: "语言的矩阵" },
    body: {
      en: "Seven sensory channels across the top. Three rows of languages we know live there. Empty cells are not accidents — they are physical impossibilities or unexplored frontiers. Click any cell.",
      zh: "上方是七条感官通道。下方三行是我们已知栖居其上的语言。空白单元格并非偶然——它们要么是物理上的不可能，要么是尚未开垦的疆域。点击任意单元格。",
    },
  },
  channels: {
    title: { en: "The Seven Channels", zh: "七条通道" },
    body: {
      en: "Each channel has a carrier (photons, pressure waves, molecules…), a bandwidth (bits per second the body can absorb), and a persistence (whether the signal can be archived). These three properties decide what languages can grow there.",
      zh: "每条通道都有一种载体（光子、压力波、分子……）、一种带宽（身体每秒可吸收的比特数）和一种持久性（信号是否可以被归档）。这三种属性决定了那里可以生长出什么样的语言。",
    },
  },
  brownian: {
    title: { en: "The Brownian Problem", zh: "布朗困境" },
    body: {
      en: "Taste and smell are both molecular. Molecules in air or solution perform Brownian motion: random thermal jitter that diffuses them away. They cannot be focused like photons, recorded like pressure, or pressed like skin. This is why no native taste-language or smell-language has ever taken root.",
      zh: "味觉与嗅觉都是分子作用的。空气或溶液中的分子做布朗运动：随机热扰动让它们扩散流失。它们无法像光子一样被聚焦，无法像压力波一样被录制，也无法像皮肤一样被按压。因此从未有任何原生的味觉语言或嗅觉语言扎根。",
    },
    note: {
      en: "From the original observation in the source table: \"Taste and smell are both molecular; molecules do Brownian motion; they are easily lost.\"",
      zh: "原表格中的观察：「味觉和嗅觉都是分子作用的，分子做布朗运动，容易流失。」",
    },
  },
  timeline: {
    title: { en: "Births of the Tongues", zh: "语言的诞生" },
    body: {
      en: "From scent marks predating mammals to Plankalkül in 1948, each language entered the world along a sensory channel. The cluster of births at writing (3200 BCE) and again in the industrial era (1820–1948) marks the two great civilisational accelerations.",
      zh: "从早于哺乳动物的气味标记，到 1948 年的 Plankalkül，每一种语言都沿某条感官通道进入世界。文字（公元前 3200 年）一带的诞生簇与工业时代（1820–1948）的诞生簇，标记了两次伟大的文明加速。",
    },
  },
  future: {
    title: { en: "Future Tongues", zh: "未来之语" },
    body: {
      en: "Three frontiers are about to add native languages to channels that have always been linguistically poor: writable smell, haptic grammars, and direct cortex-to-cortex symbols.",
      zh: "三条前沿即将为始终语言贫瘠的通道带来原生语言：可书写的气味、触觉语法，以及直接的皮层之间的符号交流。",
    },
    items: [
      {
        title: { en: "Writable Smell", zh: "可书写的气味" },
        body: {
          en: "Programmable scent emitters + olfactory sensors close the Brownian gap. The first true smell-grammar will be authored by synthetic biology, not poetry.",
          zh: "可编程气味发生器加上嗅觉传感器，将填平布朗鸿沟。第一种真正的嗅觉语法将由合成生物学撰写，而非诗歌。",
        },
        sense: "smell" as SenseKey,
      },
      {
        title: { en: "Haptic Grammars", zh: "触觉语法" },
        body: {
          en: "AR gloves, ultrasonic mid-air haptics and neural prosthetics will host languages we have not yet imagined. Touch is the most under-colonised channel.",
          zh: "AR 手套、超声悬浮触觉与神经义肢将承载尚未被想象的语言。触觉是被语言开垦得最少的通道。",
        },
        sense: "touch" as SenseKey,
      },
      {
        title: { en: "Cortex-to-Cortex", zh: "皮层对皮层" },
        body: {
          en: "Brain-computer interfaces (BCI) are beginning to route symbols straight between cortices, bypassing eye, ear and tongue. The bandwidth limit becomes the cortex itself.",
          zh: "脑机接口正开始让符号直接在皮层之间流转，绕过眼、耳与舌。带宽的瓶颈就此变成皮层本身。",
        },
        sense: "cortex" as SenseKey,
      },
    ],
  },
  test: {
    title: { en: "Test Your Tongues", zh: "测一测你的语言" },
    body: {
      en: "Each fragment below speaks a different sensory language. Toggle the ones you can read.",
      zh: "下方每一段都使用不同的感官语言。勾选你能读懂的那些。",
    },
    items: [
      { sense: "vision" as SenseKey, prompt: "字 · A · ☼", note: { en: "Glyph & symbol", zh: "字符与符号" } },
      { sense: "hearing" as SenseKey, prompt: "♩ ♪ ♫ ♬", note: { en: "Musical notation", zh: "音乐记法" } },
      { sense: "hearing" as SenseKey, prompt: "· − · ·   · −", note: { en: "Morse: 'L A'", zh: "摩斯：「L A」" } },
      { sense: "touch" as SenseKey, prompt: "⠃⠗⠁⠊⠇⠇⠑", note: { en: "Braille: 'braille'", zh: "盲文：「braille」" } },
      { sense: "cortex" as SenseKey, prompt: "∀ε>0 ∃δ>0 …", note: { en: "Mathematical statement", zh: "数学陈述" } },
      { sense: "cortex" as SenseKey, prompt: "for x in xs: yield f(x)", note: { en: "Python", zh: "Python" } },
      { sense: "body" as SenseKey, prompt: "🤟  👋  ✋", note: { en: "Sign language", zh: "手语" } },
      { sense: "vision" as SenseKey, prompt: "▢ ◯ ▲ ◇", note: { en: "Design grammar", zh: "设计语法" } },
    ],
    cta: { en: "Count your tongues", zh: "数一数你的语言" },
    result: { en: "languages you read", zh: "种你能读的语言" },
  },
  footer: {
    line1: { en: "A Psyverse essay-site by Gewenbo.", zh: "一份由 Gewenbo 创作的 Psyverse 论述站点。" },
    line2: {
      en: "Built on the observation that taste and smell, being molecular, do Brownian motion — and therefore lose their grip on language.",
      zh: "本站源于一个观察：味觉与嗅觉皆为分子作用，分子做布朗运动——因此握不住语言。",
    },
  },
};
