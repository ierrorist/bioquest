import { Course } from '../types/bioquest';

export const COURSES: Course[] = [
  {
    id: 'cell-biology',
    title: {
      en: 'Cell Biology',
      fa: 'زیست‌شناسی سلولی',
    },
    subtitle: {
      en: 'Membranes, bioenergetics & organelle kinetics',
      fa: 'غشاهای زیستی، انرژی سلولی و اندامک‌ها',
    },
    description: {
      en: 'Explore phospholipid bilayer dynamics, chemiosmotic ATP synthesis, and intracellular protein sorting at olympiad depth.',
      fa: 'دینامیک دولایه فسفولیپیدی، سنتز ATP با مکانیسم شیمیواسمزی و مسیرهای انتقال پروتئین را در سطح المپیاد بیاموزید.',
    },
    imagePath: './src/assets/images/course_cell_biology_1796245648517.jpg',
    accentLabel: {
      en: 'Molecular & Cellular',
      fa: 'سلولی و مولکولی',
    },
    audiences: ['olympiad', 'medical'],
    lessons: [
      {
        id: 'cell-1',
        courseId: 'cell-biology',
        order: 1,
        title: {
          en: 'Membrane Fluidity & Transport',
          fa: 'سیالیت غشا و انتقال مواد',
        },
        subtitle: {
          en: 'Cholesterol buffering and Na+/K+ ATPase stoichiometry',
          fa: 'تنظیم سیالیت با کلسترول و پمپ سدیم-پتاسیم',
        },
        durationMinutes: 6,
        olympiadLevel: {
          en: 'Foundational IBO',
          fa: 'مبانی المپیاد',
        },
        xpReward: 35,
        steps: [
          {
            id: 'cell-1-c1',
            kind: 'concept',
            title: {
              en: 'Dual Role of Cholesterol in Lipid Bilayers',
              fa: 'نقش دوگانه کلسترول در دولایه فسفولیپیدی',
            },
            body: {
              en: 'Cholesterol inserts between phospholipid acyl tails via its planar steroid ring. At high physiological temperatures, it restricts lateral phospholipid motion (decreasing fluidity); at low temperatures, it prevents tight crystalline packing of saturated tails (maintaining fluidity).',
              fa: 'کلسترول با حلقه استروئیدی مسطح خود میان زنجیره‌های اسید چرب فسفولیپیدها قرار می‌گیرد. در دماهای بالا حرکت جانبی فسفولیپیدها را محدود کرده و سیالیت را کاهش می‌دهد؛ اما در دماهای پایین از فشرده‌شدن بلوری زنجیره‌ها جلوگیری کرده و مانع انجماد غشا می‌شود.',
            },
            formula: 'ΔG = RT ln([C_in] / [C_out]) + zFΔΨ',
            keyTakeaway: {
              en: 'Cholesterol acts as a bidirectional fluidity buffer rather than a one-way stiffener.',
              fa: 'کلسترول به عنوان یک بافر دوطرفه سیالیت عمل می‌کند، نه صرفاً سفت‌کننده غشا.',
            },
            visualId: 'membrane-transport',
          },
          {
            id: 'cell-1-q1',
            kind: 'question',
            prompt: {
              en: 'A cold-adapted Arctic fish membrane shows an unusually high ratio of cis-unsaturated fatty acids and moderate cholesterol. Why are cis double bonds critical in cold water?',
              fa: 'غشای سلولی ماهی‌های قطبی دارای نسبت بالایی از اسیدهای چرب غیراشباع سیس است. چرا پیوندهای دوگانه سیس در آب سرد حیاتی هستند؟',
            },
            options: [
              {
                en: 'They introduce ~30° kinks in acyl chains, preventing tight van der Waals packing.',
                fa: 'ایجاد خمیدگی حدود ۳۰ درجه در زنجیره کربنی و جلوگیری از فشرده‌شدن مولکول‌ها.',
              },
              {
                en: 'They form covalent cross-links between outer and inner leaflets.',
                fa: 'ایجاد پیوند کووالانسی بین لایه بیرونی و درونی غشا.',
              },
              {
                en: 'They increase membrane thickness to block passive proton leakage.',
                fa: 'افزایش ضخامت غشا برای جلوگیری از نشت غیرفعال پروتون.',
              },
              {
                en: 'They convert peripheral proteins into integral ion channels.',
                fa: 'تبدیل پروتئین‌های سطحی به کانال‌های یونی سرتاسری.',
              },
            ],
            correctIndex: 0,
            explanation: {
              en: 'A cis double bond creates a rigid bend in the hydrocarbon tail, reducing van der Waals interactions between adjacent phospholipids so the membrane stays fluid even near 0 °C.',
              fa: 'پیوند دوگانه سیس یک خمیدگی ساختاری در دم هیدروکربنی ایجاد می‌کند که برهم‌کنش‌های واندروالسی میان زنجیره‌های مجاور را کاهش داده و غشا را در دمای نزدیک به صفر درجه نیز سیال نگه می‌دارد.',
            },
            xpReward: 15,
          },
          {
            id: 'cell-1-q2',
            kind: 'question',
            prompt: {
              en: 'During each cycle of the Na+/K+-ATPase pump hydrolyzing 1 ATP, what is the net ionic charge movement across the plasma membrane?',
              fa: 'در هر چرخه پمپ سدیم-پتاسیم با مصرف یک مولکول ATP، جابه‌جایی خالص بار الکتریکی چگونه است؟',
            },
            options: [
              {
                en: 'Electroneutral (0 net charge moved)',
                fa: 'خنثی از نظر الکتریکی (جابه‌جایی خالص صفر)',
              },
              {
                en: '+1 net positive charge exported out of the cell',
                fa: 'خروج خالص یک بار مثبت (۱+) به خارج از سلول',
              },
              {
                en: '+2 net positive charges imported into the cell',
                fa: 'ورود خالص دو بار مثبت (۲+) به داخل سلول',
              },
              {
                en: '-1 net negative charge exported out of the cell',
                fa: 'خروج خالص یک بار منفی (۱-) به خارج از سلول',
              },
            ],
            correctIndex: 1,
            explanation: {
              en: 'The pump exports 3 Na+ ions and imports 2 K+ ions per ATP hydrolyzed, making it electrogenic with a net export of +1 positive charge per cycle.',
              fa: 'پمپ در ازای هیدرولیز هر ATP سه یون سدیم (+Na) را به خارج و دو یون پتاسیم (+K) را به داخل منتقل می‌کند؛ بنابراین یک پمپ الکتروژن با خروج خالص ۱+ بار مثبت است.',
            },
            xpReward: 20,
          },
        ],
      },
      {
        id: 'cell-2',
        courseId: 'cell-biology',
        order: 2,
        title: {
          en: 'Chemiosmosis & ATP Synthase',
          fa: 'شیمیواسمز و آنزیم ATP سنتاز',
        },
        subtitle: {
          en: 'Proton-motive force and uncouplers in mitochondria',
          fa: 'نیروی محرکه پروتونی و اثر جداکننده‌ها در میتوکندری',
        },
        durationMinutes: 7,
        olympiadLevel: {
          en: 'Intermediate IBO',
          fa: 'سطح میانی المپیاد',
        },
        xpReward: 40,
        steps: [
          {
            id: 'cell-2-c1',
            kind: 'concept',
            title: {
              en: 'Proton-Motive Force (Δp) Components',
              fa: 'اجزای نیروی محرکه پروتونی',
            },
            body: {
              en: 'Electron transport complexes I, III, and IV pump H+ from the mitochondrial matrix into the intermembrane space. Both the chemical gradient (ΔpH) and electrical potential (ΔΨ) drive protons back through the F0 rotor of ATP synthase.',
              fa: 'کمپلکس‌های I، III و IV زنجیره انتقال الکترون، پروتون‌ها را از ماتریکس میتوکندری به فضای بین دو غشا پمپ می‌کنند. مجموع اختلاف غلظت (ΔpH) و پتانسیل الکتریکی (ΔΨ) نیروی لازم برای چرخش روتور F0 و سنتز ATP را فراهم می‌کند.',
            },
            formula: 'Δp = ΔΨ - (2.3 RT / F) ΔpH',
            keyTakeaway: {
              en: 'Protonophores like 2,4-DNP collapse ΔpH without halting electron transport, accelerating O2 consumption and heat release.',
              fa: 'جداکننده‌هایی مانند 2,4-DNP شیب پروتونی را از بین می‌برند؛ در نتیجه مصرف اکسیژن و تولید گرما افزایش می‌یابد اما سنتز ATP متوقف می‌شود.',
            },
            visualId: 'atp-synthase',
          },
          {
            id: 'cell-2-q1',
            kind: 'question',
            prompt: {
              en: 'If oligomycin (an F0 channel blocker) is added to actively respiring mitochondria, and then 2,4-DNP (a protonophore) is added, what happens to O2 consumption?',
              fa: 'اگر به میتوکندری در حال تنفس ابتدا اولیگومایسین (مهارکننده کانال F0) و سپس 2,4-DNP اضافه شود، سرعت مصرف اکسیژن چگونه تغییر می‌کند؟',
            },
            options: [
              {
                en: 'Oligomycin lowers O2 consumption; 2,4-DNP then restores and elevates it.',
                fa: 'اولیگومایسین مصرف اکسیژن را کاهش می‌دهد؛ سپس 2,4-DNP آن را بازگردانده و افزایش می‌دهد.',
              },
              {
                en: 'Both oligomycin and 2,4-DNP permanently stop O2 consumption.',
                fa: 'هر دو ماده مصرف اکسیژن را برای همیشه متوقف می‌کنند.',
              },
              {
                en: 'Oligomycin increases O2 consumption; 2,4-DNP decreases it.',
                fa: 'اولیگومایسین مصرف اکسیژن را زیاد و 2,4-DNP آن را کم می‌کند.',
              },
              {
                en: 'Neither affects electron transport rate.',
                fa: 'هیچ‌یک بر سرعت انتقال الکترون اثری ندارند.',
              },
            ],
            correctIndex: 0,
            explanation: {
              en: 'Oligomycin blocks proton return through F0, causing excessive H+ buildup that stalls the electron transport chain. Adding 2,4-DNP provides an alternate proton leak path across the inner membrane, releasing the backpressure and speeding up O2 reduction.',
              fa: 'اولیگومایسین با بستن کانال F0 موجب تراکم شدید پروتون و توقف زنجیره انتقال الکترون می‌شود. افزودن 2,4-DNP مسیر جایگزینی برای بازگشت پروتون‌ها ایجاد کرده و زنجیره تنفسی را با سرعت بالا دوباره به کار می‌اندازد.',
            },
            xpReward: 20,
          },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 'cb-q1',
        courseId: 'cell-biology',
        olympiadTopic: { en: 'Organelles', fa: 'اندامک‌ها' },
        prompt: {
          en: 'Which signal sequence directs a nascent polypeptide co-translationally into the rough endoplasmic reticulum lumen?',
          fa: 'کدام توالی پیام، پلی‌پپتید در حال ترجمه را به صورت هم‌زمان به درون لومن شبکه آندوپلاسمی زبر هدایت می‌کند؟',
        },
        options: [
          { en: 'An N-terminal hydrophobic signal peptide recognized by SRP', fa: 'توالی پیام آب‌گریز در پایانه N که توسط SRP شناسایی می‌شود' },
          { en: 'A C-terminal KDEL tetrapeptide', fa: 'توالی چهاراسیدآمینه‌ای KDEL در پایانه C' },
          { en: 'A nuclear localization sequence rich in lysine and arginine', fa: 'توالی هدف‌گیری هسته‌ای غنی از لیزین و آرژنین' },
          { en: 'Mannose-6-phosphate added in the cis-Golgi', fa: 'مانوز-۶-فسفات اضافه‌شده در سیس-گلژی' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'The Signal Recognition Particle (SRP) binds the hydrophobic N-terminal ER signal sequence emerging from the ribosome and docks it onto the Sec61 translocon on the rough ER.',
          fa: 'ذره شناسایی پیام (SRP) به توالی آب‌گریز پایانه N متصل شده و ریبوزوم را به کانال Sec61 روی غشای شبکه آندوپلاسمی زبر هدایت می‌کند.',
        },
      },
      {
        id: 'cb-q2',
        courseId: 'cell-biology',
        olympiadTopic: { en: 'Cytoskeleton', fa: 'اسکلت سلولی' },
        prompt: {
          en: 'Colchicine binds free α/β-tubulin dimers and blocks microtubule polymerization. Which mitotic event is immediately arrested?',
          fa: 'کلشی‌سین با اتصال به دیمرهای توبولین مانع پلیمری شدن میکروتوبول‌ها می‌شود. کدام رویداد میتوزی فوراً متوقف می‌گردد؟',
        },
        options: [
          { en: 'Chromosome alignment at the metaphase plate', fa: 'آرایش یافتن کروموزوم‌ها در صفحه متافازی' },
          { en: 'Contractile ring cleavage furrow formation', fa: 'تشکیل شیار تقسیم توسط حلقه انقباضی' },
          { en: 'S-phase DNA replication', fa: 'همانندسازی DNA در فاز S' },
          { en: 'Ribosomal RNA transcription in the nucleolus', fa: 'رونویسی rRNA در هستک' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Mitotic spindle fibers are composed of microtubules. Without microtubule polymerization, kinetochore spindles cannot capture and align chromosomes at metaphase (the basis of karyotyping).',
          fa: 'رشته‌های دوک تقسیم از میکروتوبول ساخته شده‌اند. مهار آن‌ها مانع آرایش کروموزوم‌ها در صفحه متافازی می‌شود؛ از همین ویژگی برای تهیه کاریوتیپ استفاده می‌کنند.',
        },
      },
      {
        id: 'cb-q3',
        courseId: 'cell-biology',
        olympiadTopic: { en: 'Bioenergetics', fa: 'انرژی سلولی' },
        prompt: {
          en: 'In brown adipose tissue, UCP1 (thermogenin) generates heat instead of ATP by:',
          fa: 'در بافت چربی قهوه‌ای، پروتئین ترموژنین (UCP1) چگونه به جای تولید ATP گرما آزاد می‌کند؟',
        },
        options: [
          { en: 'Allowing H+ to re-enter the mitochondrial matrix bypassing ATP synthase', fa: 'بازگرداندن پروتون‌ها به ماتریکس بدون عبور از ATP سنتاز' },
          { en: 'Inhibiting pyruvate dehydrogenase irreversibly', fa: 'مهار برگشت‌ناپذیر پیرووات دهیدروژناز' },
          { en: 'Activating anaerobic lactic acid fermentation', fa: 'فعال‌سازی تخمیر لاکتیکی بی‌هوازی' },
          { en: 'Hydrolyzing NADH directly in the cytosol', fa: 'هیدرولیز مستقیم NADH در سیتوزول' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'UCP1 acts as a regulated proton channel in the inner mitochondrial membrane, dissipating the proton gradient as thermal energy.',
          fa: 'پروتئین UCP1 کانالی در غشای درونی میتوکندری ایجاد می‌کند که انرژی شیب پروتونی را مستقیماً به شکل گرما آزاد می‌سازد.',
        },
      },
      {
        id: 'cb-q4',
        courseId: 'cell-biology',
        olympiadTopic: { en: 'Osmosis', fa: 'اسمز' },
        prompt: {
          en: 'A plant cell with solute potential Ψs = -0.7 MPa and pressure potential Ψp = +0.4 MPa is placed in a sucrose solution with Ψ = -0.5 MPa. What happens at first?',
          fa: 'یاخته گیاهی با پتانسیل اسمزی 0.7- مگاپاسکال و پتانسیل فشاری 0.4+ مگاپاسکال در محلول ساکارز با پتانسیل 0.5- مگاپاسکال قرار می‌گیرد. در ابتدا چه رخ می‌دهد؟',
        },
        options: [
          { en: 'Water exits the cell because cell Ψ (-0.3 MPa) is higher than bath Ψ (-0.5 MPa).', fa: 'آب از یاخته خارج می‌شود زیرا پتانسیل آب یاخته (0.3-) از محیط (0.5-) بیشتر است.' },
          { en: 'Water enters the cell until Ψp reaches +0.7 MPa.', fa: 'آب وارد یاخته می‌شود تا پتانسیل فشاری به 0.7+ برسد.' },
          { en: 'No net water movement occurs.', fa: 'جابه‌جایی خالص آب رخ نمی‌دهد.' },
          { en: 'The cell bursts immediately due to turgor loss.', fa: 'یاخته بلافاصله منفجر می‌شود.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Total water potential Ψ = Ψs + Ψp = -0.7 + 0.4 = -0.3 MPa. Since water flows from higher (-0.3 MPa) to lower (-0.5 MPa) water potential, water exits the cell.',
          fa: 'پتانسیل آب کل برابر است با 0.3- = 0.4+ + 0.7- مگاپاسکال. آب همواره از پتانسیل بالاتر (0.3-) به پتانسیل پایین‌تر (0.5-) حرکت می‌کند، پس آب از یاخته خارج می‌شود.',
        },
      },
    ],
  },

  {
    id: 'genetics',
    title: {
      en: 'Genetics',
      fa: 'ژنتیک',
    },
    subtitle: {
      en: 'Molecular dogma, linkage & population genetics',
      fa: 'ژنتیک مولکولی، پیوستگی و ژنتیک جمعیت',
    },
    description: {
      en: 'Decode transcription polarity, recombination mapping, and Hardy-Weinberg equilibrium calculations for competitive exams.',
      fa: 'قطبیت رونویسی، نقشه‌برداری نوترکیبی و محاسبات تعادل هاردی-واینبرگ را برای آزمون‌های المپیاد مسلط شوید.',
    },
    imagePath: './src/assets/images/course_genetics_1796245648547.jpg',
    accentLabel: {
      en: 'Molecular & Population',
      fa: 'مولکولی و جمعیت',
    },
    audiences: ['olympiad'],
    lessons: [
      {
        id: 'gen-1',
        courseId: 'genetics',
        order: 1,
        title: {
          en: 'Transcription Polarity & Reading Frames',
          fa: 'قطبیت رونویسی و چارچوب خواندن',
        },
        subtitle: {
          en: 'Template vs coding strand & RNA polymerase directionality',
          fa: 'رشته الگو در برابر رشته رمزگذار و جهت سنتز RNA',
        },
        durationMinutes: 6,
        olympiadLevel: {
          en: 'Foundational IBO',
          fa: 'مبانی المپیاد',
        },
        xpReward: 35,
        steps: [
          {
            id: 'gen-1-c1',
            kind: 'concept',
            title: {
              en: 'Antiparallel Base Pairing During Transcription',
              fa: 'جفت‌شدن ناهمسو در طول رونویسی',
            },
            body: {
              en: 'RNA polymerase always synthesizes RNA in the 5′ → 3′ direction, reading the DNA template strand in the 3′ → 5′ direction. Consequently, the resulting mRNA sequence matches the non-template (coding) DNA strand, with U replacing T.',
              fa: 'آنزیم RNA پلیمراز همواره رشته RNA را در جهت ′5 به ′3 می‌سازد و رشته الگوی DNA را در جهت ′3 به ′5 می‌خواند. بنابراین توالی mRNA دقیقاً مشابه رشته رمزگذار (غیرالگو) است، با این تفاوت که به جای T باز U قرار می‌گیرد.',
            },
            formula: "DNA Template 3'-TAC GGC-5'  →  mRNA 5'-AUG CCG-3'",
            keyTakeaway: {
              en: 'Always verify the 5′ and 3′ labels before translating or mutating a strand.',
              fa: 'همیشه پیش از ترجمه یا بررسی جهش، جهت‌های ′5 و ′3 رشته‌ها را دقیق کنترل کنید.',
            },
            visualId: 'dna-transcription',
          },
          {
            id: 'gen-1-q1',
            kind: 'question',
            prompt: {
              en: "If the DNA template strand is 3′-TAC GTA CCG-5′, what is the transcribed mRNA sequence (5′ → 3′)?",
              fa: 'اگر توالی رشته الگوی DNA برابر با ′5-TAC GTA CCG-′3 باشد، توالی mRNA رونویسی‌شده (′5 به ′3) کدام است؟',
            },
            options: [
              { en: "5′-AUG CAU GGC-3′", fa: "5′-AUG CAU GGC-3′" },
              { en: "5′-UAC GUA CCG-3′", fa: "5′-UAC GUA CCG-3′" },
              { en: "5′-CGG UAC GUA-3′", fa: "5′-CGG UAC GUA-3′" },
              { en: "5′-ATG CAT GGC-3′", fa: "5′-ATG CAT GGC-3′" },
            ],
            correctIndex: 0,
            explanation: {
              en: 'Reading 3′→5′ complementary bases: T→A, A→U, C→G | G→C, T→A, A→U | C→G, C→G, G→C gives 5′-AUG CAU GGC-3′.',
              fa: 'با جفت‌کردن بازهای مکمل در جهت ′3 به ′5: T با A، A با U و C با G جفت می‌شود که نتیجه آن ′3-AUG CAU GGC-′5 است.',
            },
            xpReward: 20,
          },
        ],
      },
      {
        id: 'gen-2',
        courseId: 'genetics',
        order: 2,
        title: {
          en: 'Hardy-Weinberg Equilibrium Math',
          fa: 'ریاضیات تعادل هاردی-واینبرگ',
        },
        subtitle: {
          en: 'Allele frequencies, carrier rates, and selection',
          fa: 'فراوانی آلل‌ها، فراوانی ناقلان و انتخاب طبیعی',
        },
        durationMinutes: 7,
        olympiadLevel: {
          en: 'Competition Standard',
          fa: 'استاندارد المپیاد',
        },
        xpReward: 40,
        steps: [
          {
            id: 'gen-2-c1',
            kind: 'concept',
            title: {
              en: 'From Recessive Phenotypes to Carrier Frequency',
              fa: 'محاسبه فراوانی ناقلان از روی فنوتیپ مغلوب',
            },
            body: {
              en: 'In an equilibrium population without mutation, migration, selection, drift, or assortative mating, genotype frequencies follow p² + 2pq + q² = 1. When given an autosomal recessive disorder incidence (q²), take the square root first to isolate q.',
              fa: 'در جمعیتی در حال تعادل (بدون جهش، رانش، انتخاب، شارش ژنی و آمیزش غیرتصادفی)، فراوانی ژنوتیپ‌ها از رابطه p² + 2pq + q² = 1 پیروی می‌کند. با داشتن فراوانی بیماری مغلوب (q²)، ابتدا ریشه دوم آن (q) را محاسبه کنید.',
            },
            formula: 'p + q = 1   |   p² + 2pq + q² = 1',
            keyTakeaway: {
              en: 'Never use q² directly as q! Even when q = 0.01, carriers (2pq ≈ 0.0198) are ~200× more common than affected individuals.',
              fa: 'هرگز q² را به جای q نگذارید! حتی زمانی که q=0.01 باشد، فراوانی افراد ناقل (2pq) حدود ۲۰۰ برابر افراد بیمار است.',
            },
            visualId: 'hardy-weinberg',
          },
          {
            id: 'gen-2-q1',
            kind: 'question',
            prompt: {
              en: 'An autosomal recessive trait affects 1 in 2,500 individuals in a Hardy-Weinberg population. Approximately what percentage of the population are heterozygous carriers?',
              fa: 'یک صفت اتوزومی مغلوب ۱ نفر از هر ۲۵۰۰ نفر را در جمعیتی در تعادل هاردی-واینبرگ درگیر می‌کند. تقریباً چند درصد جمعیت ناقل هتروزیگوت هستند؟',
            },
            options: [
              { en: '3.92% (2pq ≈ 0.0392)', fa: '۳٫۹۲٪ (2pq ≈ 0.0392)' },
              { en: '2.00% (q = 0.02)', fa: '۲٫۰۰٪ (q = 0.02)' },
              { en: '0.04% (q² = 0.0004)', fa: '۰٫۰۴٪ (q² = 0.0004)' },
              { en: '9.80% (2pq ≈ 0.098)', fa: '۹٫۸۰٪ (2pq ≈ 0.098)' },
            ],
            correctIndex: 0,
            explanation: {
              en: 'q² = 1/2500 = 0.0004 → q = 0.02 → p = 0.98. Carrier frequency = 2pq = 2 × 0.98 × 0.02 = 0.0392, or 3.92%.',
              fa: 'ابتدا q² = 1/2500 = 0.0004 است؛ پس q = 0.02 و p = 0.98 می‌شود. فراوانی ناقلان برابر با 2pq = 2 × 0.98 × 0.02 = 0.0392 یعنی ۳٫۹۲ درصد است.',
            },
            xpReward: 25,
          },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 'gen-q1',
        courseId: 'genetics',
        olympiadTopic: { en: 'Linkage Mapping', fa: 'نقشه‌برداری ژنتیکی' },
        prompt: {
          en: 'In a testcross of AaBb × aabb, the progeny are 420 AaBb, 430 aabb, 75 Aabb, and 75 aaBb. What is the map distance between loci A and B?',
          fa: 'در آمیزش آزمون AaBb × aabb نتایج شامل ۴۲۰ AaBb، ۴۳۰ aabb، ۷۵ Aabb و ۷۵ aaBb است. فاصله نقشه بین دو جایگاه A و B چند سانتی‌مورگان است؟',
        },
        options: [
          { en: '15 cM', fa: '۱۵ سانتی‌مورگان' },
          { en: '7.5 cM', fa: '۷٫۵ سانتی‌مورگان' },
          { en: '30 cM', fa: '۳۰ سانتی‌مورگان' },
          { en: '85 cM', fa: '۸۵ سانتی‌مورگان' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Recombinants are the smaller classes (75 + 75 = 150) out of 1000 total progeny. Recombination frequency = 150/1000 = 15%, corresponding to 15 map units (cM).',
          fa: 'افراد نوترکیب دو گروه کم‌تعدادتر (۷۵+۷۵=۱۵۰) از مجموع ۱۰۰۰ نتاج هستند. درصد نوترکیبی ۱۵۰/۱۰۰۰ یعنی ۱۵ درصد است که برابر با ۱۵ سانتی‌مورگان است.',
        },
      },
      {
        id: 'gen-q2',
        courseId: 'genetics',
        olympiadTopic: { en: 'Gene Regulation', fa: 'تنظیم بیان ژن' },
        prompt: {
          en: 'In E. coli, a lacI- (non-functional repressor) lacOc (constitutive operator) strain grown without lactose and without glucose will show:',
          fa: 'در باکتری E. coli با ژنوتیپ lacI⁻ (مهارکننده غیرفعال) و lacOc (اپراتور همیشه باز) در محیط بدون لاکتوز و بدون گلوکز، بیان اپران لک چگونه خواهد بود؟',
        },
        options: [
          { en: 'High constitutive transcription of lacZYA', fa: 'رونویسی همیشگی و با سطح بالا از ژن‌های lacZYA' },
          { en: 'Complete repression of lacZYA', fa: 'مهار کامل رونویسی lacZYA' },
          { en: 'Very low basal transcription only', fa: 'فقط رونویسی پایه بسیار ضعیف' },
          { en: 'Activation only when tryptophan is present', fa: 'فعال‌شدن فقط در حضور تریپتوفان' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'With no glucose, cAMP is high and CAP-cAMP binds the promoter strongly; because repressor is non-functional and operator is constitutive, RNA polymerase transcribes at high rate.',
          fa: 'در نبود گلوکز غلظت cAMP بالا و کمپلکس CAP-cAMP فعال است؛ از سوی دیگر به دلیل نبود مهارکننده فعال و باز بودن اپراتور، رونویسی با سرعت بالا و به صورت دائم انجام می‌شود.',
        },
      },
      {
        id: 'gen-q3',
        courseId: 'genetics',
        olympiadTopic: { en: 'Epistasis', fa: 'اپیستازی' },
        prompt: {
          en: 'A dihybrid cross yields a 9:3:4 phenotypic ratio in the F2 generation. This ratio is diagnostic of:',
          fa: 'یک آمیزش دوصفتی در نسل F2 نسبت فنوتیپی ۹:۳:۴ تولید می‌کند. این نسبت نشان‌دهنده کدام پدیده است؟',
        },
        options: [
          { en: 'Recessive epistasis', fa: 'اپیستازی مغلوب' },
          { en: 'Dominant epistasis', fa: 'اپیستازی غالب' },
          { en: 'Codominance at a single locus', fa: 'هم‌بارزی در یک جایگاه ژنی' },
          { en: 'Duplicate recessive epistasis (9:7)', fa: 'اپیستازی مغلوب مضاعف' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'In recessive epistasis (e.g., Labrador coat color), homozygosity for one recessive allele (ee) masks expression of the second locus, merging the 3 and 1 classes into 4.',
          fa: 'در اپیستازی مغلوب، حالت هموزیگوت مغلوب در یک جایگاه (مانند ee) بیان جایگاه دوم را می‌پوشاند و دسته‌های ۳ و ۱ را در هم ادغام کرده و نسبت ۹:۳:۴ می‌سازد.',
        },
      },
      {
        id: 'gen-q4',
        courseId: 'genetics',
        olympiadTopic: { en: 'X-Linked Inheritance', fa: 'وراثت وابسته به X' },
        prompt: {
          en: 'For an X-linked recessive condition with allele frequency q = 0.05 in a random-mating population, what is the expected frequency of affected females vs affected males?',
          fa: 'برای یک بیماری مغلوب وابسته به X با فراوانی آللی q=0.05، فراوانی زنان مبتلا در مقایسه با مردان مبتلا در جمعیت چقدر است؟',
        },
        options: [
          { en: 'Females: 0.0025 (q²); Males: 0.05 (q)', fa: 'زنان: 0.0025 (q²) و مردان: 0.05 (q)' },
          { en: 'Females: 0.05 (q); Males: 0.0025 (q²)', fa: 'زنان: 0.05 (q) و مردان: 0.0025 (q²)' },
          { en: 'Both sexes equal at 0.05', fa: 'در هر دو جنس برابر با 0.05' },
          { en: 'Females: 0.095 (2pq); Males: 0.05 (q)', fa: 'زنان: 0.095 (2pq) و مردان: 0.05 (q)' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Hemizygous XY males express the allele at frequency q (0.05), whereas XX females must inherit two copies, giving q² = 0.0025 (20 times rarer).',
          fa: 'مردان (XY) با داشتن یک نسخه از آلل مبتلا می‌شوند (q=0.05)، در حالی که زنان (XX) باید دو آلل مغلوب داشته باشند (q²=0.0025) که ۲۰ برابر نادرتر است.',
        },
      },
    ],
  },

  {
    id: 'ecology',
    title: {
      en: 'Ecology',
      fa: 'بوم‌شناسی',
    },
    subtitle: {
      en: 'Population curves, trophic energetics & biomes',
      fa: 'دینامیک جمعیت، هرم انرژی و چرخه‌های زیستی',
    },
    description: {
      en: 'Analyze logistic growth inflection points, Lindeman trophic efficiency, and Lotka-Volterra competition equations.',
      fa: 'نقطه عطف رشد لجستیک، بازده انتقال انرژی در زنجیره غذایی و مدل‌های رقابت گونه‌ای را تحلیل کنید.',
    },
    imagePath: './src/assets/images/course_ecology_1796245650527.jpg',
    accentLabel: {
      en: 'Populations & Ecosystems',
      fa: 'جمعیت و اکوسیستم',
    },
    audiences: ['olympiad'],
    lessons: [
      {
        id: 'eco-1',
        courseId: 'ecology',
        order: 1,
        title: {
          en: 'Logistic Growth & Maximum Yield',
          fa: 'رشد لجستیک و حداکثر برداشت پایدار',
        },
        subtitle: {
          en: 'Carrying capacity (K) and dN/dt inflection dynamics',
          fa: 'ظرفیت برد (K) و تحلیل نقطه عطف نمودار رشد',
        },
        durationMinutes: 5,
        olympiadLevel: {
          en: 'Foundational IBO',
          fa: 'مبانی المپیاد',
        },
        xpReward: 35,
        steps: [
          {
            id: 'eco-1-c1',
            kind: 'concept',
            title: {
              en: 'Where Population Growth Rate Peaks',
              fa: 'نقطه بیشینه سرعت رشد جمعیت',
            },
            body: {
              en: 'In the Verhulst logistic equation dN/dt = rN(1 - N/K), per-capita growth rate (1/N · dN/dt) is highest near N = 0, but total population growth rate (dN/dt) reaches its maximum at exactly N = K/2.',
              fa: 'در معادله رشد لجستیک dN/dt = rN(1 - N/K)، آهنگ رشد سرانه نزدیک به N=0 بیشترین مقدار است، اما آهنگ رشد کل جمعیت دقیقاً در نقطه N = K/2 به حداکثر می‌رسد.',
            },
            formula: 'dN/dt = rN (1 - N/K)   |   max at N = K/2',
            keyTakeaway: {
              en: 'Sustainable fisheries aim to hold stocks near K/2 to maximize annual recruitment.',
              fa: 'در بهره‌برداری پایدار از منابع، جمعیت را نزدیک به K/2 نگه می‌دارند تا بیشترین زادآوری سالانه حاصل شود.',
            },
            visualId: 'trophic-pyramid',
          },
          {
            id: 'eco-1-q1',
            kind: 'question',
            prompt: {
              en: 'A lake trout population has carrying capacity K = 4,000 and intrinsic growth rate r = 0.4 per year. At what population size N is dN/dt maximized, and what is that maximum growth rate?',
              fa: 'جمعیت ماهی قزل‌آلا در یک دریاچه دارای ظرفیت برد K=4000 و نرخ رشد ذاتی r=0.4 در سال است. در چه جمعیتی سرعت رشد کل بیشینه است و مقدار آن چقدر است؟',
            },
            options: [
              { en: 'N = 2,000 trout; dN/dt = 400 trout/year', fa: 'N = 2000 ماهی؛ سرعت رشد ۴۰۰ ماهی در سال' },
              { en: 'N = 4,000 trout; dN/dt = 1,600 trout/year', fa: 'N = 4000 ماهی؛ سرعت رشد ۱۶۰۰ ماهی در سال' },
              { en: 'N = 1,000 trout; dN/dt = 300 trout/year', fa: 'N = 1000 ماهی؛ سرعت رشد ۳۰۰ ماهی در سال' },
              { en: 'N = 2,000 trout; dN/dt = 800 trout/year', fa: 'N = 2000 ماهی؛ سرعت رشد ۸۰۰ ماهی در سال' },
            ],
            correctIndex: 0,
            explanation: {
              en: 'Maximum growth occurs at N = K/2 = 2,000. Substituting into dN/dt = rN(1 - N/K) gives 0.4 × 2,000 × (1 - 0.5) = 400 trout/year.',
              fa: 'بیشینه رشد در N = K/2 = 2000 رخ می‌دهد. با جایگذاری در فرمول: 0.4 × 2000 × (1 - 0.5) = 400 ماهی در سال.',
            },
            xpReward: 20,
          },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 'eco-q1',
        courseId: 'ecology',
        olympiadTopic: { en: 'Trophic Energetics', fa: 'انرژی بوم‌سازگان' },
        prompt: {
          en: 'If gross primary productivity (GPP) of a forest is 24,000 kcal/m²/yr and autotrophic respiration (Ra) is 14,000 kcal/m²/yr, what is the Net Primary Productivity (NPP)?',
          fa: 'اگر تولید ناخالص اولیه (GPP) یک جنگل ۲۴۰۰۰ کیلوکالری بر مترمربع در سال و تنفس تولیدکنندگان (Ra) برابر با ۱۴۰۰۰ باشد، تولید خالص اولیه (NPP) چقدر است؟',
        },
        options: [
          { en: '10,000 kcal/m²/yr', fa: '۱۰٬۰۰۰ کیلوکالری بر مترمربع در سال' },
          { en: '38,000 kcal/m²/yr', fa: '۳۸٬۰۰۰ کیلوکالری بر مترمربع در سال' },
          { en: '2,400 kcal/m²/yr', fa: '۲٬۴۰۰ کیلوکالری بر مترمربع در سال' },
          { en: '14,000 kcal/m²/yr', fa: '۱۴٬۰۰۰ کیلوکالری بر مترمربع در سال' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'NPP = GPP - Ra = 24,000 - 14,000 = 10,000 kcal/m²/yr. This represents biomass energy available to herbivores and decomposers.',
          fa: 'تولید خالص اولیه از رابطه NPP = GPP - Ra به دست می‌آید که برابر با ۱۰۰۰۰ کیلوکالری است و انرژی قابل دسترس برای مصرف‌کنندگان را نشان می‌دهد.',
        },
      },
      {
        id: 'eco-q2',
        courseId: 'ecology',
        olympiadTopic: { en: 'Community Ecology', fa: 'بوم‌شناسی جوامع' },
        prompt: {
          en: 'According to MacArthur and Wilson’s Island Biogeography theory, species richness at equilibrium is highest on islands that are:',
          fa: 'بر اساس نظریه جغرافیای زیستی جزایر مک‌آرتور و ویلسون، غنای گونه‌ای در حالت تعادل در کدام جزایر بیشترین مقدار است؟',
        },
        options: [
          { en: 'Large and close to the mainland', fa: 'بزرگ و نزدیک به سرزمین اصلی' },
          { en: 'Small and far from the mainland', fa: 'کوچک و دور از سرزمین اصلی' },
          { en: 'Small and close to the mainland', fa: 'کوچک و نزدیک به سرزمین اصلی' },
          { en: 'Large and far from the mainland', fa: 'بزرگ و دور از سرزمین اصلی' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Proximity increases immigration rates while larger area lowers extinction rates, pushing the equilibrium species number S* higher.',
          fa: 'نزدیکی به سرزمین اصلی نرخ مهاجرت را افزایش و مساحت بزرگ نرخ انقراض را کاهش می‌دهد؛ در نتیجه تعداد گونه‌های تعادلی به بیشینه می‌رسد.',
        },
      },
      {
        id: 'eco-q3',
        courseId: 'ecology',
        olympiadTopic: { en: 'Nitrogen Cycle', fa: 'چرخه نیتروژن' },
        prompt: {
          en: 'Which bacterial process returns fixed soil nitrate (NO3-) back to atmospheric dinitrogen gas (N2) under anaerobic waterlogged conditions?',
          fa: 'کدام فرایند باکتریایی در خاک‌های غرقابی بی‌هوازی، نیترات خاک (NO3⁻) را به گاز نیتروژن اتمسفر (N2) بازمی‌گرداند؟',
        },
        options: [
          { en: 'Denitrification', fa: 'دنیترification (نیترات‌زدایی)' },
          { en: 'Nitrification by Nitrosomonas', fa: 'نیتریفیکاسیون توسط نیتروزوموناس' },
          { en: 'Ammonification', fa: 'آمونیاک‌سازی' },
          { en: 'Symbiotic nitrogen fixation by Rhizobium', fa: 'تثبیت همزیستی نیتروژن توسط ریزوبیوم' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Denitrifying bacteria (such as Pseudomonas) use NO3- as an alternative terminal electron acceptor in anaerobic respiration, releasing N2 gas.',
          fa: 'باکتری‌های دنیتریفیکانت در نبود اکسیژن از نیترات به عنوان پذیرنده نهایی الکترون استفاده کرده و گاز N2 را به جو بازمی‌گردانند.',
        },
      },
      {
        id: 'eco-q4',
        courseId: 'ecology',
        olympiadTopic: { en: 'Biodiversity Index', fa: 'شاخص تنوع زیستی' },
        prompt: {
          en: 'Two meadows each have 4 plant species. Meadow X has abundances (25, 25, 25, 25), while Meadow Y has (91, 3, 3, 3). Which has higher Shannon diversity (H′)?',
          fa: 'دو علفزار هر یک ۴ گونه گیاهی دارند. فراوانی در علفزار X برابر (۲۵، ۲۵، ۲۵، ۲۵) و در علفزار Y برابر (۹۱، ۳، ۳، ۳) است. کدام شاخص تنوع شانون (H′) بالاتری دارد؟',
        },
        options: [
          { en: 'Meadow X, because species evenness is maximal', fa: 'علفزار X، به دلیل یکنواختی کامل گونه‌ها' },
          { en: 'Meadow Y, because one dominant species stabilizes productivity', fa: 'علفزار Y، به دلیل وجود یک گونه غالب' },
          { en: 'Both have identical H′ since richness S = 4', fa: 'هر دو یکسان هستند چون غنای گونه‌ای ۴ است' },
          { en: 'Shannon index cannot compare equal richness communities', fa: 'شاخص شانون نمی‌تواند جوامع با غنای برابر را مقایسه کند' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Shannon diversity H′ = -Σ pi ln(pi) combines species richness and relative abundance evenness. Maximal evenness in Meadow X yields H′ = ln(4) ≈ 1.386, far above Meadow Y.',
          fa: 'شاخص شانون علاوه بر تعداد گونه‌ها (غنا)، به یکنواختی توزیع افراد نیز وابسته است. توزیع برابر در علفزار X بیشترین مقدار H′ را ایجاد می‌کند.',
        },
      },
    ],
  },

  {
    id: 'animal-physiology',
    title: {
      en: 'Animal Physiology',
      fa: 'فیزیولوژی جانوری',
    },
    subtitle: {
      en: 'Hemoglobin kinetics, action potentials & renal clearance',
      fa: 'انتقال گازهای تنفسی، پتانسیل عمل و فیزیولوژی کلیه',
    },
    description: {
      en: 'Master the Bohr effect, Nernst equilibrium potentials, cardiac pressure-volume loops, and countercurrent multiplication.',
      fa: 'اثر بور در هموگلوبین، پتانسیل تعادلی نرنست، چرخه قلبی و مکانیسم تغلیظ ادرار در نفرون را بیاموزید.',
    },
    imagePath: './src/assets/images/course_animal_physiology_1796245649826.jpg',
    accentLabel: {
      en: 'Systems & Homeostasis',
      fa: 'دستگاه‌ها و هم‌ایستایی',
    },
    audiences: ['olympiad', 'medical'],
    lessons: [
      {
        id: 'ani-1',
        courseId: 'animal-physiology',
        order: 1,
        title: {
          en: 'Hemoglobin & The Bohr Shift',
          fa: 'هموگلوبین و جابه‌جایی بور',
        },
        subtitle: {
          en: 'Allosteric oxygen delivery in metabolically active tissues',
          fa: 'تنظیم آلوستریک رهاسازی اکسیژن در بافت‌های فعال',
        },
        durationMinutes: 6,
        olympiadLevel: {
          en: 'Core Olympiad',
          fa: 'هسته اصلی المپیاد',
        },
        xpReward: 40,
        steps: [
          {
            id: 'ani-1-c1',
            kind: 'concept',
            title: {
              en: 'Rightward Shift Delivers More O2 Where Needed',
              fa: 'انتقال منحنی به راست و رهاسازی بیشتر اکسیژن',
            },
            body: {
              en: 'Active skeletal muscle produces CO2 and lactic acid, lowering blood pH and raising temperature. H+ binds histidine residues on hemoglobin, stabilizing the low-affinity T (tense) state and shifting the O2 dissociation curve to the right.',
              fa: 'ماهیچه‌های فعال CO2 و اسید لاکتیک تولید می‌کنند که pH خون را کاهش و دما را افزایش می‌دهد. یون‌های +H با تثبیت حالت T هموگلوبین، میل ترکیبی آن با اکسیژن را کم کرده و منحنی تفکیک را به راست منتقل می‌کنند.',
            },
            formula: 'Hb(O2)4 + H+  ⇌  HbH+ + 4 O2',
            keyTakeaway: {
              en: 'A rightward shift increases P50 (lower affinity), unloading more O2 to working tissues at a given pO2.',
              fa: 'انتقال به راست باعث افزایش P50 (کاهش میل ترکیبی) و تحویل اکسیژن بیشتر به بافت‌های پرمصرف می‌شود.',
            },
            visualId: 'bohr-effect',
          },
          {
            id: 'ani-1-q1',
            kind: 'question',
            prompt: {
              en: 'During intense sprinting, how do elevated muscle CO2, lowered pH, and increased temperature alter hemoglobin P50 and O2 unloading?',
              fa: 'در هنگام دویدن سریع، افزایش CO2، کاهش pH و بالا رفتن دما چه تغییری در P50 هموگلوبین و رهاسازی اکسیژن ایجاد می‌کند؟',
            },
            options: [
              { en: 'P50 increases; O2 unloading in muscle increases', fa: 'P50 افزایش می‌یابد و رهاسازی اکسیژن در عضله بیشتر می‌شود' },
              { en: 'P50 decreases; O2 unloading in muscle increases', fa: 'P50 کاهش می‌یابد و رهاسازی اکسیژن در عضله بیشتر می‌شود' },
              { en: 'P50 increases; O2 affinity of hemoglobin increases', fa: 'P50 افزایش و میل ترکیبی با اکسیژن نیز افزایش می‌یابد' },
              { en: 'P50 remains unchanged because myoglobin buffers pH', fa: 'P50 بدون تغییر می‌ماند' },
            ],
            correctIndex: 0,
            explanation: {
              en: 'P50 is the partial pressure of O2 at which hemoglobin is 50% saturated. Higher P50 means lower affinity, facilitating O2 release to metabolizing muscle.',
              fa: 'P50 فشار جزئی اکسیژنی است که در آن ۵۰ درصد هموگلوبین اشباع می‌شود. افزایش P50 نشان‌دهنده کاهش میل ترکیبی و تسهیل آزادسازی اکسیژن در بافت است.',
            },
            xpReward: 20,
          },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 'ani-q1',
        courseId: 'animal-physiology',
        olympiadTopic: { en: 'Neurophysiology', fa: 'فیزیولوژی عصبی' },
        prompt: {
          en: 'During the rising (depolarization) phase of a mammalian neuronal action potential, the membrane potential moves toward:',
          fa: 'در مرحله صعودی (دپلاریزاسیون) پتانسیل عمل نورون پستانداران، پتانسیل غشا به سمت کدام مقدار حرکت می‌کند؟',
        },
        options: [
          { en: 'The Na+ equilibrium potential (E_Na ≈ +60 mV)', fa: 'پتانسیل تعادلی یون سدیم (حدود ۶۰+ میلی‌ولت)' },
          { en: 'The K+ equilibrium potential (E_K ≈ -90 mV)', fa: 'پتانسیل تعادلی یون پتاسیم (حدود ۹۰- میلی‌ولت)' },
          { en: 'The Cl- equilibrium potential (E_Cl ≈ -70 mV)', fa: 'پتانسیل تعادلی یون کلر (حدود ۷۰- میلی‌ولت)' },
          { en: 'Zero millivolts only', fa: 'صفر میلی‌ولت' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Voltage-gated Na+ channels open rapidly past threshold, making g_Na dominate membrane conductance and driving V_m toward E_Na.',
          fa: 'با رسیدن به آستانه تحریک، کانال‌های سدیمی دریچه‌دار ولتاژی به سرعت باز می‌شوند و هدایت سدیم بر غشا غالب شده و پتانسیل را به سمت E_Na می‌برد.',
        },
      },
      {
        id: 'ani-q2',
        courseId: 'animal-physiology',
        olympiadTopic: { en: 'Renal Physiology', fa: 'فیزیولوژی کلیه' },
        prompt: {
          en: 'Inulin is freely filtered at the glomerulus and is neither reabsorbed nor secreted. If plasma inulin is 2 mg/mL, urine inulin is 120 mg/mL, and urine flow rate is 1.5 mL/min, what is the GFR?',
          fa: 'اینولین آزادانه در گلومرول فیلتر می‌شود و بازجذب یا ترشح ندارد. اگر غلظت پلاسمایی ۲ و غلظت ادراری ۱۲۰ میلی‌گرم بر میلی‌لیتر و دبی ادرار ۱٫۵ میلی‌لیتر بر دقیقه باشد، GFR چقدر است؟',
        },
        options: [
          { en: '90 mL/min', fa: '۹۰ میلی‌لیتر بر دقیقه' },
          { en: '60 mL/min', fa: '۶۰ میلی‌لیتر بر دقیقه' },
          { en: '120 mL/min', fa: '۱۲۰ میلی‌لیتر بر دقیقه' },
          { en: '40 mL/min', fa: '۴۰ میلی‌لیتر بر دقیقه' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'GFR = Clearance_inulin = (U × V) / P = (120 × 1.5) / 2 = 180 / 2 = 90 mL/min.',
          fa: 'نرخ فیلتراسیون گلومرولی برابر با کلیرانس اینولین است: (U × V) / P = (120 × 1.5) / 2 = 90 میلی‌لیتر بر دقیقه.',
        },
      },
      {
        id: 'ani-q3',
        courseId: 'animal-physiology',
        olympiadTopic: { en: 'Cardiac Cycle', fa: 'چرخه قلبی' },
        prompt: {
          en: 'The second heart sound ("dub" / S2) is produced by:',
          fa: 'صدای دوم قلب («تاک» / S2) در اثر کدام رویداد ایجاد می‌شود؟',
        },
        options: [
          { en: 'Closure of the aortic and pulmonary semilunar valves', fa: 'بسته‌شدن دریچه‌های سینی آئورتی و ششی' },
          { en: 'Closure of the mitral and tricuspid AV valves', fa: 'بسته‌شدن دریچه‌های دهلیزی-بطنی میترال و سه‌لختی' },
          { en: 'Atrial contraction at the end of diastole', fa: 'انقباض دهلیزها در پایان دیاستول' },
          { en: 'Rapid ventricular filling', fa: 'پرشدن سریع بطن‌ها' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'S2 marks the onset of ventricular diastole when arterial pressure exceeds ventricular pressure, snapping the semilunar valves shut.',
          fa: 'صدای دوم در آغاز دیاستول بطنی و هنگام بسته‌شدن دریچه‌های سینی آئورتی و سرخرگ ششی شنیده می‌شود.',
        },
      },
      {
        id: 'ani-q4',
        courseId: 'animal-physiology',
        olympiadTopic: { en: 'Endocrinology', fa: 'غدد درون‌ریز' },
        prompt: {
          en: 'Antidiuretic hormone (ADH / vasopressin) reduces urine volume in the collecting duct primarily by:',
          fa: 'هورمون ضد ادراری (ADH) در مجرای جمع‌کننده کلیه چگونه حجم ادرار را کاهش می‌دهد؟',
        },
        options: [
          { en: 'Inserting aquaporin-2 water channels into the apical membrane', fa: 'قرار دادن کانال‌های آبی آکوآپورین-۲ در غشای راسی یاخته‌ها' },
          { en: 'Activating active secretion of water into the lumen', fa: 'فعال‌کردن ترشح فعال آب به درون مجرا' },
          { en: 'Constricting the afferent arteriole to halt filtration', fa: 'تنگ‌کردن سرخرگ آوران برای توقف کامل فیلتراسیون' },
          { en: 'Blocking Na+/K+-ATPase in the proximal tubule', fa: 'مهار پمپ سدیم-پتاسیم در لوله پیچ‌خورده نزدیک' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'ADH binds V2 receptors on principal cells, elevating cAMP and triggering exocytosis of AQP2 vesicles to the apical membrane so water follows the medullary osmotic gradient.',
          fa: 'ADH از طریق گیرنده V2 و افزایش cAMP موجب جابه‌جایی وزیکول‌های حاوی کانال آکوآپورین-۲ به غشای راسی شده و بازجذب اسمزی آب را افزایش می‌دهد.',
        },
      },
    ],
  },

  {
    id: 'plant-physiology',
    title: {
      en: 'Plant Physiology',
      fa: 'فیزیولوژی گیاهی',
    },
    subtitle: {
      en: 'Photosynthesis, phloem pressure-flow & phytohormones',
      fa: 'فتوسنتز، انتقال شیره پرورده و هورمون‌های گیاهی',
    },
    description: {
      en: 'Distinguish C3, C4, and CAM carbon fixation, Münch pressure-flow translocation, and stomatal K+ guard cell mechanics.',
      fa: 'تفاوت چرخه‌های C3، C4 و CAM، فرضیه جریان فشاری مونش و مکانیسم باز و بسته‌شدن روزنه‌ها را بشناسید.',
    },
    imagePath: './src/assets/images/course_plant_physiology_1796245650633.jpg',
    accentLabel: {
      en: 'Botany & Carbon Fixation',
      fa: 'گیاه‌شناسی و فتوسنتز',
    },
    audiences: ['olympiad'],
    lessons: [
      {
        id: 'plt-1',
        courseId: 'plant-physiology',
        order: 1,
        title: {
          en: 'Xylem Cohesion-Tension & Phloem Flow',
          fa: 'کشش تعرقی در چوب و جریان فشاری در آبکش',
        },
        subtitle: {
          en: 'Negative pressure in xylem vs positive turgor in sieve tubes',
          fa: 'فشار منفی در آوند چوبی در برابر فشار مثبت در آوند آبکشی',
        },
        durationMinutes: 6,
        olympiadLevel: {
          en: 'Core Olympiad',
          fa: 'هسته اصلی المپیاد',
        },
        xpReward: 40,
        steps: [
          {
            id: 'plt-1-c1',
            kind: 'concept',
            title: {
              en: 'Opposite Pressure Regimes in Vascular Tissues',
              fa: 'فشارهای متضاد در بافت‌های آوندی گیاه',
            },
            body: {
              en: 'Xylem sap moves upward through dead tracheids and vessel elements under negative hydrostatic tension generated by leaf transpiration. By contrast, phloem sap moves from source to sink through living sieve-tube elements driven by positive osmotic turgor pressure.',
              fa: 'شیره خام در آوندهای چوبی مرده تحت فشار هیدرواستاتیک منفی (کشش ناشی از تعرق) به سمت بالا حرکت می‌کند. در مقابل، شیره پرورده در یاخته‌های زنده آوند آبکشی بر اثر فشار تورژسانس مثبت از منبع به محل مصرف جریان می‌یابد.',
            },
            formula: 'Ψw = Ψs + Ψp   |   Xylem Ψp < 0,  Phloem Ψp > 0',
            keyTakeaway: {
              en: 'Puncturing an active xylem vessel pulls air inward; puncturing a phloem sieve tube exudes sweet sap outward.',
              fa: 'سوراخ‌کردن آوند چوبی فعال باعث مکش هوا به داخل می‌شود، در حالی که سوراخ‌کردن آوند آبکش شیره را به بیرون می‌جهاند.',
            },
            visualId: 'xylem-phloem',
          },
          {
            id: 'plt-1-q1',
            kind: 'question',
            prompt: {
              en: 'During stomatal opening in daylight, what directly drives water influx into guard cells?',
              fa: 'در هنگام بازشدن روزنه در روشنایی روز، چه عاملی مستقیماً باعث ورود آب به سلول‌های نگهبان روزنه می‌شود؟',
            },
            options: [
              { en: 'Active H+ extrusion hyperpolarizes the membrane, driving K+ and Cl- uptake and lowering Ψs', fa: 'خروج فعال +H غشا را هیپرپلاریزه کرده و ورود +K و -Cl پتانسیل اسمزی را کاهش می‌دهد' },
              { en: 'Abscisic acid (ABA) triggers rapid K+ efflux from the vacuole', fa: 'هورمون آبسیزیک اسید خروج سریع پتاسیم از واکوئل را تحریک می‌کند' },
              { en: 'Xylem pressure increases above +2.0 MPa inside leaf mesophyll', fa: 'فشار آوند چوبی در میانبرگ به بالای ۲ مگاپاسکال می‌رسد' },
              { en: 'Cellulose microfibrils dissolve temporarily in the guard cell wall', fa: 'رشته‌های سلولزی دیواره به طور موقت حل می‌شوند' },
            ],
            correctIndex: 0,
            explanation: {
              en: 'Blue-light receptors activate plasma-membrane H+-ATPases. Hyperpolarization opens inward-rectifying K+ channels; accumulating K+, Cl-, and malate lowers Ψs, drawing water in by osmosis.',
              fa: 'نور آبی پمپ‌های پروتونی غشا را فعال می‌کند. با منفی‌تر شدن پتانسیل غشا، کانال‌های پتاسیمی باز شده و تجمع +K، -Cl و مالات، ورود اسمزی آب و تورژسانس را القا می‌کند.',
            },
            xpReward: 20,
          },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 'plt-q1',
        courseId: 'plant-physiology',
        olympiadTopic: { en: 'C4 Photosynthesis', fa: 'فتوسنتز C4' },
        prompt: {
          en: 'In C4 plants (e.g., maize), where does initial CO2 fixation by PEP carboxylase occur, and where does RuBisCO operate?',
          fa: 'در گیاهان C4 (مانند ذرت)، تثبیت اولیه CO2 توسط PEP کربوکسیلاز و فعالیت روبیسکو به ترتیب در کدام یاخته‌ها رخ می‌دهد؟',
        },
        options: [
          { en: 'PEP carboxylase in mesophyll cells; RuBisCO in bundle-sheath cells', fa: 'PEP کربوکسیلاز در یاخته‌های مزوفیل؛ روبیسکو در یاخته‌های غلاف آوندی' },
          { en: 'Both enzymes operate exclusively in bundle-sheath cells', fa: 'هر دو آنزیم منحصراً در یاخته‌های غلاف آوندی' },
          { en: 'RuBisCO in mesophyll cells; PEP carboxylase in epidermal cells', fa: 'روبیسکو در مزوفیل؛ PEP کربوکسیلاز در اپیدرم' },
          { en: 'Separated strictly by day and night within the same cell', fa: 'جداشده در شب و روز در یک یاخته واحد' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'C4 plants spatially separate initial fixation (PEP carboxylase in mesophyll, which has no affinity for O2) from the Calvin cycle (RuBisCO inside low-O2 bundle-sheath cells) to suppress photorespiration.',
          fa: 'گیاهان C4 تثبیت اولیه را در مزوفیل و چرخه کالوین را در یاخته‌های غلاف آوندی انجام می‌دهند تا با تمرکز CO2، تنفس نوری را به حداقل برسانند.',
        },
      },
      {
        id: 'plt-q2',
        courseId: 'plant-physiology',
        olympiadTopic: { en: 'Phytohormones', fa: 'هورمون‌های گیاهی' },
        prompt: {
          en: 'Which hormone ratio in plant tissue culture typically promotes shoot regeneration over root formation?',
          fa: 'در کشت بافت گیاهی، کدام نسبت هورمونی معمولاً تمایز شاخساره را نسبت به ریشه‌زایی تحریک می‌کند؟',
        },
        options: [
          { en: 'High cytokinin-to-auxin ratio', fa: 'نسبت بالای سیتوکینین به اکسین' },
          { en: 'High auxin-to-cytokinin ratio', fa: 'نسبت بالای اکسین به سیتوکینین' },
          { en: 'High abscisic acid-to-gibberellin ratio', fa: 'نسبت بالای آبسیزیک اسید به جیبرلین' },
          { en: 'Pure ethylene treatment without sugars', fa: 'تیمار اتیلن خالص بدون قند' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Classical Skoog & Miller organogenesis shows high cytokinin/auxin triggers shoot buds, high auxin/cytokinin induces roots, and intermediate ratios sustain undifferentiated callus.',
          fa: 'آزمایش کلاسیک اسکوگ و میلر نشان داد نسبت بالای سیتوکینین به اکسین موجب تشکیل جوانه ساقه و نسبت بالای اکسین به سیتوکینین باعث ریشه‌زایی می‌شود.',
        },
      },
      {
        id: 'plt-q3',
        courseId: 'plant-physiology',
        olympiadTopic: { en: 'Photoperiodism', fa: 'نوردوره‌ای' },
        prompt: {
          en: 'A short-day plant with a critical night length of 10 hours is exposed to 11 hours of darkness, interrupted briefly at hour 5 by a flash of red light (660 nm). What happens?',
          fa: 'یک گیاه روزکوتاه با شب بحرانی ۱۰ ساعت در معرض ۱۱ ساعت تاریکی قرار می‌گیرد، اما در ساعت پنجم یک جرقه نور قرمز (۶۶۰ نانومتر) دریافت می‌کند. نتیجه چیست؟',
        },
        options: [
          { en: 'It fails to flower unless immediately followed by far-red (730 nm) light', fa: 'گل نمی‌دهد، مگر اینکه بلافاصله در معرض نور قرمز دور (۷۳۰ نانومتر) قرار گیرد' },
          { en: 'It flowers normally because the total light period was short', fa: 'به طور طبیعی گل می‌دهد زیرا طول روز کوتاه بوده است' },
          { en: 'Far-red light permanently kills phytochrome', fa: 'نور قرمز دور فیتوکروم را برای همیشه غیرفعال می‌کند' },
          { en: 'Chlorophyll breaks down before floral induction', fa: 'کلروفیل پیش از گل‌دهی تجزیه می‌شود' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Short-day plants are actually long-night plants. Red light converts Pr → Pfr, breaking the uninterrupted dark period and inhibiting flowering; a subsequent far-red flash reverts Pfr → Pr, restoring flowering.',
          fa: 'گیاهان روزکوتاه در واقع شب‌بلند هستند. نور قرمز Pr را به Pfr تبدیل کرده و پیوستگی شب را می‌شکند (مانع گل‌دهی می‌شود)، اما تابش فوری قرمز دور اثر آن را خنثی می‌کند.',
        },
      },
      {
        id: 'plt-q4',
        courseId: 'plant-physiology',
        olympiadTopic: { en: 'Mineral Nutrition', fa: 'تغذیه معدنی' },
        prompt: {
          en: 'Why do deficiency symptoms of magnesium (Mg2+) appear first in older, lower leaves rather than young expanding leaves?',
          fa: 'چرا علائم کمبود منیزیم (Mg²⁺) ابتدا در برگ‌های مسن‌تر و پایینی ظاهر می‌شود نه برگ‌های جوان؟',
        },
        options: [
          { en: 'Mg2+ is phloem-mobile and is remobilized from older leaves to growing sinks', fa: 'منیزیم در آوند آبکش متحرک است و از برگ‌های پیر به سمت بخش‌های در حال رشد منتقل می‌شود' },
          { en: 'Mg2+ is completely immobile in the phloem like Ca2+', fa: 'منیزیم مانند کلسیم در آبکش کاملاً غیرمتحرک است' },
          { en: 'Young leaves synthesize chlorophyll without magnesium', fa: 'برگ‌های جوان بدون نیاز به منیزیم کلروفیل می‌سازند' },
          { en: 'Older leaves receive no xylem water flow', fa: 'برگ‌های مسن جریان آوند چوبی دریافت نمی‌کنند' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Mobile nutrients (N, P, K, Mg) are exported via phloem from senescing leaves to young meristems during deficiency, whereas immobile nutrients like Ca2+ show symptoms first in young tissues.',
          fa: 'عناصر متحرک مانند منیزیم در زمان کمبود از طریق آوند آبکش از برگ‌های مسن به برگ‌های جوان منتقل می‌شوند؛ در مقابل علائم کمبود عناصر غیرمتحرک مانند کلسیم ابتدا در برگ‌های جوان دیده می‌شود.',
        },
      },
    ],
  },

  {
    id: 'biochemistry',
    title: {
      en: 'Biochemistry',
      fa: 'بیوشیمی',
    },
    subtitle: {
      en: 'Enzyme kinetics, metabolic regulation & acid-base buffers',
      fa: 'سینتیک آنزیمی، تنظیم متابولیسم و توازن اسید و باز',
    },
    description: {
      en: 'Master Michaelis-Menten inhibition, allosteric control of glycolysis, protein folding, and physiological Henderson-Hasselbalch buffering.',
      fa: 'مهار آنزیمی میکائلیس-منتن، تنظیم آلوستریک گلیکولیز، ساختار پروتئین و بافرهای فیزیولوژیک را برای علوم پایه پزشکی و المپیاد بیاموزید.',
    },
    imagePath: './src/assets/images/course_biochemistry_1796305658162.jpg',
    accentLabel: {
      en: 'Enzymology & Metabolism',
      fa: 'آنزیم‌شناسی و متابولیسم',
    },
    audiences: ['medical', 'olympiad'],
    lessons: [
      {
        id: 'bio-1',
        courseId: 'biochemistry',
        order: 1,
        title: {
          en: 'Enzyme Kinetics & Reversible Inhibition',
          fa: 'سینتیک آنزیمی و مهار برگشت‌پذیر',
        },
        subtitle: {
          en: 'Distinguishing competitive vs non-competitive inhibitors on Km and Vmax',
          fa: 'تفکیک مهار رقابتی و غیررقابتی بر Km و Vmax',
        },
        durationMinutes: 6,
        olympiadLevel: {
          en: 'Pre-Clinical & IBO',
          fa: 'علوم پایه و المپیاد',
        },
        xpReward: 40,
        steps: [
          {
            id: 'bio-1-c1',
            kind: 'concept',
            title: {
              en: 'Competitive vs Pure Non-Competitive Kinetics',
              fa: 'تغییرات Km و Vmax در مهار رقابتی و غیررقابتی',
            },
            body: {
              en: 'A competitive inhibitor resembles the substrate and binds only the free enzyme active site: high [S] can outcompete it, so Vmax stays unchanged while apparent Km increases. A pure non-competitive inhibitor binds an allosteric site on both E and ES equally, lowering Vmax without altering Km.',
              fa: 'مهارکننده رقابتی تنها به جایگاه فعال آنزیم آزاد متصل می‌شود؛ بنابراین با افزایش غلظت سوبسترا می‌توان اثر آن را خنثی کرد (Vmax ثابت و Km ظاهری افزایش می‌یابد). اما مهارکننده غیررقابتی خالص به جایگاه آلوستریک در E و ES به یک اندازه متصل شده، Vmax را کاهش می‌دهد و Km را تغییر نمی‌دهد.',
            },
            formula: 'v0 = (Vmax · [S]) / (Km + [S])',
            keyTakeaway: {
              en: 'On a Lineweaver-Burk double-reciprocal plot, competitive lines cross on the y-axis (1/Vmax); non-competitive lines cross on the x-axis (-1/Km).',
              fa: 'در نمودار لاین‌ویور-برک، خطوط مهار رقابتی روی محور عرض‌ها (1/Vmax) و خطوط مهار غیررقابتی روی محور طول‌ها (-1/Km) یکدیگر را قطع می‌کنند.',
            },
            visualId: 'michaelis-menten',
          },
          {
            id: 'bio-1-q1',
            kind: 'question',
            prompt: {
              en: 'Statin drugs structurally mimic HMG-CoA and compete directly for the active site of HMG-CoA reductase. How does a statin alter enzyme kinetics?',
              fa: 'داروهای استاتین از نظر ساختاری شبیه HMG-CoA هستند و مستقیماً برای جایگاه فعال آنزیم HMG-CoA ردوکتاز رقابت می‌کنند. این دارو چه اثری بر سینتیک آنزیم دارد؟',
            },
            options: [
              { en: 'Increases apparent Km; Vmax remains unchanged', fa: 'افزایش Km ظاهری و ثابت ماندن Vmax' },
              { en: 'Decreases Vmax; Km remains unchanged', fa: 'کاهش Vmax و ثابت ماندن Km' },
              { en: 'Decreases both Km and Vmax equally', fa: 'کاهش هم‌زمان و برابر Km و Vmax' },
              { en: 'Increases Vmax and lowers Km', fa: 'افزایش Vmax و کاهش Km' },
            ],
            correctIndex: 0,
            explanation: {
              en: 'Because statins are classic competitive inhibitors, more substrate is needed to reach half-maximal velocity (higher apparent Km), yet saturating substrate still achieves the original Vmax.',
              fa: 'استاتین‌ها مهارکننده‌های رقابتی کلاسیک هستند؛ بنابراین برای رسیدن به نصف سرعت بیشینه به سوبسترای بیشتری نیاز است (افزایش Km ظاهری)، اما در غلظت بسیار بالای سوبسترا Vmax تغییری نمی‌کند.',
            },
            xpReward: 20,
          },
        ],
      },
      {
        id: 'bio-2',
        courseId: 'biochemistry',
        order: 2,
        title: {
          en: 'Allosteric Control of Glycolysis',
          fa: 'تنظیم آلوستریک مسیر گلیکولیز',
        },
        subtitle: {
          en: 'PFK-1, Fructose-2,6-bisphosphate, and energy charge',
          fa: 'نقش PFK-1، فروکتوز-۲و۶-بیس‌فسفات و بار انرژی سلول',
        },
        durationMinutes: 6,
        olympiadLevel: {
          en: 'Medical & Olympiad',
          fa: 'پزشکی و المپیاد',
        },
        xpReward: 40,
        steps: [
          {
            id: 'bio-2-c1',
            kind: 'concept',
            title: {
              en: 'Phosphofructokinase-1 (PFK-1) as the Committed Gatekeeper',
              fa: 'آنزیم PFK-1 به عنوان نقطه کنترل اصلی گلیکولیز',
            },
            body: {
              en: 'PFK-1 catalyzes the rate-limiting, irreversible phosphorylation of fructose-6-phosphate to fructose-1,6-bisphosphate. High ATP and citrate inhibit PFK-1 (signaling abundant energy), whereas AMP and fructose-2,6-bisphosphate potently activate it.',
              fa: 'آنزیم فسفوفروکتوکیناز-۱ (PFK-1) مرحله محدودکننده سرعت در گلیکولیز را کاتالیز می‌کند. سطوح بالای ATP و سیترات این آنزیم را مهار می‌کنند، در حالی که AMP و به‌ویژه فروکتوز-۲و۶-بیس‌فسفات (تحت اثر انسولین) فعال‌کننده‌های بسیار قوی آن هستند.',
            },
            formula: 'Fructose-6-P + ATP  →  Fructose-1,6-BP + ADP   (PFK-1)',
            keyTakeaway: {
              en: 'Insulin signaling in hepatocytes elevates fructose-2,6-bisphosphate, overriding high-ATP inhibition to drive glycolysis.',
              fa: 'انسولین در سلول‌های کبدی غلظت فروکتوز-۲و۶-بیس‌فسفات را بالا می‌برد تا با غلبه بر مهار ATP، گلیکولیز فعال شود.',
            },
          },
          {
            id: 'bio-2-q1',
            kind: 'question',
            prompt: {
              en: 'In a resting liver cell with high citrate and high ATP, which metabolite most strongly stimulates PFK-1 after a carbohydrate-rich meal?',
              fa: 'در یک سلول کبدی پس از وعده غذایی سرشار از کربوهیدرات، کدام متابولیت با بیشترین قدرت آنزیم PFK-1 را تحریک می‌کند؟',
            },
            options: [
              { en: 'Fructose-2,6-bisphosphate', fa: 'فروکتوز-۲و۶-بیس‌فسفات' },
              { en: 'Acetyl-CoA', fa: 'استیل-کوآ' },
              { en: 'Glucose-6-phosphate', fa: 'گلوکز-۶-فسفات' },
              { en: 'NADH', fa: 'NADH' },
            ],
            correctIndex: 0,
            explanation: {
              en: 'Fructose-2,6-bisphosphate is the most potent allosteric activator of PFK-1 (and simultaneously inhibits FBPase-1, preventing futile cycling).',
              fa: 'فروکتوز-۲و۶-بیس‌فسفات قوی‌ترین فعال‌کننده آلوستریک PFK-1 است و هم‌زمان آنزیم مقابل در گلوکونئوژنز (FBPase-1) را مهار می‌کند.',
            },
            xpReward: 20,
          },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 'bio-q1',
        courseId: 'biochemistry',
        olympiadTopic: { en: 'Acid-Base Buffers', fa: 'بافرهای اسید و باز' },
        prompt: {
          en: 'An amino acid side chain has pKa = 6.1. At physiological arterial blood pH 7.4, approximately what ratio of deprotonated base [A-] to protonated acid [HA] exists?',
          fa: 'زنجیره جانبی یک آمینواسید دارای pKa = 6.1 است. در pH خون شریانی ۷٫۴، نسبت باز مزدوج [⁻A] به اسید [HA] تقریباً چقدر است؟',
        },
        options: [
          { en: '20 : 1 (predominantly deprotonated)', fa: '۲۰ به ۱ (عمدتاً دپروتونه)' },
          { en: '1 : 20 (predominantly protonated)', fa: '۱ به ۲۰ (عمدتاً پروتونه)' },
          { en: '1 : 1 (equal concentrations)', fa: '۱ به ۱ (غلظت برابر)' },
          { en: '100 : 1', fa: '۱۰۰ به ۱' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'By Henderson-Hasselbalch: pH = pKa + log([A-]/[HA]) → 7.4 - 6.1 = 1.3 = log([A-]/[HA]) → [A-]/[HA] = 10^1.3 ≈ 20.',
          fa: 'بر اساس معادله هندرسون-هاسلباخ: log([A⁻]/[HA]) = 7.4 - 6.1 = 1.3 بنابراین نسبت برابر با 10^1.3 ≈ 20 است.',
        },
      },
      {
        id: 'bio-q2',
        courseId: 'biochemistry',
        olympiadTopic: { en: 'Amino Acids', fa: 'ساختار آمینواسیدها' },
        prompt: {
          en: 'Glutamate has pKa1 (α-COOH) = 2.2, pKaR (side chain) = 4.3, and pKa2 (α-NH3+) = 9.7. What is its isoelectric point (pI)?',
          fa: 'گلوتامات دارای مقادیر pKa1=2.2، pKaR=4.3 و pKa2=9.7 است. نقطه ایزوالکتریک (pI) آن کدام است؟',
        },
        options: [
          { en: '3.25', fa: '۳٫۲۵' },
          { en: '5.95', fa: '۵٫۹۵' },
          { en: '7.00', fa: '۷٫۰۰' },
          { en: '5.40', fa: '۵٫۴۰' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'For an acidic amino acid, the neutral zwitterion sits between the two acidic pKa values: pI = (2.2 + 4.3) / 2 = 3.25.',
          fa: 'برای آمینواسیدهای اسیدی، فرم خنثی (زویتریون) بین دو pKa اسیدی قرار دارد: pI = (2.2 + 4.3) / 2 = 3.25.',
        },
      },
      {
        id: 'bio-q3',
        courseId: 'biochemistry',
        olympiadTopic: { en: 'Enzyme Inhibition', fa: 'مهار آنزیمی' },
        prompt: {
          en: 'An uncompetitive inhibitor binds exclusively to the enzyme-substrate (ES) complex. How do Vmax and apparent Km change?',
          fa: 'یک مهارکننده نامتقارن (Uncompetitive) منحصراً به کمپلکس آنزیم-سوبسترا (ES) متصل می‌شود. Vmax و Km ظاهری چگونه تغییر می‌کنند؟',
        },
        options: [
          { en: 'Both Vmax and Km decrease by the same factor', fa: 'هر دو مقدار Vmax و Km به یک نسبت کاهش می‌یابند' },
          { en: 'Vmax increases and Km increases', fa: 'هر دو مقدار Vmax و Km افزایش می‌یابند' },
          { en: 'Vmax stays constant and Km increases', fa: 'Vmax ثابت و Km افزایش می‌یابد' },
          { en: 'Km stays constant and Vmax decreases', fa: 'Km ثابت و Vmax کاهش می‌یابد' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Uncompetitive binding pulls equilibrium toward ES (lowering apparent Km) while rendering part of the enzyme inactive (lowering Vmax), producing parallel lines on a Lineweaver-Burk plot.',
          fa: 'اتصال به ES تعادل را به سمت تشکیل ES می‌کشد (کاهش Km) و هم‌زمان کسر آنزیم فعال را کم می‌کند (کاهش Vmax)؛ در نتیجه خطوط موازی ایجاد می‌شود.',
        },
      },
      {
        id: 'bio-q4',
        courseId: 'biochemistry',
        olympiadTopic: { en: 'Clinical Metabolism', fa: 'متابولیسم بالینی' },
        prompt: {
          en: 'Thiamine pyrophosphate (vitamin B1) is an essential cofactor for which mitochondrial enzyme linking glycolysis to the citric acid cycle?',
          fa: 'تیامین پیروفسفات (ویتامین B1) کوفاکتور ضروری کدام کمپلکس آنزیمی میتوکندریایی برای اتصال گلیکولیز به چرخه کربس است؟',
        },
        options: [
          { en: 'Pyruvate dehydrogenase complex (PDH)', fa: 'کمپلکس پیرووات دهیدروژناز (PDH)' },
          { en: 'Succinate dehydrogenase', fa: 'سوکسینات دهیدروژناز' },
          { en: 'Hexokinase', fa: 'هگزوکیناز' },
          { en: 'Lactate dehydrogenase', fa: 'لاکتات دهیدروژناز' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Both PDH and α-ketoglutarate dehydrogenase require TPP (B1), lipoic acid, CoA, FAD, and NAD+. Thiamine deficiency impairs pyruvate oxidation, leading to lactic acidosis.',
          fa: 'آنزیم پیرووات دهیدروژناز (PDH) برای دکربوکسیلاسیون اکسیداتیو پیرووات به استیل-کوآ به ویتامین B1 نیاز دارد و کمبود آن موجب اسیدوز لاکتیک می‌شود.',
        },
      },
    ],
  },

  {
    id: 'classical-molecular-genetics',
    title: {
      en: 'Classical & Molecular Genetics',
      fa: 'ژنتیک کلاسیک و مولکولی',
    },
    subtitle: {
      en: 'Pedigrees, chi-square linkage, PCR & clinical diagnostics',
      fa: 'شجره‌نامه، آزمون کای‌اسکوئر، PCR و ژنتیک پزشکی',
    },
    description: {
      en: 'Solve clinical and olympiad pedigree risks, statistical linkage tests, PCR primer design, and CRISPR/Sanger sequencing problems.',
      fa: 'تحلیل احتمال در شجره‌نامه‌های بالینی و المپیاد، آزمون آماری پیوستگی ژنی، طراحی پرایمر PCR و توالی‌یابی سنگر را تمرین کنید.',
    },
    imagePath: './src/assets/images/course_classical_genetics_1796305660073.jpg',
    accentLabel: {
      en: 'Pedigrees & Diagnostics',
      fa: 'شجره‌نامه و تشخیص مولکولی',
    },
    audiences: ['medical', 'olympiad'],
    lessons: [
      {
        id: 'cmg-1',
        courseId: 'classical-molecular-genetics',
        order: 1,
        title: {
          en: 'Pedigree Modes & Conditional Probability',
          fa: 'الگوهای شجره‌نامه و احتمال شرطی',
        },
        subtitle: {
          en: 'Distinguishing autosomal vs X-linked inheritance and carrier odds',
          fa: 'تشخیص توارث اتوزومی از وابسته به X و محاسبه ریسک ناقل بودن',
        },
        durationMinutes: 6,
        olympiadLevel: {
          en: 'Medical & Olympiad',
          fa: 'پزشکی و المپیاد',
        },
        xpReward: 40,
        steps: [
          {
            id: 'cmg-1-c1',
            kind: 'concept',
            title: {
              en: 'Three Rules for Rapid Pedigree Classification',
              fa: 'سه قاعده طلایی برای تشخیص نوع وراثت در شجره‌نامه',
            },
            body: {
              en: '1) Unaffected parents having an affected child rules out dominant inheritance (unless incomplete penetrance/de novo). 2) Father-to-son transmission immediately rules out X-linked inheritance. 3) An affected father passing a trait to 100% of his daughters and 0% of his sons strongly indicates X-linked dominance.',
              fa: '۱) تولد فرزند بیمار از والدین سالم نشان‌دهنده وراثت مغلوب است. ۲) انتقال صفت از پدر به پسر، وراثت وابسته به X را فوراً رد می‌کند. ۳) انتقال صفت از پدر بیمار به تمام دختران و هیچ‌یک از پسران نشانه بارز توارث غالب وابسته به X است.',
            },
            formula: 'P(Aa | unaffected sibling of aa) = 2/3',
            keyTakeaway: {
              en: 'When two Aa carriers have an unaffected child, exclude aa from the sample space: the chance the healthy sibling is a carrier is 2/3, not 1/2.',
              fa: 'وقتی دو والد ناقل (Aa) فرزند سالمی دارند، حالت aa حذف می‌شود؛ بنابراین احتمال ناقل بودن فرزند سالم برابر با ۲/۳ است، نه ۱/۲.',
            },
            visualId: 'pedigree-pcr',
          },
          {
            id: 'cmg-1-q1',
            kind: 'question',
            prompt: {
              en: 'Two phenotypically normal parents have a daughter with cystic fibrosis (autosomal recessive). Their healthy son marries a known carrier (Aa). What is the probability their first child is affected?',
              fa: 'پدر و مادری سالم دختری مبتلا به فیبروز کیستیک (اتوزومی مغلوب) دارند. پسر سالم آن‌ها با زنی ناقل (Aa) ازدواج می‌کند. احتمال ابتلای اولین فرزندشان چقدر است؟',
            },
            options: [
              { en: '1/6 (≈ 16.7%)', fa: '۱/۶ (حدود ۱۶٫۷٪)' },
              { en: '1/4 (25.0%)', fa: '۱/۴ (۲۵٪)' },
              { en: '1/8 (12.5%)', fa: '۱/۸ (۱۲٫۵٪)' },
              { en: '1/12 (≈ 8.3%)', fa: '۱/۱۲ (حدود ۸٫۳٪)' },
            ],
            correctIndex: 0,
            explanation: {
              en: 'Both parents must be Aa. Because the son is unaffected, his probability of being Aa is 2/3. If he is Aa and his spouse is Aa, the chance of an aa child is 1/4. Combined probability = (2/3) × (1/4) = 2/12 = 1/6.',
              fa: 'هر دو والد حتماً Aa هستند. چون پسر سالم است، احتمال ناقل بودن او ۲/۳ است. اگر او ناقل باشد، احتمال تولد فرزند aa با همسر ناقل ۱/۴ می‌شود؛ پس احتمال کل برابر با (2/3) × (1/4) = 1/6 است.',
            },
            xpReward: 25,
          },
        ],
      },
      {
        id: 'cmg-2',
        courseId: 'classical-molecular-genetics',
        order: 2,
        title: {
          en: 'PCR Amplification & Molecular Diagnostics',
          fa: 'واکنش زنجیره‌ای پلیمراز (PCR) و تشخیص مولکولی',
        },
        subtitle: {
          en: 'Primer orientation, Taq polymerase, and exponential copy math',
          fa: 'جهت‌گیری پرایمرها، پلیمراز مقاوم به حرارت و محاسبه تعداد نسخه‌ها',
        },
        durationMinutes: 5,
        olympiadLevel: {
          en: 'Clinical Molecular',
          fa: 'مولکولی و بالینی',
        },
        xpReward: 35,
        steps: [
          {
            id: 'cmg-2-c1',
            kind: 'concept',
            title: {
              en: 'Designing Forward and Reverse PCR Primers',
              fa: 'اصول طراحی پرایمرهای رفت و برگشت در PCR',
            },
            body: {
              en: 'PCR amplifies the target DNA region flanked by two primers whose 3′-OH ends point inward toward each other. The forward primer matches the 5′→3′ top strand, while the reverse primer is the reverse-complement of the 3′ end of the top strand.',
              fa: 'در PCR، دو پرایمر طوری طراحی می‌شوند که پایانه‌های ′3-OH آن‌ها رو به سمت یکدیگر و به طرف قطعه هدف باشند. پرایمر رفت هم‌توالی با ابتدای ′5 رشته بالا و پرایمر برگشت مکمل معکوس انتهای ′3 رشته بالا است.',
            },
            formula: 'Target amplicons after n cycles ≈ 2^n - 2n',
            keyTakeaway: {
              en: 'Always align primer 3′ ends facing inward; primers pointing outward produce zero exponential amplicons.',
              fa: 'همواره انتهای ′3 هر دو پرایمر باید رو به داخل قطعه هدف باشد؛ در غیر این صورت تکثیر نمایی رخ نمی‌دهد.',
            },
          },
          {
            id: 'cmg-2-q1',
            kind: 'question',
            prompt: {
              en: 'Starting with 1 double-stranded DNA template molecule, how many double-stranded copies exist theoretically after 10 ideal PCR cycles?',
              fa: 'با شروع از ۱ مولکول DNA دورشته‌ای الگو، پس از ۱۰ چرخه ایده‌آل PCR چند کپی دورشته‌ای به دست می‌آید؟',
            },
            options: [
              { en: '1,024 copies (2^10)', fa: '۱۰۲۴ کپی (2¹⁰)' },
              { en: '20 copies (2 × 10)', fa: '۲۰ کپی' },
              { en: '512 copies (2^9)', fa: '۵۱۲ کپی (2⁹)' },
              { en: '100 copies (10^2)', fa: '۱۰۰ کپی' },
            ],
            correctIndex: 0,
            explanation: {
              en: 'Each PCR cycle doubles the total DNA copy count: N = N0 × 2^n = 1 × 2^10 = 1,024 double-stranded molecules.',
              fa: 'در هر چرخه تعداد نسخه‌های DNA دو برابر می‌شود؛ بنابراین پس از ۱۰ چرخه تعداد کل برابر با 2¹⁰ = 1024 مولکول است.',
            },
            xpReward: 20,
          },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 'cmg-q1',
        courseId: 'classical-molecular-genetics',
        olympiadTopic: { en: 'Sanger Sequencing', fa: 'توالی‌یابی سنگر' },
        prompt: {
          en: 'Why do dideoxynucleoside triphosphates (ddNTPs) terminate DNA chain elongation during Sanger sequencing?',
          fa: 'چرا دی‌دئوکسی نوکلئوتیدها (ddNTP) در روش سنگر باعث توقف سنتز رشته DNA می‌شوند؟',
        },
        options: [
          { en: 'They lack a 3′-OH group needed to form the next phosphodiester bond', fa: 'فاقد گروه ′3-OH برای تشکیل پیوند فسفودی‌استر بعدی هستند' },
          { en: 'They lack a 5′-triphosphate group to supply energy', fa: 'فاقد گروه تری‌فسفات در پایانه ′5 هستند' },
          { en: 'They permanently denature DNA polymerase', fa: 'آنزیم DNA پلیمراز را برای همیشه واسرشته می‌کنند' },
          { en: 'They replace thymine with uracil during replication', fa: 'به جای تیمین یوراسیل قرار می‌دهند' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'DNA polymerase requires a free 3′-hydroxyl (-OH) on the growing strand to attack the α-phosphate of the incoming dNTP. Without a 3′-OH, elongation halts at that nucleotide.',
          fa: 'DNA پلیمراز برای افزودن نوکلئوتید جدید به گروه ′3-OH آزاد نیاز دارد؛ نبود اکسیژن در کربن ′3 موجب توقف قطعی طویل‌شدن رشته می‌شود.',
        },
      },
      {
        id: 'cmg-q2',
        courseId: 'classical-molecular-genetics',
        olympiadTopic: { en: 'Chi-Square Test', fa: 'آزمون کای‌اسکوئر' },
        prompt: {
          en: 'In a chi-square goodness-of-fit test on an F2 cross with 4 phenotypic classes (9:3:3:1), how many degrees of freedom (df) should be used?',
          fa: 'در آزمون کای‌اسکوئر (χ²) برای بررسی نسبت فنوتیپی ۹:۳:۳:۱ در نسل F2 با ۴ دسته فنوتیپی، درجه آزادی (df) چند است؟',
        },
        options: [
          { en: 'df = 3 (number of classes - 1)', fa: '۳ (تعداد دسته‌ها منهای یک)' },
          { en: 'df = 4', fa: '۴' },
          { en: 'df = 1', fa: '۱' },
          { en: 'df = 2', fa: '۲' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Degrees of freedom for a goodness-of-fit test equals k - 1, where k is the number of independent phenotypic categories (4 - 1 = 3).',
          fa: 'درجه آزادی در آزمون نیکویی برازش برابر با تعداد دسته‌های فنوتیپی منهای ۱ است؛ پس ۴ منهای ۱ برابر ۳ می‌شود.',
        },
      },
      {
        id: 'cmg-q3',
        courseId: 'classical-molecular-genetics',
        olympiadTopic: { en: 'CRISPR-Cas9', fa: 'فناوری کریسپر' },
        prompt: {
          en: 'In CRISPR-Cas9 genome editing, what sequence immediately adjacent to the target DNA is strictly required for Cas9 to cleave?',
          fa: 'در ویرایش ژنوم با CRISPR-Cas9، حضور کدام توالی در مجاورت جایگاه هدف برای برش توسط Cas9 الزامی است؟',
        },
        options: [
          { en: 'A Protospacer Adjacent Motif (PAM, e.g., 5′-NGG-3′)', fa: 'توالی PAM (مانند ′3-NGG-′5)' },
          { en: 'A poly-A tail at the 3′ end of genomic DNA', fa: 'دم پلی-A در انتهای ′3 DNA ژنومی' },
          { en: 'A Shine-Dalgarno ribosomal binding box', fa: 'توالی شاین-دالگارنو' },
          { en: 'A methylated CpG island', fa: 'جزیره CpG متیله‌شده' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Cas9 scans duplex DNA for a PAM sequence (5′-NGG-3′ for SpCas9) before unwinding the target to check complementarity with the guide RNA.',
          fa: 'پروتئین Cas9 پیش از بازکردن دورشته DNA و بررسی جفت‌شدن با RNA راهنما، باید توالی کوتاه PAM را شناسایی کند تا برش انجام شود.',
        },
      },
      {
        id: 'cmg-q4',
        courseId: 'classical-molecular-genetics',
        olympiadTopic: { en: 'Clinical Genetics', fa: 'ژنتیک پزشکی' },
        prompt: {
          en: 'A boy has Duchenne muscular dystrophy (X-linked recessive). Neither parent is affected, and maternal grandparents are unaffected. Where is the mutation most likely carried?',
          fa: 'پسری مبتلا به دیستروفی عضلانی دوشن (مغلوب وابسته به X) است و والدینش سالم‌اند. کدام حالت محتمل‌تر است؟',
        },
        options: [
          { en: 'His mother is an obligate/probable carrier, or a de novo mutation occurred on his maternal X', fa: 'مادر او ناقل است یا جهش جدیدی روی کروموزوم X مادری رخ داده است' },
          { en: 'His father passed the X-linked allele to him', fa: 'پدرش آلل بیماری را روی کروموزوم X به او منتقل کرده است' },
          { en: 'Both parents must be homozygous recessive', fa: 'هر دو والد باید هموزیگوت مغلوب باشند' },
          { en: 'The boy inherited two defective Y chromosomes', fa: 'پسر دو کروموزوم Y معیوب دریافت کرده است' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Males inherit their single X chromosome from their mother and their Y chromosome from their father; therefore an X-linked recessive allele always comes via the maternal X (inherited carrier or de novo).',
          fa: 'پسران کروموزوم X را منحصراً از مادر و کروموزوم Y را از پدر دریافت می‌کنند؛ بنابراین آلل وابسته به X همواره از طریق کروموزوم X مادری منتقل می‌شود.',
        },
      },
    ],
  },

  {
    id: 'evolution-systematics',
    title: {
      en: 'Evolution & Systematics',
      fa: 'تکامل و سیستماتیک',
    },
    subtitle: {
      en: 'Cladistics, parsimony trees, speciation & selection',
      fa: 'کلادیستیک، اصل پارسیمونی، گونه‌زایی و انتخاب طبیعی',
    },
    description: {
      en: 'Analyze monophyletic vs paraphyletic groups, construct minimum-step cladograms, and evaluate selection and speciation models.',
      fa: 'گروه‌های تک‌تبار و پیراتبار را تفکیک کنید، درخت‌های فیلوژنتیکی با کمترین تغییر تکاملی بسازید و سازوکارهای گونه‌زایی را تحلیل کنید.',
    },
    imagePath: './src/assets/images/course_evolution_systematics_1796305659306.jpg',
    accentLabel: {
      en: 'Phylogenetics & Evolution',
      fa: 'فیلوژنی و تکامل',
    },
    audiences: ['olympiad'],
    lessons: [
      {
        id: 'evo-1',
        courseId: 'evolution-systematics',
        order: 1,
        title: {
          en: 'Cladistics, Monophyly & Parsimony',
          fa: 'کلادیستیک، تک‌تباری و اصل پارسیمونی',
        },
        subtitle: {
          en: 'Synapomorphies vs homoplasy and reading phylogenetic nodes',
          fa: 'هم‌جدنوایی‌ها (سیناپومورفی)، همگرایی و خواندن گره‌های درخت',
        },
        durationMinutes: 6,
        olympiadLevel: {
          en: 'Core Olympiad',
          fa: 'هسته اصلی المپیاد',
        },
        xpReward: 40,
        steps: [
          {
            id: 'evo-1-c1',
            kind: 'concept',
            title: {
              en: 'Monophyletic, Paraphyletic & Polyphyletic Taxa',
              fa: 'تفاوت گروه‌های تک‌تبار، پیراتبار و چندتبار',
            },
            body: {
              en: 'A monophyletic group (clade) includes an ancestor and ALL of its descendants, defined by shared derived traits (synapomorphies). A paraphyletic group includes an ancestor and SOME (but not all) descendants—for example, traditional "Reptilia" excluding birds. A polyphyletic group unites taxa without including their common ancestor.',
              fa: 'گروه تک‌تبار (کلاد) شامل یک جد مشترک و تمام نوادگان آن است و بر پایه صفات اشتقاقی مشترک (سیناپومورفی) تعریف می‌شود. گروه پیراتبار شامل جد مشترک اما تنها بخشی از نوادگان است (مثل خزندگان سنتی بدون پرندگان). گروه چندتبار جد مشترک نزدیک را دربرنمی‌گیرد.',
            },
            formula: 'Parsimony Score = Minimum evolutionary character transitions',
            keyTakeaway: {
              en: 'Rotating branches freely around any internal node does NOT change evolutionary relationships on a cladogram.',
              fa: 'چرخاندن شاخه‌ها حول هر گره درونی درخت فیلوژنتیک، هیچ تغییری در روابط خویشاوندی ایجاد نمی‌کند.',
            },
            visualId: 'phylogeny-cladogram',
          },
          {
            id: 'evo-1-q1',
            kind: 'question',
            prompt: {
              en: 'Birds evolved from theropod dinosaurs inside the reptilian clade. Grouping turtles, lizards, and crocodilians together as "Reptiles" while excluding birds creates what kind of taxon?',
              fa: 'پرندگان از دایناسورهای تروپود در شاخه خزندگان تکامل یافته‌اند. اگر لاک‌پشت‌ها، مارمولک‌ها و کروکودیل‌ها را بدون پرندگان در گروه «خزندگان» قرار دهیم، این گروه چه نوع تاکسونی است؟',
            },
            options: [
              { en: 'Paraphyletic group', fa: 'گروه پیراتبار (Paraphyletic)' },
              { en: 'Monophyletic clade', fa: 'گروه تک‌تبار (Monophyletic)' },
              { en: 'Polyphyletic group', fa: 'گروه چندتبار (Polyphyletic)' },
              { en: 'Sister outgroup', fa: 'گروه برون‌تبار خواهر' },
            ],
            correctIndex: 0,
            explanation: {
              en: 'The group includes the most recent common ancestor of all reptiles and most descendants, but omits one descendant lineage (birds), making it classically paraphyletic.',
              fa: 'این گروه جد مشترک همه آن‌ها را شامل می‌شود اما یکی از شاخه‌های نواده یعنی پرندگان را حذف کرده است؛ پس یک گروه پیراتبار است.',
            },
            xpReward: 20,
          },
        ],
      },
      {
        id: 'evo-2',
        courseId: 'evolution-systematics',
        order: 2,
        title: {
          en: 'Modes of Selection & Sympatric Speciation',
          fa: 'انواع انتخاب طبیعی و گونه‌زایی هم‌جا',
        },
        subtitle: {
          en: 'Disruptive selection, allopolyploidy, and reproductive barriers',
          fa: 'انتخاب گسلنده، آلوپلی‌پلوئیدی و سدهای تولیدمثلی',
        },
        durationMinutes: 6,
        olympiadLevel: {
          en: 'Competition Standard',
          fa: 'استاندارد المپیاد',
        },
        xpReward: 35,
        steps: [
          {
            id: 'evo-2-c1',
            kind: 'concept',
            title: {
              en: 'Instant Sympatric Speciation via Allopolyploidy in Plants',
              fa: 'گونه‌زایی آنی هم‌جا از طریق آلوپلی‌پلوئیدی در گیاهان',
            },
            body: {
              en: 'While geographic separation drives allopatric speciation, plants frequently undergo sympatric speciation when two distinct species hybridize (producing a sterile F1) followed by chromosome doubling. The resulting fertile allopolyploid is immediately reproductively isolated from both parent species.',
              fa: 'در حالی که جدایی جغرافیایی عامل گونه‌زایی دگرجاست، در گیاهان آمیزش دو گونه و سپس دو برابر شدن عدد کروموزومی (آلوپلی‌پلوئیدی) یک گونه بارور جدید می‌سازد که بلافاصله با هر دو والد جدایی تولیدمثلی پیدا می‌کند.',
            },
            formula: 'Species A (2n=14) × Species B (2n=18) → Sterile hybrid (16) → Fertile Allotetraploid (2n=32)',
            keyTakeaway: {
              en: 'Backcrossing a tetraploid (4n) with a diploid parent (2n) yields sterile triploid (3n) offspring—a postzygotic reproductive barrier.',
              fa: 'آمیزش گونه تتراپلوئید (4n) با والد دیپلوئید (2n) نتاج تریپلوئید (3n) عقیم می‌سازد که یک سد پس‌زیگوتی است.',
            },
          },
          {
            id: 'evo-2-q1',
            kind: 'question',
            prompt: {
              en: 'In a bird population feeding on either very small soft seeds or very large hard seeds (with few medium seeds), individuals with extreme beak sizes survive best. Which selection mode is acting?',
              fa: 'در جمعیتی از پرندگان که منابع غذایی تنها دانه‌های بسیار کوچک نرم یا بسیار بزرگ سخت هستند، پرندگان با منقارهای بسیار کوچک یا بسیار بزرگ بقای بیشتری دارند. کدام نوع انتخاب طبیعی فعال است؟',
            },
            options: [
              { en: 'Disruptive (diversifying) selection', fa: 'انتخاب گسلنده (Disruptive)' },
              { en: 'Stabilizing selection', fa: 'انتخاب پایدارکننده' },
              { en: 'Directional selection', fa: 'انتخاب جهت‌دار' },
              { en: 'Neutral genetic drift', fa: 'رانش ژنی خنثی' },
            ],
            correctIndex: 0,
            explanation: {
              en: 'Disruptive selection favors both phenotypic extremes over intermediate phenotypes, maintaining bimodal variation and potentially driving sympatric divergence.',
              fa: 'انتخاب گسلنده هر دو فنوتیپ حدی را بر فنوتیپ میانی ترجیح می‌دهد و می‌تواند زمینه‌ساز واگرایی گونه‌ای شود.',
            },
            xpReward: 20,
          },
        ],
      },
    ],
    quizQuestions: [
      {
        id: 'evo-q1',
        courseId: 'evolution-systematics',
        olympiadTopic: { en: 'Phylogenetics', fa: 'فیلوژنتیک' },
        prompt: {
          en: 'The streamlined body shape of dolphins (mammals) and sharks (cartilaginous fish) is an example of:',
          fa: 'شکل دوکی‌شکل بدن در دلفین‌ها (پستانداران) و کوسه‌ها (ماهیان غضروفی) نمونه‌ای از کدام پدیده است؟',
        },
        options: [
          { en: 'Convergent evolution producing analogous structures (homoplasy)', fa: 'تکامل همگرا و پیدایش ساختارهای آنالوگ (هم‌نوایی)' },
          { en: 'Shared ancestral homology inherited from a streamlined mammal', fa: 'همولوژی به ارث رسیده از جد مشترک پستاندار' },
          { en: 'Adaptive radiation within a single monophyletic order', fa: 'تشعشع سازشی در یک راسته تک‌تبار' },
          { en: 'Founder effect following allopatric isolation', fa: 'اثر بنیان‌گذار پس از جدایی جغرافیایی' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Similar hydrodynamic selective pressures independently shaped non-homologous lineages, creating analogous traits (homoplasy), not synapomorphies.',
          fa: 'فشار انتخابی مشابه محیط آبی موجب تکامل مستقل شکل دوکی در دو رده غیرهم‌تبار شده است که به آن تکامل همگرا و ساختار آنالوگ می‌گویند.',
        },
      },
      {
        id: 'evo-q2',
        courseId: 'evolution-systematics',
        olympiadTopic: { en: 'Parsimony Analysis', fa: 'تحلیل پارسیمونی' },
        prompt: {
          en: 'When constructing a maximum-parsimony cladogram from DNA sequences, which nucleotide sites are parsimony-informative?',
          fa: 'در رسم درخت کلادوگرام با روش بیشینه پارسیمونی، کدام جایگاه‌های نوکلئوتیدی «اطلاعات‌بخش» (Parsimony-informative) هستند؟',
        },
        options: [
          { en: 'Sites where at least two distinct nucleotides each appear in at least two taxa', fa: 'جایگاه‌هایی که حداقل دو نوکلئوتید متفاوت هر کدام در حداقل دو تاکسون حضور داشته باشند' },
          { en: 'Invariant sites identical across all taxa', fa: 'جایگاه‌های کاملاً ثابت در همه گونه‌ها' },
          { en: 'Autapomorphic sites differing in only one single taxon', fa: 'جایگاه‌هایی که فقط در یک گونه تفاوت دارند' },
          { en: 'Non-coding introns only', fa: 'فقط اینترون‌های غیررمزگذار' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Singleton differences (autapomorphies) and invariant sites require the exact same number of steps on every possible tree topology, so only sites with ≥2 states each present in ≥2 taxa distinguish trees.',
          fa: 'تفاوت‌های منحصربه‌فرد در یک گونه روی تمام درخت‌های ممکن تعداد گام یکسانی دارند؛ بنابراین فقط جایگاه‌هایی که حداقل دو حالت هرکدام در دو گونه یا بیشتر دیده شوند درخت‌ها را متمایز می‌کنند.',
        },
      },
      {
        id: 'evo-q3',
        courseId: 'evolution-systematics',
        olympiadTopic: { en: 'Reproductive Isolation', fa: 'جدایی تولیدمثلی' },
        prompt: {
          en: 'Two closely related frog species inhabit the same pond, but one breeds in March and the other in June. What type of reproductive barrier separates them?',
          fa: 'دو گونه نزدیک قورباغه در یک برکه زندگی می‌کنند، اما یکی در فروردین و دیگری در تیر تولیدمثل می‌کند. این چه نوع سد تولیدمثلی است؟',
        },
        options: [
          { en: 'Prezygotic temporal isolation', fa: 'سد پیش‌زیگوتی از نوع جدایی زمانی' },
          { en: 'Postzygotic hybrid breakdown', fa: 'سد پس‌زیگوتی شکست دورگه' },
          { en: 'Prezygotic mechanical isolation', fa: 'سد پیش‌زیگوتی جدایی مکانیکی' },
          { en: 'Postzygotic reduced hybrid fertility', fa: 'سد پس‌زیگوتی کاهش باروری دورگه' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Different breeding seasons prevent mating before fertilization can occur, making this a prezygotic temporal barrier.',
          fa: 'تفاوت در فصل تولیدمثل پیش از لقاح مانع جفت‌گیری می‌شود و یک سد پیش‌زیگوتی زمانی است.',
        },
      },
      {
        id: 'evo-q4',
        courseId: 'evolution-systematics',
        olympiadTopic: { en: 'Molecular Clock', fa: 'ساعت مولکولی' },
        prompt: {
          en: 'Under Kimura’s neutral theory of molecular evolution, the rate of fixation of strictly neutral mutations per year equals:',
          fa: 'بر اساس نظریه خنثی کیمورا در تکامل مولکولی، سرعت تثبیت جهش‌های کاملاً خنثی در جمعیت برابر با چیست؟',
        },
        options: [
          { en: 'The neutral mutation rate (μ) per individual, independent of population size N', fa: 'نرخ جهش خنثی (μ) در هر فرد، مستقل از اندازه جمعیت (N)' },
          { en: '2N × μ, proportional to population size', fa: 'متناسب با اندازه جمعیت (2N × μ)' },
          { en: 'Zero in large populations due to drift', fa: 'صفر در جمعیت‌های بزرگ' },
          { en: 'μ / 2N', fa: 'μ تقسیم بر 2N' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'In a diploid population of size N, 2Nμ new neutral mutations arise per generation, and each fixes with probability 1/(2N). Multiplying gives (2Nμ) × (1/2N) = μ!',
          fa: 'در جمعیت دیپلوئید با اندازه N، در هر نسل 2Nμ جهش جدید رخ می‌دهد و احتمال تثبیت هر یک 1/(2N) است؛ حاصل‌ضرب این دو برابر با μ و مستقل از N می‌شود.',
        },
      },
    ],
  },
];
