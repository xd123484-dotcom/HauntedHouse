
// ==========================================
// HauntedHouse - المنزل المهجور
// ==========================================


// ==========================================
// 1. أبواب الجناح الأيمن
// ==========================================

const rightDoorAreas = [
    { x: 9, y: 15, w: 13, h: 49,
      next: "rightDoorLocked", label: "الباب الأول" },

    { x: 28, y: 25, w: 7, h: 37,
      next: "rightDoorLocked", label: "الباب الثاني" },

    { x: 38, y: 32, w: 3.5, h: 27,
      next: "girlRoom", label: "الباب الثالث" },

    { x: 68, y: 27, w: 6, h: 37,
      next: "rightDoorLocked", label: "الباب الرابع" },

    { x: 79, y: 15, w: 13, h: 49,
      next: "rightDoorLocked", label: "الباب الخامس" }
];


// ==========================================
// 2. أبواب الجناح الأيسر
// ==========================================

const leftDoorAreas = [
    { x: 9, y: 10, w: 21, h: 55,
      next: "leftDoorLocked", label: "الباب الأول" },

    { x: 38, y: 22, w: 9, h: 43,
      next: "leftDoorLocked", label: "الباب الثاني" },

    { x: 52, y: 29, w: 6, h: 35,
      next: "leftDoorLocked", label: "الباب الثالث" },

    { x: 66, y: 24, w: 14, h: 39,
      next: "codeDoorLocked", label: "باب الغرفة الرئيسية" }
];


// ==========================================
// 3. مناطق جمع الأغراض
// ==========================================

const roomItemAreas = [
    { x: 24.5, y: 43.5, w: 12, h: 8,
      item: "key", label: "المفتاح" },

    { x: 31.5, y: 51.5, w: 13.5, h: 9,
      item: "key", label: "المفتاح" },

    { x: 36.5, y: 35, w: 18, h: 14,
      item: "flashlight", label: "المصباح" },

    { x: 45, y: 44, w: 16, h: 13,
      item: "flashlight", label: "المصباح" },

    { x: 77, y: 48, w: 11, h: 19,
      item: "ball", label: "الكرة" }
];


// ==========================================
// 4. جميع مشاهد اللعبة
// ==========================================

const scenes = {

    a1: {
        id: "a1",
        image: "A (2).png",
        title: "ليلة عند الجد",

        text: "الحفيدة: جدي، احكِ لنا حكاية عندما كنت صغيرًا!\n\n" +
              "ضحك الجد وقال: حسنًا يا صغيرتي... سأحكي لكم قصة لن أنساها أبدًا.",

        choices: [
            { text: "ابدأ القصة", next: "a2" }
        ]
    },

    a2: {
        id: "a2",
        image: "B.png",
        title: "ذكريات الطفولة",

        text: "الجد: عندما كنت صغيرًا، كنت ألعب كرة القدم مع أصدقائي بالقرب من منزل قديم مهجور. كان الجميع يقولون إن ذلك المنزل مسكون...\n\n" +
              "وفي أحد الأيام حدث شيء غريب.",

        choices: [
            { text: "تابع الحكاية", next: "a3" }
        ]
    },

    a3: {
        id: "a3",
        image: "C.png",
        title: "ملعب كرة القدم",

        text: "أنا: هيا يا مهند، مرّر الكرة لي!\n" +
              "هيا يا مهند، لا تغضبني!\n\n" +
              "أخيرًا مرّر مهند الكرة إليّ.",

        choices: [
            { text: "اركل الكرة بقوة", next: "kick" }
        ]
    },

    kick: {
        id: "kick",
        image: "D.png",
        title: "الركلة القوية",

        text: "ركلت الكرة بكل قوتي، لكنها ارتفعت عاليًا واتجهت نحو المنزل المسكون!\n\n" +
              "أنا: لا، لا، لا!\n\n" +
              "مهند: انتبه! الكرة تتجه نحو النافذة!",

        choices: [
            { text: "تابع", next: "a4" }
        ]
    },

    a4: {
        id: "a4",
        image: "E.png",
        title: "تحطم النافذة",

        text: "فجأة سمعت صوت تحطم الزجاج!\n\n" +
              "دخلت الكرة من نافذة الطابق العلوي واختفت داخل المنزل المسكون.\n\n" +
              "أنا: يا إلهي! ماذا فعلت؟",

        choices: [
            { text: "انظر إلى أصدقائك", next: "a5" }
        ]
    },

    a5: {
        id: "a5",
        image: "F.png",
        title: "غضب الأصدقاء",

        text: "بدأ أيمن بالبكاء؛ فقد كانت الكرة ملكه.\n\n" +
              "مهند: لقد أفسدت علينا اللعب! لم تعد لدينا كرة، ولا يمكننا مواصلة اللعب!",

        choices: [
            { text: "أنا آسف، لم أقصد", next: "a6" }
        ]
    },

    a6: {
        id: "a6",
        image: "G (2).png",
        title: "تهديد الأصدقاء",

        text: "مهند: اذهب وأحضر الكرة بنفسك من المنزل المسكون! أنت من أضاعها، ولن نلعب معك مجددًا حتى تعيدها!\n\n" +
              "أنا: لا! ذلك البيت مسكون!\n\n" +
              "الأصدقاء: أنت من ركل الكرة، هيا أحضرها!",

        choices: [
            { text: "اقترب من المنزل", next: "a7" }
        ]
    },

    a7: {
        id: "a7",
        image: "H.png",
        title: "المنزل المسكون",

        text: "بدأت يداي ترتجفان من شدة الخوف...\n\n" +
              "هل أدخل المنزل وأحضر الكرة، أم أعود إلى أصدقائي وأتحمل الضرب؟",

        choices: [
            { text: "ادخل المنزل", next: "a8" },
            { text: "عد إلى الأصدقاء", next: "refuse" }
        ]
    },

    refuse: {
        id: "refuse",
        image: "G (2).png",
        title: "ليس أمامي خيار",

        text: "عدت إلى أصدقائي، لكنهم غضبوا وأجبروني على العودة إلى المنزل.\n\n" +
              "أنا: سيضربونني إن لم أدخل... سأحاول إحضار الكرة بسرعة والخروج.",

        choices: [
            { text: "ادخل المنزل رغم خوفك", next: "a8" }
        ]
    },

    a8: {
        id: "a8",
        image: "i.png",
        title: "داخل المنزل",
        sound: "door",

        text: "أنا: لقد دخلت المنزل...\n\n" +
              "فجأة سمعت صوت الباب يغلق خلفي بقوة!\n\n" +
              "أنا: اهدأ... قد تكون الرياح فقط.\n\n" +
              "أمامي درج ينقسم إلى جهتين. من أين أصعد؟",

        choices: [
            { text: "اصعد الدرج الأيمن", next: "rightHall" },
            { text: "اصعد الدرج الأيسر", next: "leftWingFirst" }
        ]
    },

    rightHall: {
        id: "rightHall",
        image: "J.png",
        title: "ممر الطابق العلوي",

        text: "توجد خمس غرف هنا... يجب عليّ تفتيشها للبحث عن الكرة.\n\n" +
              "سأحاول فتح الأبواب واحدًا واحدًا.",

        choices: [],
        areas: rightDoorAreas
    },

    rightDoorLocked: {
        id: "rightDoorLocked",
        image: "J.png",
        title: "باب مقفل",

        text: "هذا الباب مقفل!\n\nيجب أن أجرب بابًا آخر.",

        choices: [
            { text: "تابع تفتيش الأبواب", next: "rightHall" }
        ]
    },

    girlRoom: {
        id: "girlRoom",
        image: "j1.png",
        title: "غرفة فتاة صغيرة",

        text: "هذا الباب مفتوح...\n" +
              "تبدو وكأنها غرفة فتاة صغيرة.\n" +
              "ما هذه المكعبات الموجودة في المنتصف؟",

        choices: [],

        areas: [
            {
                x: 45, y: 49, w: 9, h: 13,
                next: "lucyBlocks",
                label: "المكعبات"
            }
        ]
    },

    lucyBlocks: {
        id: "lucyBlocks",
        image: "j3.png",
        title: "اسم غامض",

        text: "لوسي؟ LUCY؟\n\n" +
              "يبدو أنه اسم الفتاة التي كانت تسكن هنا...\n\n" +
              "عليّ العودة والبحث في باقي الغرف.",

        choices: [
            { text: "العودة إلى الممر", next: "rightHallReturn" }
        ]
    },

    rightHallReturn: {
        id: "rightHallReturn",
        image: "J.png",
        title: "العودة إلى الممر",

        text: "لم أجد الكرة داخل الغرفة...\n\n" +
              "يمكنني تفتيش باقي الأبواب، أو التقدم إلى الأمام.",

        choices: [
            { text: "اذهب إلى الأمام", next: "floorCollapse" }
        ],

        areas: rightDoorAreas
    },

    floorCollapse: {
        id: "floorCollapse",
        image: "K.png",
        title: "انهيار الأرضية",
        shake: true,

        text: "ما هذا الصوت؟\n\n" +
              "تقطقة... لاااا!\n\n" +
              "الأرضية تنهار تحتي!",

        choices: [
            { text: "تابع", next: "groundInjured" }
        ]
    },

    groundInjured: {
        id: "groundInjured",
        image: "L.png",
        title: "الطابق الأرضي",

        text: "آه... يداي تؤلمانني!\n\n" +
              "لقد سقطت إلى الطابق الأرضي.\n\n" +
              "يجب أن أخرج من هذا المكان.",

        choices: [
            { text: "حاول الهروب", next: "mainDoorClosed" },
            { text: "العودة للطابق العلوي", next: "leftWing" }
        ]
    },

    mainDoorClosed: {
        id: "mainDoorClosed",
        image: "M.png",
        title: "الباب الرئيسي",

        text: "لماذا لا يفتح الباب؟!\n\n" +
              "إنه مقفل... ماذا سأفعل الآن؟",

        choices: [
            { text: "انظر إلى اليمين", next: "tableView" },
            { text: "انظر إلى اليسار", next: "groundLeftNothing" }
        ]
    },

    groundLeftNothing: {
        id: "groundLeftNothing",
        image: "N.png",
        title: "الجهة اليسرى",

        text: "لا يوجد شيء هنا...\n\n" +
              "سأنظر إلى الجهة الأخرى.",

        choices: [
            { text: "انظر إلى اليمين", next: "tableView" }
        ]
    },

    tableView: {
        id: "tableView",
        image: "O.png",
        title: "طاولة قديمة",

        text: "هناك طاولة قديمة...\n" +
              "يبدو أن هناك شيئًا فوقها.",

        choices: [],

        areas: [
            {
                x: 10, y: 39, w: 60, h: 25,
                next: "tableClose",
                label: "الطاولة"
            }
        ]
    },

    tableClose: {
        id: "tableClose",
        image: "P.png",
        title: "الورقة القديمة",

        text: "إنها ورقة قديمة!\n" +
              "ربما تحتوي على شيء يساعدني على الخروج.",

        choices: [],

        areas: [
            {
                x: 40, y: 36, w: 39, h: 32,
                next: "paperHold",
                label: "الورقة"
            }
        ]
    },

    paperHold: {
        id: "paperHold",
        image: "Q.png",
        title: "رسالة غامضة",

        text: "الكتابة غير واضحة...\n" +
              "يجب أن أمسح الغبار عن الورقة.",

        choices: [],
        scratchNote: true,

        scratchText:
            "الباب لا يفتح من الداخل\n" +
            "ولا توجد مخارج أخرى.\n" +
            "يجب أن تأخذ المفتاح من الغرفة الرئيسية\n" +
            "في الطابق العلوي...\n" +
            "واحترس من @#$%^&*",

        scratchNextText: "تابع",
        scratchNextScene: "afterPaper"
    },

    afterPaper: {
        id: "afterPaper",
        image: "Q.png",
        title: "تحذير غامض",

        text: "ماذا؟ كيف حدث هذا؟!\n\n" +
              "يجب أن أجد المفتاح في الغرفة الرئيسية...\n\n" +
              "ما هذا الحظ النحس!",

        choices: [
            { text: "العودة إلى الردهة", next: "groundCenter" }
        ]
    },

    groundCenter: {
        id: "groundCenter",
        image: "i.png",
        title: "العودة إلى الدرج",

        text: "ليس أمامي خيار آخر.\n\n" +
              "يجب أن أصعد إلى الجناح الآخر.",

        choices: [
            { text: "الصعود إلى الطابق العلوي", next: "leftWing" }
        ]
    },

    leftWingFirst: {
        id: "leftWingFirst",
        image: "R.png",
        title: "الجناح الأيسر",

        text: "توجد أربع غرف هنا...\n" +
              "ويبدو أن الباب الأخير مختلف عن بقية الأبواب.",

        choices: [
            { text: "الذهاب إلى الجناح الأيمن", next: "rightHall" }
        ],

        areas: leftDoorAreas
    },

    leftWing: {
        id: "leftWing",
        image: "R.png",
        title: "الجناح الأيسر",

        text: "وصلت إلى الجناح الآخر.\n" +
              "ربما تكون الغرفة الرئيسية في آخر هذا الممر.",

        choices: [],
        areas: leftDoorAreas
    },

    leftDoorLocked: {
        id: "leftDoorLocked",
        image: "R.png",
        title: "باب مقفل",

        text: "هذا الباب مقفل أيضًا!\n\n" +
              "سأجرب بابًا آخر.",

        choices: [
            { text: "العودة إلى الممر", next: "leftWing" }
        ]
    },

    codeDoorLocked: {
        id: "codeDoorLocked",
        image: "R1.png",
        title: "باب الغرفة الرئيسية",
        lock: true,

        text: "يوجد قفل غريب على هذا الباب...\n" +
              "يطلب مني إدخال اسم مكوّن من أربعة أحرف!\n" +
              "ما الاسم؟ ربما عليّ البحث في الجناح الآخر.",

        choices: [
            { text: "البحث في الجناح الآخر", next: "rightHall" },
            { text: "العودة إلى الممر", next: "leftWing" }
        ]
    },

    codeDoorReady: {
        id: "codeDoorReady",
        image: "R1.png",
        title: "القفل الغامض",
        lock: true,

        text: "قفل يحتاج إلى اسم؟!\n" +
              "لحظة... أتذكر المكعبات الموجودة في غرفة الفتاة الصغيرة.\n" +
              "هل كان اسمها LUCY؟ سأجربه.",

        choices: [
            { text: "العودة إلى الممر", next: "leftWing" }
        ]
    },

    ghostGirl: {
        id: "ghostGirl",
        image: "R2.png",
        title: "الفتاة الغامضة",

        text: "لقد فُتح الباب...\n\n" +
              "فتاة صغيرة؟! ماذا تفعل هنا وحدها؟\n" +
              "لحظة... إنها تحمل الكرة التي أبحث عنها!",

        choices: [
            {
                text: "أيتها الفتاة، ماذا تفعلين هنا؟",
                next: "girlHello"
            },
            {
                text: "لوسي؟ هل أنتِ لوسي؟",
                next: "girlCallLucy"
            }
        ]
    },

    girlHello: {
        id: "girlHello",
        image: "S.png",
        title: "صرخة مرعبة",
        shake: true,

        text: "التفتت الفتاة نحوي فجأة!\n\n" +
              "يا إلهي... ما هذا الوجه؟!\n\n" +
              "صرخت بصوت مرعب، ولم أستطع الحركة من شدة الخوف!",

        choices: [
            { text: "حاول الهروب", next: "lossAttack" }
        ]
    },

    girlCallLucy: {
        id: "girlCallLucy",
        image: "S1.png",
        title: "اختفاء لوسي",

        text: "أنا: لوسي؟ هل أنتِ لوسي؟\n\n" +
              "بدأت الفتاة تختفي أمام عيني، وسقطت الكرة على الأرض!\n\n" +
              "ماذا يحدث هنا؟ هل أهرب أم أدخل الغرفة؟",

        choices: [
            { text: "اهرب من الغرفة", next: "lossAttack" },
            { text: "ادخل الغرفة", next: "collectItems" }
        ]
    },

    lossAttack: {
        id: "lossAttack",
        image: "S3.png",
        title: "هجوم لوسي",
        shake: true,
        ending: "loss",

        text: "ظهرت الفتاة أمامي فجأة!\n\n" +
              "لم أتمكن من الهروب...\n\n" +
              "كان اختياري خاطئًا.",

        choices: [
            { text: "العودة إلى الجد", next: "grandpaLoss" }
        ]
    },

    grandpaLoss: {
        id: "grandpaLoss",
        image: "A (2).png",
        title: "نهاية الحكاية",

        text: "الجد: لو اتخذت ذلك القرار، ربما لم أكن هنا لأحكي لكم القصة.\n\n" +
              "الحفيدة: جدي... هل كانت الفتاة حقيقية؟",

        choices: [
            { text: "إعادة اللعبة", next: "a1", reset: true }
        ]
    },

    collectItems: {
        id: "collectItems",
        image: "S4.png",
        title: "الغرفة الرئيسية",
        collect: true,

        text: "إنه المفتاح! وأخيرًا وجدت الكرة...\n" +
              "يجب أن أختار ما سأحمله معي.",

        choices: [
            { text: "غادر الغرفة", next: "corridorCheck" }
        ],

        areas: roomItemAreas
    },

    corridorNoLight: {
        id: "corridorNoLight",
        image: "T.png",
        title: "الممر المظلم",

        text: "لماذا أصبح الممر مظلمًا هكذا؟\n\n" +
              "لحظة... من هناك؟!\n\n" +
              "إنها لوسي! لقد عادت مرة أخرى.\n" +
              "يجب أن أخرج بسرعة!",

        choices: [
            { text: "اركض نحو باب الخروج", next: "lossAttack" }
        ]
    },

    corridorWithLight: {
        id: "corridorWithLight",
        image: "T1.png",
        title: "عودة لوسي",

        text: "يا إلهي! إنها لوسي مرة أخرى!\n\n" +
              "لحظة... لديّ مصباح في حقيبتي.",

        choices: [
            {
                text: "🔦 شغّل المصباح",
                next: "ghostRepelled",
                condition: "hasFlashlight",
                turnOn: true
            },
            {
                text: "اهرب بسرعة",
                next: "lossAttack"
            }
        ]
    },

    ghostRepelled: {
        id: "ghostRepelled",
        image: "T5.png",
        title: "الخوف من الضوء",
        builtInLight: true,

        text: "لقد ابتعدت عني!\n\n" +
              "يبدو أن لوسي تخاف من الضوء...\n\n" +
              "هذه فرصتي الأخيرة، يجب أن أخرج من المنزل الآن!",

        choices: [
            { text: "اتجه نحو باب الخروج", next: "exitDoor" }
        ]
    },

    missingKey: {
        id: "missingKey",
        image: "M.png",
        title: "نسيت المفتاح!",

        text: "لا! الباب لا يزال مقفلًا...\n\n" +
              "لقد نسيت أخذ المفتاح من الغرفة الرئيسية!\n\n" +
              "يجب أن أعود لإحضاره.",

        choices: [
            { text: "العودة لإحضار المفتاح", next: "collectItems" }
        ]
    },


    // ======================================
    // النهاية الأولى - النجاة
    // ======================================

    exitWithBall: {
        id: "exitWithBall",
        image: "T4.png",
        title: "الخروج مع الكرة",
        outside: true,

        text: "أخيرًا! لقد فُتح الباب!\n\n" +
              "لقد نجوت من هذا المنزل وأحضرت الكرة!\n\n" +
              "عليّ العودة إلى أصدقائي الآن.",

        choices: [
            { text: "العودة إلى أصدقائي", next: "happyFriends" }
        ]
    },

    happyFriends: {
        id: "happyFriends",
        image: "U.png",
        title: "العودة إلى الأصدقاء",
        outside: true,

        text: "أيمن: كرتي! لقد أحضرت كرتي!\n\n" +
              "مهند: كنت أعرف أنك ستحضرها!\n\n" +
              "أنا: لو تعلمون ماذا حدث لي داخل ذلك المنزل...",

        choices: [
            { text: "تابع", next: "walkingFriends" }
        ]
    },

    walkingFriends: {
        id: "walkingFriends",
        image: "U1.png",
        title: "العودة إلى اللعب",
        outside: true,

        text: "مهند: هيا بنا لنكمل اللعب!\n\n" +
              "الأصدقاء: هيا، أسرع!\n\n" +
              "أنا: انتظروا لحظة... أشعر بأن هناك من يراقبني.",

        choices: [
            { text: "انظر خلفك", next: "lucyLastLook" }
        ]
    },

    lucyLastLook: {
        id: "lucyLastLook",
        image: "U3.png",
        title: "النهاية الأولى: النجاة",
        outside: true,
        ending: "survival",

        text: "لوسي؟!\n\n" +
              "كانت تقف وحدها أمام باب المنزل، وتنظر إليّ بصمت...\n\n" +
              "لم أعد إلى ذلك المنزل مرة أخرى.\n\n" +
              "لقد نجوت!",

        choices: [
            { text: "نهاية الحكاية", next: "grandpaSurvival" }
        ]
    },

    grandpaSurvival: {
        id: "grandpaSurvival",
        image: "Z.png",
        title: "العودة إلى الحاضر",
        outside: true,

        text: "الجد: وهذه كانت قصتي أنا وتلك الفتاة التي تدعى لوسي... LUCY.\n\n" +
              "مرت سنوات طويلة، لكنني لم أنسَ ما حدث في ذلك المنزل.",

        choices: [
            { text: "تابع", next: "granddaughterQuestion" }
        ]
    },

    granddaughterQuestion: {
        id: "granddaughterQuestion",
        image: "A (2)(1).png",
        title: "سؤال الحفيدة",
        outside: true,

        text: "الحفيدة: جدي، وهل تلك الفتاة ما زالت موجودة؟\n\n" +
              "ابتسم الجد ونظر إليها وقال:\n\n" +
              "من يدري يا صغيرتي أين هي الآن؟",

        choices: [
            { text: "تابع", next: "finalLucy" }
        ]
    },

    finalLucy: {
        id: "finalLucy",
        image: "Z1.png",
        title: "النهاية",
        outside: true,

        text: "بينما كان الجد ينهي حكايته...\n\n" +
              "كان هناك شخص يقف في الظلام خارج المنزل.\n\n" +
              "بعض الحكايات لا تنتهي أبدًا...\n\n" +
              "LUCY",

        choices: [
            { text: "إعادة اللعبة", next: "a1", reset: true }
        ]
    },


    // ======================================
    // النهاية السوداوية
    // ======================================

    exitNoBall: {
        id: "exitNoBall",
        image: "T3.png",
        title: "الخروج من المنزل",
        outside: true,

        text: "أخيرًا... لقد نجحت في الخروج من هذا المنزل المرعب!\n\n" +
              "لكنني لم أحضر الكرة...\n\n" +
              "ماذا سأقول لأصدقائي الآن؟",

        choices: [
            { text: "العودة إلى الأصدقاء", next: "angryFriends" }
        ]
    },

    angryFriends: {
        id: "angryFriends",
        image: "Z3.png",
        title: "غضب الأصدقاء",
        outside: true,

        text: "أيمن: أين كرتي؟!\n\n" +
              "مهند: لقد أفسدت علينا اللعب! لم تحضر الكرة كما وعدتنا!\n\n" +
              "أنا: انتظروا! أرجوكم، اسمعوني... يوجد شبح داخل المنزل!\n\n" +
              "مهند: توقف عن الكذب واختلاق الأعذار!",

        choices: [
            { text: "حاول إقناعهم", next: "friendsAttack" }
        ]
    },

    friendsAttack: {
        id: "friendsAttack",
        image: "Z3.png",
        title: "لم يصدقني أحد",
        outside: true,
        shake: true,

        text: "أنا: أقسم لكم أنني لا أكذب! لقد رأيت فتاة داخل المنزل!\n\n" +
              "الأصدقاء: كفى كذبًا!\n\n" +
              "لم يصدقني أحد، وانهالوا عليّ بالضرب...\n\n" +
              "لم أستطع الدفاع عن نفسي من شدة الخوف والتعب.",

        choices: [
            { text: "تابع", next: "friendsLeave" }
        ]
    },

    friendsLeave: {
        id: "friendsLeave",
        image: "Z4.png",
        title: "وحيدًا أمام المنزل",
        outside: true,

        text: "تركني أصدقائي ورحلوا دون أن ينظروا إليّ...\n\n" +
              "أنا: انتظروا! لا تتركوني هنا!\n\n" +
              "أرجوكم! لا تذهبوا بدوني!\n\n" +
              "فجأة شعرت بأن هناك شخصًا يقف خلفي...",

        choices: [
            { text: "انظر خلفك", next: "lucyWithBall" }
        ]
    },

    lucyWithBall: {
        id: "lucyWithBall",
        image: "Z5.png",
        title: "عودة لوسي",
        outside: true,

        text: "لا... لاااا!\n\n" +
              "إنها هنا! إنها هنا مرة أخرى!\n\n" +
              "كانت لوسي تقف عند باب المنزل وتحمل الكرة بين يديها.\n\n" +
              "أنا: ابتعدي عني! أرجوكِ!\n\n" +
              "فجأة بدأت أشعر بقوة غريبة تسحبني نحو المنزل...",

        choices: [
            { text: "حاول الهروب", next: "lucyPull" }
        ]
    },

    lucyPull: {
        id: "lucyPull",
        image: "Z6.png",
        title: "العودة إلى الجحيم",
        shake: true,

        text: "لاااااا! النجدة!\n\n" +
              "سحبتني لوسي إلى داخل المنزل...\n\n" +
              "حاولت المقاومة، لكنني لم أستطع!\n\n" +
              "أُغلق الباب بقوة أمام عيني.\n\n" +
              "ثم حلّ الصمت...",

        choices: [
            { text: "تابع", next: "darkEnding" }
        ]
    },

    darkEnding: {
        id: "darkEnding",
        image: "ZZ.png",
        title: "النهاية السوداوية",
        outside: true,
        ending: "alone",

        text: "حلّ الليل...\n\n" +
              "لم يعد الطفل إلى منزله في تلك الليلة.\n\n" +
              "وفي صباح اليوم التالي، لم يجد أحد سوى الكرة أمام المنزل المهجور.\n\n" +
              "أما الطفل... فلم يعرف أحد ماذا حدث له.\n\n" +
              "لقد تركه الجميع، لكن لوسي لم تتركه.\n\n" +
              "DARK ENDING",

        choices: [
            { text: "العودة إلى الجد", next: "grandpaDark" }
        ]
    },

    grandpaDark: {
        id: "grandpaDark",
        image: "A (2).png",
        title: "مصير آخر",
        outside: true,

        text: "الحفيدة: جدي! هل حدث ذلك حقًا؟!\n\n" +
              "الجد: لو لم أحضر الكرة في ذلك اليوم، ربما كانت هذه نهايتي.\n\n" +
              "الحفيدة: وهل ما زالت لوسي داخل المنزل؟\n\n" +
              "الجد: من يدري يا صغيرتي...\n\n" +
              "ربما لا تزال تنتظر شخصًا يلعب معها.",

        choices: [
            { text: "إعادة اللعبة", next: "a1", reset: true }
        ]
    },


    // ======================================
    // النهاية الرابعة - السرية
    // ======================================

    secretLucy: {
        id: "secretLucy",
        image: "X.png",
        title: "لقاء غير متوقع",

        text: "لقد فُتح الباب!\n\n" +
              "لوسي: ماذا؟ كيف وصلت إلى هنا بهذه السرعة؟!\n\n" +
              "لوسي: ومن تكون أنت؟ وكيف عرفت اسمي؟\n\n" +
              "أنا: ماذا... كيف تعرفين أنني أعرف اسمك؟",

        choices: [
            { text: "تابع", next: "secretLucyClose" }
        ]
    },

    secretLucyClose: {
        id: "secretLucyClose",
        image: "X1.png",
        title: "هل تريد اللعب معي؟",
        shake: true,

        text: "اقتربت الفتاة مني بسرعة غير طبيعية!\n\n" +
              "أنا: لااا! ابتعدي عني!\n\n" +
              "ابتسمت لوسي وقالت:\n\n" +
              "هل أتيت إلى هنا لكي تلعب معي؟\n\n" +
              "لقد انتظرت طويلًا... طويلًا جدًا.",

        choices: [
            { text: "اهرب بأقصى سرعة!", next: "secretEscape" }
        ]
    },

    secretEscape: {
        id: "secretEscape",
        image: "X2.png",
        title: "الهروب",
        shake: true,

        text: "ركضت بأقصى سرعة ممكنة!\n\n" +
              "أنا: يجب أن أخرج من هذا المكان!\n\n" +
              "لم أجرؤ على النظر خلفي...\n\n" +
              "لكنني كنت أسمع ضحكاتها في الممر.",

        choices: [
            { text: "واصل الركض", next: "secretBlocked" }
        ]
    },

    secretBlocked: {
        id: "secretBlocked",
        image: "X3.png",
        title: "هذا مستحيل!",
        shake: true,

        text: "توقفت فجأة عن الركض!\n\n" +
              "أنا: ماذا؟! كيف ظهرتِ أمامي؟!\n\n" +
              "كنتِ خلفي قبل لحظات!\n\n" +
              "لوسي: لماذا تهرب مني؟\n\n" +
              "ألم تأتِ لكي تلعب معي؟",

        choices: [
            { text: "حاول الابتعاد عنها", next: "secretCaught" }
        ]
    },

    secretCaught: {
        id: "secretCaught",
        image: "X4.png",
        title: "أمسكتك!",
        shake: true,

        text: "اقتربت لوسي مني فجأة ومدّت يديها نحوي!\n\n" +
              "لوسي: أمسكتك!\n\n" +
              "أنا: لااااااا!\n\n" +
              "لوسي: الآن يمكننا اللعب معًا...\n\n" +
              "إلى الأبد.",

        choices: [
            { text: "تابع", next: "secretEnding" }
        ]
    },

    secretEnding: {
        id: "secretEnding",
        image: "X5.png",
        title: "النهاية الرابعة - السرية",
        ending: "secret",
        outside: true,

        text: "لقد اكتشفت النهاية السرية!\n\n" +
              "عرفت اسم لوسي قبل أن تكتشفه داخل المنزل...\n\n" +
              "لكن بعض الأسرار كان من الأفضل ألا تعرفها.\n\n" +
              "SECRET ENDING",

        choices: [
            { text: "العودة إلى الجد", next: "grandpaSecret" }
        ]
    },

    grandpaSecret: {
        id: "grandpaSecret",
        image: "A (2).png",
        title: "سر المنزل المهجور",
        outside: true,

        text: "الحفيدة: جدي... ماذا لو كنت تعرف اسم الفتاة قبل دخول غرفتها؟\n\n" +
              "صمت الجد قليلًا، ثم قال:\n\n" +
              "ربما كنت سأبقى هناك إلى الأبد يا صغيرتي.\n\n" +
              "فبعض الأبواب لا ينبغي فتحها قبل أوانها.",

        choices: [
            { text: "إعادة اللعبة", next: "a1", reset: true }
        ]
    }

};


// ==========================================
// 5. متغيرات اللعبة
// ==========================================

const inventory = {
    key: false,
    flashlight: false,
    ball: false
};

const itemNames = {
    key: "🔑 المفتاح",
    flashlight: "🔦 المصباح",
    ball: "⚽ الكرة"
};

let flashlightOn = false;
let currentScene = "a1";
let timer;
let doorAudio = null;
let showAreas = false;
let measure = false;
let lucySeen = false;
let hasFallen = false;
let lockOpened = false;
let lockTimer;
let notificationTimer;

let scratchProgress = 0;
let scratchUnlocked = false;

let imageFailed = false;
let imageLoading = false;
let imageRequest = 0;

let discovered = new Set();

const validEndings = [
    "survival",
    "loss",
    "alone",
    "secret"
];


// ==========================================
// 6. عناصر HTML
// ==========================================

const $ = id => document.getElementById(id);

const img = $("sceneImage");
const frame = $("frame");
const scratchLayer = $("scratchLayer");
const scratchTextBox = $("scratchText");
const scratchProgressBar = $("scratchProgressBar");


// ==========================================
// 7. قراءة النهايات المحفوظة
// ==========================================

try {

    const saved = JSON.parse(
        localStorage.getItem("hauntedEndings") || "[]"
    );

    if (Array.isArray(saved)) {

        discovered = new Set(
            saved.filter(ending =>
                validEndings.includes(ending)
            )
        );

    }

} catch (error) {

    console.log("تعذر قراءة النهايات");

}


// ==========================================
// 8. تحميل الصور
// ==========================================

const imageAliases = {

    "J.png": [
        "j.png",
        "J (1).png",
        "J (2).png",
        "j (1).png",
        "j (2).png"
    ],

    "A (2)(1).png": [
        "A (2) (1).png",
        "A (2).png"
    ],

    "X5.png": [
        "نهاية سرّية خلف الباب(1).png"
    ]

};


function getImagePaths(fileName) {

    const names = new Set([
        fileName,
        fileName.toLowerCase(),
        fileName.replace(/\.png$/i, ".PNG"),
        fileName.replace(/\.png$/i, "").toUpperCase() + ".png",
        ...(imageAliases[fileName] || [])
    ]);

    const paths = [];

    names.forEach(name => {

        paths.push(name);
        paths.push("images/" + name);

    });

    return paths;

}


function loadSceneImage(fileName) {

    const request = ++imageRequest;

    imageLoading = true;
    imageFailed = false;

    img.hidden = true;

    $("sceneMap").replaceChildren();
    $("debugBoxes").replaceChildren();

    const paths = fileName
        ? getImagePaths(fileName)
        : [];

    let index = 0;

    function tryNextImage() {

        if (request !== imageRequest) return;

        if (index >= paths.length) {

            imageLoading = false;
            imageFailed = true;

            img.hidden = true;
            img.onload = null;
            img.onerror = null;

            img.removeAttribute("src");

            console.error(
                "لم يتم العثور على الصورة:",
                fileName,
                paths
            );

            renderAreas();
            renderChoices();

            return;

        }

        const path = paths[index++];

        const testImage = new Image();

        testImage.onload = () => {

            if (request !== imageRequest) return;

            function finishImage() {

                if (request !== imageRequest) return;
                if (!img.naturalWidth) return;

                imageLoading = false;
                imageFailed = false;

                img.hidden = false;

                img.classList.remove("fade");

                void img.offsetWidth;

                img.classList.add("fade");

                renderAreas();
                renderChoices();

                console.log("تم تحميل الصورة:", path);

            }

            img.onload = finishImage;

            img.onerror = () => {

                if (request !== imageRequest) return;

                tryNextImage();

            };

            img.src = path;

            if (img.complete && img.naturalWidth > 0) {

                finishImage();

            }

        };

        testImage.onerror = () => {

            if (request !== imageRequest) return;

            tryNextImage();

        };

        testImage.src = path;

    }

    tryNextImage();

}


// ==========================================
// 9. تحديد المشهد حسب الاختيارات
// ==========================================

function resolveScene(id) {

    if (id === "rightHall" && lucySeen) {

        return "rightHallReturn";

    }

    if (id === "leftWing" && !hasFallen) {

        return "leftWingFirst";

    }

    if (id === "codeDoorLocked") {

        if (lockOpened) {

            return "ghostGirl";

        }

        if (lucySeen && hasFallen) {

            return "codeDoorReady";

        }

    }

    if (id === "corridorCheck") {

        if (!inventory.flashlight) {

            return "corridorNoLight";

        }

        if (flashlightOn) {

            return "ghostRepelled";

        }

        return "corridorWithLight";

    }

    if (id === "exitDoor") {

        if (!inventory.key) {

            return "missingKey";

        }

        if (inventory.ball) {

            return "exitWithBall";

        }

        return "exitNoBall";

    }

    return id;

}


// ==========================================
// 10. دالة عرض المشاهد
// ==========================================

function showScene(id) {

    id = resolveScene(id);

    const scene = scenes[id];

    if (!scene) {

        console.error("المشهد غير موجود:", id);

        return;

    }

    stopSceneDialogue();

    stopSceneEffects();

    clearTimeout(lockTimer);
    clearTimeout(notificationTimer);

    $("notification").hidden = true;

    currentScene = id;

    imageLoading = true;
    imageFailed = false;

    img.hidden = true;

    if (id === "lucyBlocks") {

        lucySeen = true;

    }

    if (id === "groundInjured") {

        hasFallen = true;

    }

    if (scene.outside || scene.ending === "loss") {

        flashlightOn = false;

    }

    if (doorAudio) {

        doorAudio.close().catch(() => {});
        doorAudio = null;

    }

    $("game").classList.toggle(
        "interactive",
        Boolean(
            scene.areas ||
            scene.scratchNote ||
            scene.lock ||
            id === "afterPaper"
        )
    );

    $("game").classList.toggle(
        "collecting",
        Boolean(scene.collect)
    );

    $("game").classList.toggle(
        "scratching",
        Boolean(scene.scratchNote)
    );

    $("game").classList.toggle(
        "lost",
        scene.ending === "loss"
    );

    $("sceneTitle").textContent = scene.title;

    frame.classList.remove("shake");

    if (scene.shake) {

        void frame.offsetWidth;

        frame.classList.add("shake");

    }

    if (scene.sound === "door") {

        playDoor();

    }

    if (validEndings.includes(scene.ending)) {

        saveEnding(scene.ending);

    }

    $("endingBanner").hidden = !scene.ending;

    $("endingBanner").textContent =
        scene.ending === "loss"
        ? "لقد خسرت!"
        : "";

    setupScratchScene(scene);

    setupLock(scene);

    writeText(scene.text);

    updateInventory();

    renderChoices();

    loadSceneImage(scene.image);

    updateAtmosphere();

    playSceneEffects();

    playSceneDialogue();
    saveProgress();
}


// ==========================================
// 11. حفظ النهايات المكتشفة
// ==========================================

function saveEnding(ending) {

    discovered.add(ending);

    try {

        localStorage.setItem(
            "hauntedEndings",
            JSON.stringify([...discovered])
        );

    } catch (error) {

        console.log("تعذر حفظ النهاية");

    }

}


// ==========================================
// 12. الكتابة التدريجية
// ==========================================

function writeText(text) {

    clearInterval(timer);

    const story = $("storyText");

    story.textContent = "";
    story.scrollTop = 0;

    if (!$("typing").checked) {

        story.textContent = text;

        return;

    }

    const letters = Array.from(text);

    let i = 0;

    timer = setInterval(() => {

        story.textContent += letters[i++] || "";

        story.scrollTop = story.scrollHeight;

        if (i >= letters.length) {

            clearInterval(timer);

        }

    }, 20);

}


$("storyText").onclick = () => {

    clearInterval(timer);

    const scene = scenes[currentScene];

    $("storyText").textContent =
        scene.scratchNote &&
        scratchUnlocked &&
        imageFailed
        ? scene.scratchText
        : scene.text;

    $("storyText").scrollTop = 0;

};


// ==========================================
// 13. شروط الاختيارات
// ==========================================

function allowed(option) {

    if (!option.condition) return true;

    const conditions = {

        hasKey: inventory.key,
        hasBall: inventory.ball,
        hasFlashlight: inventory.flashlight,

        flashlightOn: flashlightOn,

        noKey: !inventory.key,
        noBall: !inventory.ball,
        noFlashlight: !inventory.flashlight,

        lucySeen: lucySeen,
        hasFallen: hasFallen,
        lockOpened: lockOpened

    };

    return conditions[option.condition] === true;

}


// ==========================================
// 14. تنفيذ الاختيارات
// ==========================================

function executeChoice(choice) {

    if (!allowed(choice)) return;

    if (choice.reset) {

        restart();

        return;

    }

    if (choice.turnOn) {

        if (!inventory.flashlight) return;

        flashlightOn = true;

    }

    if (choice.next) {

        showScene(choice.next);

    }

}


function addChoice(text, action) {

    const button = document.createElement("button");

    button.textContent = text;

    button.onclick = action;

    $("choices").append(button);

}


function renderChoices() {

    $("choices").replaceChildren();

    const scene = scenes[currentScene];

    scene.choices.filter(allowed).forEach(choice => {

        addChoice(
            choice.text,
            () => executeChoice(choice)
        );

    });

    if (scene.scratchNote && scratchUnlocked) {

        addChoice(
            scene.scratchNextText || "تابع",
            () => showScene(scene.scratchNextScene)
        );

    }

    if (imageLoading) return;

    if (imageFailed) {

        const shownItems = new Set();

        (scene.areas || []).filter(a =>
            allowed(a) &&
            !(a.item && inventory[a.item])
        ).forEach(a => {

            if (a.item && shownItems.has(a.item)) {

                return;

            }

            if (a.item) {

                shownItems.add(a.item);

            }

            addChoice(
                a.label,
                () => activateArea(a)
            );

        });

        if (scene.scratchNote && !scratchUnlocked) {

            addChoice("قراءة الورقة", () => {

                scratchProgress = 100;

                scratchUnlocked = true;

                scratchLayer.hidden = true;

                clearInterval(timer);

                $("storyText").textContent =
                    scene.scratchText;

                renderChoices();

            });

        }

    }

}


// ==========================================
// 15. حقيبة الأغراض
// ==========================================

function updateInventory() {

    const items = $("items");

    const scene = scenes[currentScene];

    items.replaceChildren();

    const collected = Object.keys(inventory)
        .filter(item => inventory[item]);

    if (collected.length === 0) {

        items.textContent = "الحقيبة فارغة";

    } else {

        collected.forEach(item => {

            const element = document.createElement("div");

            element.className = "inventory-item";

            element.textContent = itemNames[item];

            items.append(element);

        });

    }

    $("flashlightButton").hidden =
        !inventory.flashlight ||
        Boolean(scene.outside) ||
        Boolean(scene.ending) ||
        currentScene === "grandpaLoss" ||
        currentScene === "ghostRepelled";

    $("flashlightButton").textContent =
        flashlightOn
        ? "🔦 إطفاء المصباح"
        : "🔦 تشغيل المصباح";

    $("flashlightEffect").hidden =
        !flashlightOn ||
        Boolean(scene.builtInLight) ||
        Boolean(scene.outside) ||
        Boolean(scene.ending) ||
        currentScene === "grandpaLoss";

    $("endings").textContent =
        `النهايات المكتشفة: ${discovered.size} من 4`;

}


// ==========================================
// 16. جمع الأغراض
// ==========================================

function collectItem(item) {

    if (!Object.hasOwn(inventory, item)) return;

    if (inventory[item]) return;

    inventory[item] = true;
    saveProgress();
    showNotification("حصلت على " + itemNames[item]);

    updateInventory();

    renderChoices();

    renderAreas();

}


// ==========================================
// 17. الإشعارات
// ==========================================

function showNotification(message) {

    clearTimeout(notificationTimer);

    const notification = $("notification");

    notification.textContent = message;

    notification.hidden = false;

    notificationTimer = setTimeout(() => {

        notification.hidden = true;

    }, 2000);

}


// ==========================================
// 18. تشغيل المصباح وإطفاؤه
// ==========================================

$("flashlightButton").onclick = () => {

    if (!inventory.flashlight) return;

    flashlightOn = !flashlightOn;
        saveProgress();
    if (
        currentScene === "corridorWithLight" &&
        flashlightOn
    ) {

        showScene("ghostRepelled");

        return;

    }

    showNotification(
        flashlightOn
        ? "تم تشغيل المصباح"
        : "تم إطفاء المصباح"
    );

    updateInventory();

    renderChoices();

    renderAreas();

};


// ==========================================
// 19. إعادة اللعبة
// ==========================================

function restart() {

    inventory.key = false;

    inventory.flashlight = false;

    inventory.ball = false;

    flashlightOn = false;

    lucySeen = false;

    hasFallen = false;

    lockOpened = false;

    scratchProgress = 0;

    scratchUnlocked = false;

    if (measure) {

        toggleC();

    }

    showScene("a1");

}


$("restart").onclick = restart;


$("typing").onchange = () => {

    const scene = scenes[currentScene];

    writeText(
        scene.scratchNote &&
        scratchUnlocked &&
        imageFailed
        ? scene.scratchText
        : scene.text
    );

};


// ==========================================
// 20. نظام Image Map
// ==========================================

function activateArea(a) {

    if (!allowed(a)) return;

    if (a.item) {

        collectItem(a.item);

    }

    if (a.next) {

        showScene(a.next);

    }

}


function renderAreas() {

    $("sceneMap").replaceChildren();

    $("debugBoxes").replaceChildren();

    if (
        imageLoading ||
        img.hidden ||
        !img.complete ||
        img.naturalWidth === 0
    ) return;

    const width = img.clientWidth;

    const height = img.clientHeight;

    const areas = scenes[currentScene].areas || [];

    areas.filter(a =>
        allowed(a) &&
        !(a.item && inventory[a.item])
    ).forEach(a => {

        const area = document.createElement("area");

        area.shape = "rect";

        area.href = "#";

        area.alt = a.label || "منطقة تفاعلية";

        area.coords = [

            a.x * width / 100,

            a.y * height / 100,

            (a.x + a.w) * width / 100,

            (a.y + a.h) * height / 100

        ].map(Math.round).join(",");

        area.onclick = event => {

            event.preventDefault();

            if (measure) return;

            activateArea(a);

        };

        $("sceneMap").append(area);

        if (showAreas) {

            const box = document.createElement("div");

            box.className = "debug-box";

            box.style.left = a.x + "%";

            box.style.top = a.y + "%";

            box.style.width = a.w + "%";

            box.style.height = a.h + "%";

            $("debugBoxes").append(box);

        }

    });

}


// ==========================================
// 21. زر H
// ==========================================

function toggleH() {

    showAreas = !showAreas;

    $("debugH").setAttribute(
        "aria-pressed",
        showAreas
    );

    renderAreas();

}

$("debugH").onclick = toggleH;


// ==========================================
// 22. زر C
// ==========================================

function toggleC() {

    measure = !measure;

    $("measureLayer").hidden = !measure;

    $("debugC").setAttribute(
        "aria-pressed",
        measure
    );

    $("coords").textContent =
        measure ? "Click image" : "";

}

$("debugC").onclick = toggleC;


$("measureLayer").onclick = event => {

    if (!measure || img.hidden) return;

    const rect = img.getBoundingClientRect();

    const x =
        (event.clientX - rect.left) /
        rect.width * 100;

    const y =
        (event.clientY - rect.top) /
        rect.height * 100;

    if (
        x < 0 ||
        x > 100 ||
        y < 0 ||
        y > 100
    ) return;

    $("coords").textContent =
        `X: ${x.toFixed(1)}% | Y: ${y.toFixed(1)}%`;

};


document.addEventListener("keydown", event => {

    if (
        event.repeat ||
        /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)
    ) return;

    if (event.key.toLowerCase() === "h") {

        toggleH();

    }

    if (event.key.toLowerCase() === "c") {

        toggleC();

    }

});


window.addEventListener("resize", renderAreas);


// ==========================================
// 23. مسح الورقة القديمة
// ==========================================

function setupScratchScene(scene) {

    scratchLayer.hidden = true;

    scratchTextBox.textContent = "";

    scratchTextBox.style.opacity = 0;

    scratchProgressBar.style.width = "0%";

    scratchProgress = 0;

    scratchUnlocked = false;

    $("scratchHint").hidden = false;

    $("scratchProgressWrap").hidden = false;

    if (scene.id === "afterPaper") {

        scratchLayer.hidden = false;

        scratchTextBox.textContent =
            scenes.paperHold.scratchText;

        scratchTextBox.style.opacity = 1;

        $("scratchHint").hidden = true;

        $("scratchProgressWrap").hidden = true;

        return;

    }

    if (!scene.scratchNote) return;

    scratchLayer.hidden = false;

    scratchTextBox.textContent = scene.scratchText;

}


frame.addEventListener("pointermove", event => {

    const scene = scenes[currentScene];

    if (
        !scene.scratchNote ||
        scratchUnlocked ||
        measure ||
        img.hidden
    ) return;

    const rect = img.getBoundingClientRect();

    const x =
        (event.clientX - rect.left) /
        rect.width * 100;

    const y =
        (event.clientY - rect.top) /
        rect.height * 100;

    const insidePaper =
        x >= 32 && x <= 68 &&
        y >= 24 && y <= 70;

    if (!insidePaper) return;

    scratchProgress += 0.3;

    if (scratchProgress > 100) {

        scratchProgress = 100;

    }

    scratchTextBox.style.opacity =
        scratchProgress / 100;

    scratchProgressBar.style.width =
        scratchProgress + "%";

    if (scratchProgress >= 100) {

        scratchUnlocked = true;

        $("scratchHint").hidden = true;

        $("scratchProgressWrap").hidden = true;

        renderChoices();

    }

});


// ==========================================
// 24. لغز القفل
// ==========================================

const letterGroups = [

    ["L", "A", "M", "R", "S", "T"],

    ["U", "O", "E", "N", "A", "I"],

    ["C", "K", "D", "B", "G", "P"],

    ["Y", "X", "H", "N", "W", "Z"]

];


function shuffleLetters(letters) {

    const array = [...letters];

    for (let i = array.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] =
            [array[j], array[i]];

    }

    return array;

}


function setupLock(scene) {

    const panel = $("lockPanel");

    const container = $("letterSelects");

    const message = $("lockMessage");

    panel.hidden = true;

    container.replaceChildren();

    message.textContent = "";

    message.className = "";

    $("unlockButton").disabled = true;

    if (!scene.lock) return;

    panel.hidden = false;

    letterGroups.forEach((letters, index) => {

        const select = document.createElement("select");

        select.className = "letter-select";

        select.id = "letter" + index;

        select.setAttribute(
            "aria-label",
            `الحرف ${index + 1}`
        );

        const empty = document.createElement("option");

        empty.value = "";

        empty.textContent = "?";

        empty.disabled = true;

        empty.selected = true;

        select.append(empty);

        shuffleLetters(letters).forEach(letter => {

            const option = document.createElement("option");

            option.value = letter;

            option.textContent = letter;

            select.append(option);

        });

        select.onchange = () => {

            message.textContent = "";

            message.className = "";

            const selects =
                container.querySelectorAll("select");

            $("unlockButton").disabled =
                !Array.from(selects).every(
                    item => item.value !== ""
                );

        };

        container.append(select);

    });

}


// ==========================================
// 25. التحقق من كلمة المرور
// ==========================================

$("unlockButton").onclick = () => {

    if (!scenes[currentScene].lock) return;

    const selects = document.querySelectorAll(
        "#letterSelects select"
    );

    const password = Array.from(selects)
        .map(select => select.value)
        .join("");

    const message = $("lockMessage");

    if (password.length !== 4) {

        message.textContent =
            "يجب اختيار أربعة أحرف!";

        message.className = "error";

        return;

    }


    // النهاية السرية

    if (
        password === "LUCY" &&
        currentScene === "codeDoorLocked" &&
        !lucySeen &&
        !hasFallen
    ) {

        lockOpened = true;

        message.textContent =
            "الرمز صحيح... لقد فُتح الباب!";

        message.className = "success";

        $("unlockButton").disabled = true;

        selects.forEach(select => {

            select.disabled = true;

        });

        lockTimer = setTimeout(() => {

            showScene("secretLucy");

        }, 1000);

        return;

    }


    // المسار الطبيعي

    if (!lucySeen || !hasFallen) {

        message.textContent =
            "عليّ البحث في الجناح الآخر أولًا.";

        message.className = "error";

        return;

    }

    if (password === "LUCY") {

        lockOpened = true;

        message.textContent =
            "الرمز صحيح... لقد فُتح الباب!";

        message.className = "success";

        $("unlockButton").disabled = true;

        selects.forEach(select => {

            select.disabled = true;

        });

        lockTimer = setTimeout(() => {

            showScene("ghostGirl");

        }, 1000);

    } else {

        message.textContent =
            "الاسم غير صحيح! حاول تذكّر المكعبات.";

        message.className = "error";

        const panel = $("lockPanel");

        panel.classList.remove("shake");

        void panel.offsetWidth;

        panel.classList.add("shake");

    }

};


// ==========================================
// 26. المؤثرات الصوتية والموسيقى
// ==========================================

const houseSounds = {

    kick: new Audio(
        "sounds/261267__musita182__soccer-kick.wav"
    ),

    wind: new Audio(
        "sounds/331892__squashy555__wind-whistling-spooky-haunted-howling.wav"
    ),

    introMusic: new Audio(
        "sounds/403968__setuniman__childhood-1p63.wav"
    ),

    close: new Audio(
        "sounds/444409__mootmcnoodles__wood-door-slam.wav"
    ),

    locked: new Audio(
        "sounds/513392__shelbyshark__rattling-locked-door.wav"
    ),

    fear: new Audio(
        "sounds/554307__casiba842__scared-male-heavy-breathing.wav"
    ),

    wood: new Audio(
        "sounds/624150__markdalderup__snapped-wood.wav"
    ),

    laugh: new Audio(
        "sounds/652992__ienba__creepy-girl-laugh.wav"
    ),

    puzzleMusic: new Audio(
        "sounds/667735__theojt__mysterious-ambiance-music.wav"
    ),

    birds: new Audio(
        "sounds/733732__simonus18__birds-chirping-on-the-country-field-at-dusk-in-march-light.wav"
    ),

    fall: new Audio(
        "sounds/734629__vrymaa__body-fall-heavy-dangerous.wav"
    ),

    unlock: new Audio(
        "sounds/830814__soparnik__door-unlock.wav"
    ),

    scream: new Audio(
        "sounds/845164__danjfilms__woman-screaming.wav"
    ),

    glass: new Audio(
        "sounds/848282__elevatorfan2020__glass-break-10.wav"
    )

};


// ==========================================
// 27. مستويات الأصوات
// ==========================================

houseSounds.kick.volume = 0.80;

houseSounds.wind.volume = 0.20;

houseSounds.introMusic.volume = 0.30;

houseSounds.close.volume = 0.75;

houseSounds.locked.volume = 0.70;

houseSounds.fear.volume = 0.40;

houseSounds.wood.volume = 0.85;

houseSounds.laugh.volume = 0.65;

houseSounds.puzzleMusic.volume = 0.30;

houseSounds.birds.volume = 0.35;

houseSounds.fall.volume = 0.80;

houseSounds.unlock.volume = 0.75;

houseSounds.scream.volume = 0.65;

houseSounds.glass.volume = 0.85;


// ==========================================
// 28. الأصوات المستمرة
// ==========================================

houseSounds.introMusic.loop = true;

houseSounds.puzzleMusic.loop = true;

houseSounds.wind.loop = true;

houseSounds.birds.loop = true;

houseSounds.fear.loop = true;


Object.entries(houseSounds).forEach(([name, audio]) => {

    audio.preload = "auto";

    audio.addEventListener("error", function () {

        console.warn(
            "تعذر تحميل الملف الصوتي:",
            name,
            audio.src
        );

    });

});


// ==========================================
// 29. متغيرات نظام الصوت
// ==========================================

let houseSoundMuted = false;

let puzzleMusicActive = false;


// ==========================================
// 30. تشغيل الصوت
// ==========================================

function playHouseSound(name) {

    if (houseSoundMuted) return;

    const audio = houseSounds[name];

    if (!audio) return;

    if (audio.loop && !audio.paused) {

        return;

    }

    audio.currentTime = 0;

    audio.play().catch(error => {

        console.warn(
            "تعذر تشغيل الصوت:",
            name,
            error
        );

    });

}


// ==========================================
// 31. إيقاف صوت معين
// ==========================================

function stopHouseSound(name) {

    const audio = houseSounds[name];

    if (!audio) return;

    audio.pause();

    audio.currentTime = 0;

}


// ==========================================
// 32. إيقاف جميع الأصوات
// ==========================================

function stopAllHouseSounds() {

    Object.keys(houseSounds).forEach(name => {

        stopHouseSound(name);

    });

}


// ==========================================
// 33. التحكم في الصوت حسب الشرط
// ==========================================

function controlHouseSound(name, condition) {

    if (condition && !houseSoundMuted) {

        playHouseSound(name);

    } else {

        stopHouseSound(name);

    }

}


// ==========================================
// 34. المشاهد الخارجية
// ==========================================

const outsideScenes = [

    "a1",
    "a2",
    "a3",
    "kick",
    "a4",
    "a5",
    "a6",
    "a7",
    "refuse",

    "exitWithBall",
    "exitNoBall",

    "happyFriends",
    "walkingFriends",
    "lucyLastLook",
    "grandpaSurvival",
    "granddaughterQuestion",
    "finalLucy",

    "angryFriends",
    "friendsAttack",
    "friendsLeave",
    "lucyWithBall",
    "darkEnding",
    "grandpaDark",

    "grandpaLoss",
    "secretEnding",
    "grandpaSecret"

];


// ==========================================
// 35. معرفة هل اللاعب داخل المنزل
// ==========================================

function isInsideHouse() {

    const scene = scenes[currentScene];

    if (!scene) return false;

    if (outsideScenes.includes(currentScene)) {

        return false;

    }

    if (scene.outside || scene.ending) {

        return false;

    }

    return true;

}


// ==========================================
// 36. مشاهد أنفاس الخوف
// ==========================================

const fearSoundScenes = [

    "a7",
    "a8",
    "rightHall",
    "floorCollapse",
    "groundInjured",
    "mainDoorClosed",
    "paperHold",
    "afterPaper",
    "ghostGirl",
    "girlHello",
    "girlCallLucy",
    "corridorNoLight",
    "corridorWithLight",
    "lossAttack",
    "friendsLeave",
    "lucyWithBall",
    "lucyPull",
    "secretLucy",
    "secretLucyClose",
    "secretEscape",
    "secretBlocked",
    "secretCaught"

];


// ==========================================
// 37. مشاهد الأبواب المقفلة
// ==========================================

const lockedSoundScenes = [

    "rightDoorLocked",
    "leftDoorLocked",
    "mainDoorClosed",
    "missingKey"

];


// ==========================================
// 38. مشاهد فتح القفل
// ==========================================

const unlockSoundScenes = [

    "ghostGirl",
    "secretLucy",
    "exitWithBall",
    "exitNoBall"

];


// ==========================================
// 39. مشاهد ضحكة لوسي
// ==========================================

const laughSoundScenes = [

    "lucyWithBall",
    "lucyPull"

];


// ==========================================
// 40. مشاهد الموسيقى الهادئة
// ==========================================

const introMusicScenes = [

    "a1",
    "a2",
    "happyFriends",
    "walkingFriends",
    "lucyLastLook",
    "grandpaSurvival",
    "granddaughterQuestion"

];


// ==========================================
// 41. مشاهد الموسيقى الغامضة
// ==========================================

const darkMusicScenes = [

    "lossAttack",
    "grandpaLoss",
    "angryFriends",
    "friendsAttack",
    "friendsLeave",
    "lucyWithBall",
    "lucyPull",
    "darkEnding",
    "grandpaDark",
    "secretEnding",
    "grandpaSecret",
    "finalLucy"

];


// ==========================================
// 42. تحديث الموسيقى
// ==========================================

function updateStoryMusic() {

    if (currentScene === "a1") {

        puzzleMusicActive = false;

    }

    if (
        currentScene === "ghostGirl" ||
        currentScene === "secretLucy"
    ) {

        puzzleMusicActive = true;

    }

    if (
        currentScene === "exitWithBall" ||
        currentScene === "exitNoBall" ||
        currentScene === "lossAttack" ||
        currentScene === "secretEnding"
    ) {

        puzzleMusicActive = false;

    }

    const introActive =
        introMusicScenes.includes(currentScene);

    const mysteriousActive =
        puzzleMusicActive ||
        darkMusicScenes.includes(currentScene);

    controlHouseSound(
        "introMusic",
        introActive
    );

    controlHouseSound(
        "puzzleMusic",
        mysteriousActive && !introActive
    );

}


// ==========================================
// 43. تحديث الأصوات المستمرة
// ==========================================

function updateAtmosphere() {

    controlHouseSound(
        "wind",
        isInsideHouse()
    );

    controlHouseSound(
        "birds",
        currentScene === "a3" ||
        currentScene === "kick"
    );

    controlHouseSound(
        "fear",
        fearSoundScenes.includes(currentScene)
    );

    updateStoryMusic();

}


// ==========================================
// 44. صوت إغلاق الباب
// ==========================================

function playDoor() {

    playHouseSound("close");

}


// ==========================================
// 45. إيقاف المؤثرات السابقة
// ==========================================

function stopSceneEffects() {

    [

        "kick",
        "glass",
        "close",
        "locked",
        "unlock",
        "wood",
        "fall",
        "scream",
        "laugh"

    ].forEach(name => {

        stopHouseSound(name);

    });

}


// ==========================================
// 46. المؤثرات الخاصة بكل مشهد
// ==========================================

function playSceneEffects() {

    // ركلة الكرة

    if (currentScene === "kick") {

        playHouseSound("kick");

    }


    // تحطم الزجاج

    if (currentScene === "a4") {

        playHouseSound("glass");

    }


    // الأبواب المقفلة

    if (lockedSoundScenes.includes(currentScene)) {

        playHouseSound("locked");

    }


    // فتح القفل

    if (unlockSoundScenes.includes(currentScene)) {

        playHouseSound("unlock");

    }


    // انهيار الأرضية

    if (currentScene === "floorCollapse") {

        playHouseSound("wood");

    }


    // السقوط

    if (currentScene === "groundInjured") {

        playHouseSound("fall");

    }


    // صرخة لوسي القديمة

    if (currentScene === "lossAttack") {

        playHouseSound("scream");

    }


    // ضحكة لوسي

    if (laughSoundScenes.includes(currentScene)) {

        playHouseSound("laugh");

    }

}


// ==========================================
// 47. زر تشغيل وإيقاف الصوت
// ==========================================

const houseSoundButton =
    document.createElement("button");

houseSoundButton.id = "houseSoundButton";

houseSoundButton.textContent = "🔊 الصوت يعمل";

document.querySelector("footer")
    .append(houseSoundButton);


// ==========================================
// 48. مسار أصوات الشخصيات
// ==========================================

const dialogueFolder = "sounds/";


// ==========================================
// 49. ربط جميع أصوات الشخصيات بالمشاهد
// ==========================================

const sceneDialogues = {


    // بداية الحكاية

    a1: [

        "granddaughter_01",
        "grandfather_laugh",
        "grandfather_01"

    ],

    a2: ["grandfather_02"],


    // ملعب كرة القدم

    a3: ["player_01"],

    kick: [

        "player_02",
        "mohannad_01"

    ],

    a4: ["player_03"],

    a5: [

        "ayman_cry",
        "mohannad_02",
        "player_04"

    ],

    a6: [

        "mohannad_03",
        "player_05",
        "friends_01"

    ],

    a7: ["player_06"],

    refuse: ["player_07"],


    // دخول المنزل

    a8: [

        "player_08",
        "player_09",
        "player_10"

    ],

    rightHall: ["player_11"],

    rightDoorLocked: ["player_12"],

    girlRoom: ["player_13"],

    lucyBlocks: ["player_14"],

    rightHallReturn: ["player_15"],


    // انهيار الأرضية

    floorCollapse: ["player_16"],

    groundInjured: ["player_17"],

    mainDoorClosed: ["player_18"],

    groundLeftNothing: ["player_19"],

    tableView: ["player_20"],

    tableClose: ["player_21"],

    paperHold: ["player_22"],

    afterPaper: ["player_23"],

    groundCenter: ["player_24"],


    // الجناح الأيسر

    leftWingFirst: ["player_25"],

    leftWing: ["player_26"],

    leftDoorLocked: ["player_27"],

    codeDoorLocked: ["player_28"],

    codeDoorReady: ["player_29"],


    // ظهور لوسي

    ghostGirl: ["player_30"],

    girlHello: [

        "player_31",
        "player_32",
        "lucy_scream"

    ],

    girlCallLucy: [

        "player_33",
        "player_34"

    ],


    // نهاية الخسارة

    lossAttack: ["player_35"],

    grandpaLoss: [

        "grandfather_03",
        "granddaughter_02"

    ],


    // جمع الأغراض - بدون صوت

    collectItems: [],


    // الممر المظلم

    corridorNoLight: ["player_37"],

    corridorWithLight: ["player_38"],

    ghostRepelled: ["player_39"],

    missingKey: ["player_40"],


    // الخروج من المنزل

    exitNoBall: ["player_41"],

    exitWithBall: ["player_42"],


    // ======================================
    // أصوات النهاية السرية
    // ======================================

    secretLucy: [

        "lucy_01",
        "player_43"

    ],

    secretLucyClose: [

        "player_44",
        "lucy_02"

    ],

    secretEscape: [

        "player_45",
        "lucy_laugh"

    ],

    secretBlocked: [

        "player_46",
        "lucy_03"

    ],

    secretCaught: [

        "lucy_04",
        "player_47",
        "lucy_05"

    ],

    secretEnding: [],

        grandpaSecret: [

        "granddaughter_04",
        "grandfather_06",
        "grandfather_07"

    ],


    // ======================================
    // أصوات النهاية السوداوية
    // ======================================

    angryFriends: [

        "ayman_01",
        "mohannad_04",
        "player_48",
        "mohannad_05"

    ],

    friendsAttack: [

        "player_49",
        "friends_02"

    ],

    friendsLeave: [

        "player_50"

    ],

    lucyWithBall: [

        "player_51"

    ],

    lucyPull: [

        "player_52"

    ],

    darkEnding: [

        "dark_ending_01"

    ],

    grandpaDark: [],


    // ======================================
    // أصوات نهاية النجاة مع الكرة
    // ======================================

    happyFriends: [

        "ayman_02",
        "mohannad_06",
        "player_53"

    ],

    walkingFriends: [

        "mohannad_07",
        "friends_03",
        "player_54"

    ],

    lucyLastLook: [

        "player_55"

    ],

    grandpaSurvival: [

        "grandfather_04"

    ],

    granddaughterQuestion: [

        "granddaughter_03",
        "grandfather_05"

    ],

    finalLucy: [

        "final_ending_01"

    ]

};


// ==========================================
// 50. متغيرات تشغيل الحوارات
// ==========================================

const dialogueAudio = new Audio();

dialogueAudio.preload = "auto";

dialogueAudio.volume = 0.95;

let dialogueQueue = [];

let dialogueIndex = 0;

let dialogueGeneration = 0;

let dialoguePending = false;

let dialogueGapTimer = null;


// ==========================================
// 51. حفظ مستويات الموسيقى الأصلية
// ==========================================

const dialogueBackgroundVolumes = {};

[

    "introMusic",
    "puzzleMusic",
    "wind",
    "fear",
    "birds"

].forEach(name => {

    if (houseSounds[name]) {

        dialogueBackgroundVolumes[name] =
            houseSounds[name].volume;

    }

});


// ==========================================
// 52. خفض الموسيقى أثناء الحوار
// ==========================================

function setDialogueDucking(active) {

    Object.entries(
        dialogueBackgroundVolumes

    ).forEach(([name, volume]) => {

        houseSounds[name].volume =
            active ? volume * 0.28 : volume;

    });

}


// ==========================================
// 53. إيقاف الحوار الحالي
// ==========================================

function stopSceneDialogue() {

    dialogueGeneration++;

    clearTimeout(dialogueGapTimer);

    dialogueGapTimer = null;

    dialoguePending = false;

    dialogueQueue = [];

    dialogueIndex = 0;

    dialogueAudio.onended = null;

    dialogueAudio.onerror = null;

    dialogueAudio.pause();

    dialogueAudio.removeAttribute("src");

    dialogueAudio.load();

    setDialogueDucking(false);

}


// ==========================================
// 54. تشغيل المقاطع بالتتابع
// ==========================================

function nextDialogueClip(generation) {

    if (
        generation !== dialogueGeneration ||
        houseSoundMuted
    ) {

        return;

    }

    if (dialogueIndex >= dialogueQueue.length) {

        stopSceneDialogue();

        return;

    }

    const name = dialogueQueue[dialogueIndex];

    let finished = false;


    // عند انتهاء المقطع

    function finishClip() {

        if (
            finished ||
            generation !== dialogueGeneration
        ) {

            return;

        }

        finished = true;

        dialoguePending = false;

        dialogueAudio.onended = null;

        dialogueAudio.onerror = null;


        // إغلاق الباب بعد صرخة البطل

        if (
            currentScene === "lucyPull" &&
            name === "player_52"
        ) {

            stopHouseSound("laugh");

            playHouseSound("close");

        }

        dialogueIndex++;

        dialogueGapTimer = setTimeout(() => {

            nextDialogueClip(generation);

        }, 240);

    }


    // الانتقال للمقطع التالي

    dialogueAudio.onended = finishClip;


    // تجاوز الملفات الصوتية المفقودة

    dialogueAudio.onerror = () => {

        console.warn(
            "تعذر تحميل الحوار:",
            name
        );

        finishClip();

    };


    // مسار الملف

    dialogueAudio.src =
        dialogueFolder + name + ".mp3";


    // مستوى صوت الشخصية

    dialogueAudio.volume = (

        name === "lucy_laugh" ||

        name === "lucy_scream"

    ) ? 0.75 : 0.95;


    // خفض الموسيقى

    setDialogueDucking(true);


    // تشغيل المقطع

    dialogueAudio.play().then(() => {

        if (
            generation !== dialogueGeneration ||
            finished
        ) {

            return;

        }

        dialoguePending = false;

    }).catch(error => {

        if (
            generation !== dialogueGeneration ||
            finished
        ) {

            return;

        }

        if (error.name === "NotAllowedError") {

            dialoguePending = true;

            setDialogueDucking(false);

        } else {

            console.warn(
                "تعذر تشغيل الحوار:",
                name,
                error
            );

            finishClip();

        }

    });

}


// ==========================================
// 55. تشغيل حوار المشهد الحالي
// ==========================================

function playSceneDialogue() {

    stopSceneDialogue();

    if (houseSoundMuted) return;

    dialogueQueue = (

        sceneDialogues[currentScene] || []

    ).slice();

    if (!dialogueQueue.length) return;

    nextDialogueClip(dialogueGeneration);

}


// ==========================================
// 56. استكمال الحوار بعد أول نقرة
// ==========================================

function resumePendingDialogue() {

    if (
        !dialoguePending ||
        houseSoundMuted
    ) {

        return;

    }

    const generation = dialogueGeneration;

    const index = dialogueIndex;

    dialoguePending = false;

    setDialogueDucking(true);

    dialogueAudio.play().catch(error => {

        if (
            generation !== dialogueGeneration ||
            index !== dialogueIndex
        ) {

            return;

        }

        if (error.name === "NotAllowedError") {

            dialoguePending = true;

            setDialogueDucking(false);

        } else if (dialogueAudio.onerror) {

            dialogueAudio.onerror();

        }

    });

}


// ==========================================
// 57. السماح بتشغيل الأصوات
// ==========================================

document.addEventListener(

    "click",

    resumePendingDialogue,

    true

);


document.addEventListener(

    "keydown",

    resumePendingDialogue,

    true

);


document.addEventListener(

    "click",

    function () {

        updateAtmosphere();

    },

    {

        once: true,

        capture: true

    }

);


// ==========================================
// 58. التحكم في زر الصوت
// ==========================================

houseSoundButton.onclick = function () {

    houseSoundMuted = !houseSoundMuted;

    if (houseSoundMuted) {

        stopAllHouseSounds();

        stopSceneDialogue();

        houseSoundButton.textContent =
            "🔇 الصوت مغلق";

    } else {

        houseSoundButton.textContent =
            "🔊 الصوت يعمل";

        updateAtmosphere();

        playSceneDialogue();

    }

};


// ==========================================
// 59. تشغيل اللعبة
// ==========================================

const SAVE_KEY = "hauntedProgress";

// مشاهد ما بعد النهاية: لا يُحفظ التقدم فيها
const noSaveScenes = [
    "grandpaLoss",
    "grandpaSurvival",
    "granddaughterQuestion",
    "finalLucy",
    "grandpaDark",
    "grandpaSecret"
];


function clearProgress() {

    try {
        localStorage.removeItem(SAVE_KEY);
    } catch (error) {
        console.log("تعذر حذف التقدم");
    }

}


function saveProgress() {

    const scene = scenes[currentScene];

    if (!scene) return;

    // عند الوصول لنهاية يُمسح التقدم وتبقى النهايات المكتشفة
    if (scene.ending || noSaveScenes.includes(currentScene)) {

        clearProgress();

        return;

    }

    try {

        localStorage.setItem(SAVE_KEY, JSON.stringify({

            scene: currentScene,

            inventory: {
                key: inventory.key,
                flashlight: inventory.flashlight,
                ball: inventory.ball
            },

            flashlightOn: flashlightOn,
            lucySeen: lucySeen,
            hasFallen: hasFallen,
            lockOpened: lockOpened,
            puzzleMusicActive: puzzleMusicActive

        }));

    } catch (error) {

        console.log("تعذر حفظ التقدم");

    }

}


function loadProgress() {

    try {

        const data = JSON.parse(localStorage.getItem(SAVE_KEY));

        if (!data || !scenes[data.scene]) return null;

        return data;

    } catch (error) {

        return null;

    }

}


function updateIntro() {

    $("introEndings").textContent =
        `النهايات المكتشفة: ${discovered.size} من 4`;

    $("continueButton").hidden = !loadProgress();

}


function showIntro() {

    clearInterval(timer);
    clearTimeout(lockTimer);
    clearTimeout(notificationTimer);

    $("notification").hidden = true;

    stopSceneDialogue();
    stopAllHouseSounds();

    updateIntro();

    $("introScreen").hidden = false;

    (
        $("continueButton").hidden
        ? $("startButton")
        : $("continueButton")
    ).focus();

}


$("startButton").onclick = () => {

    if (
        loadProgress() &&
        !confirm("يوجد تقدم محفوظ وسيتم حذفه عند بدء لعبة جديدة. هل تريد المتابعة؟")
    ) return;

    $("introScreen").hidden = true;

    restart();

};


$("continueButton").onclick = () => {

    const data = loadProgress();

    if (!data) {

        updateIntro();

        return;

    }

    $("introScreen").hidden = true;

    const saved = data.inventory || {};

    inventory.key = Boolean(saved.key);
    inventory.flashlight = Boolean(saved.flashlight);
    inventory.ball = Boolean(saved.ball);

    flashlightOn = Boolean(data.flashlightOn);
    lucySeen = Boolean(data.lucySeen);
    hasFallen = Boolean(data.hasFallen);
    lockOpened = Boolean(data.lockOpened);
    puzzleMusicActive = Boolean(data.puzzleMusicActive);

    if (measure) toggleC();

    showScene(data.scene);

};


$("menuButton").onclick = showIntro;

// ==========================================
// تحميل كل الملفات قبل البدء
// ==========================================

function collectAssets() {

    const images = new Set();
    const audios = new Set();

    // الصور
    Object.values(scenes).forEach(scene => {
        if (scene.image) images.add(scene.image);
    });

    // الحوارات
    Object.values(sceneDialogues).forEach(list => {
        list.forEach(name => {
            audios.add(dialogueFolder + name + ".mp3");
        });
    });

    // المؤثرات والموسيقى
    Object.values(houseSounds).forEach(audio => {
        audios.add(audio.getAttribute("src") || audio.src);
    });

    return {
        images: [...images],
        audios: [...audios]
    };

}


function loadImageFile(fileName) {

    return new Promise(resolve => {

        const paths = getImagePaths(fileName);

        let i = 0;

        function tryNext() {

            if (i >= paths.length) {
                resolve();
                return;
            }

            const test = new Image();

            test.onload = () => resolve();
            test.onerror = tryNext;

            test.src = paths[i++];

        }

        tryNext();

    });

}


function loadAudioFile(path) {

    return fetch(path)
        .then(response => response.blob())
        .catch(() => {});

}

function preloadEverything() {

    const { images, audios } = collectAssets();

    const total = images.length;

    let done = 0;
    let next = 0;

    const PARALLEL = 6;

    function update() {

        done++;

        const percent = Math.round(done / total * 100);

        $("loadingFill").style.width = percent + "%";

        $("loadingText").textContent =
            `جارٍ تحميل الصور... ${percent}%`;

        if (done >= total) finish();

    }

    function finish() {

        $("loadingText").textContent = "اللعبة جاهزة!";

        $("startButton").disabled = false;

        $("continueButton").disabled = false;

        setTimeout(() => {
            $("loadingBox").hidden = true;
        }, 800);

        // بعد الصور: الأصوات في الخلفية
        preloadAudioInBackground(audios);

    }

    function worker() {

        if (next >= total) return;

        const name = images[next++];

        loadImageFile(name).then(() => {
            update();
            worker();
        });

    }

    if (total === 0) {
        finish();
        return;
    }

    for (let i = 0; i < PARALLEL; i++) worker();

}


function preloadAudioInBackground(audios) {

    let next = 0;

    const PARALLEL = 3;

    function worker() {

        if (next >= audios.length) return;

        const path = audios[next++];

        fetch(path)
            .then(response => response.blob())
            .catch(() => {})
            .then(worker);

    }

    for (let i = 0; i < PARALLEL; i++) worker();

}

showIntro();


// ==========================================
// نهاية الكود الكامل
// HauntedHouse
// ==========================================
// تحديث مناطق الضغط عند تغيير أبعاد الصورة

if ("ResizeObserver" in window) {

    const responsiveImageObserver =
        new ResizeObserver(() => {

            requestAnimationFrame(renderAreas);

        });

    responsiveImageObserver.observe(
        document.getElementById("sceneImage")
    );

}