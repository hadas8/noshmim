import React, { useState, useEffect, useRef } from "react";
import {
  Home,
  MessageCircle,
  Flower2,
  BookOpen,
  History,
  Phone,
  X,
  Send,
  ChevronLeft,
  ChevronRight,
  Wind,
  Users,
  Coffee,
  PenLine,
  Bell,
  ShieldAlert,
  Heart,
  Sparkles,
  Info,
  Music2,
  MessageSquareHeart,
  UserRound,
} from "lucide-react";

/* ----------------------------- Design tokens -----------------------------
   Color: mint background #EAF6F2, deep teal #1F7A70 (primary), soft teal
   #3FA793 (secondary), petal pink #F6B8CE, warm coral-pink #F2879E (CTA
   warmth), ink #2B3B3A (text, not pure black), card white #FFFFFF.
   Type: "Rubik" for display/buttons (rounded, friendly, strong Hebrew
   support), "Heebo" for body (calm, highly legible Hebrew).
   Signature: the "breathing flower" — a soft pink flower that gently
   pulses on the home screen, and becomes an actual interactive breathing
   guide inside the calming section. One motif, two jobs: decoration and
   function.
---------------------------------------------------------------------------*/

const FONT_IMPORT_URL =
  "https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;600;700&family=Heebo:wght@300;400;500;600&display=swap";

const DAILY_MESSAGES = [
  "מותר לך לבקש עזרה.",
  "את/ה לא חייב/ת להתמודד עם הכול לבד.",
  "גם יום קשה יכול להשתנות.",
  "מה שאת/ה מרגיש/ה חשוב.",
  "אפשר לנשום רגע לפני שממשיכים.",
  "לבקש עזרה זה לא סימן לחולשה.",
  "את/ה לא לבד/ה בזה, גם אם מרגיש ככה.",
  "צעד קטן היום הוא עדיין צעד.",
];

function getDailyMessage() {
  const start = new Date(new Date().getFullYear(), 0, 0);
  const diff = new Date() - start;
  const dayOfYear = Math.floor(diff / 86400000);
  return DAILY_MESSAGES[dayOfYear % DAILY_MESSAGES.length];
}

function formatHebrewDate(date) {
  return new Intl.DateTimeFormat("he-IL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatHebrewTime(date) {
  return new Intl.DateTimeFormat("he-IL", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

/* --------------------------- Emergency contacts ---------------------------
   Verified, non-fabricated details based on the organizations' own public
   information. Where hours vary across sources, this is noted rather than
   stated as a precise fact.
---------------------------------------------------------------------------*/
const EMERGENCY_CONTACTS = [
  {
    name: 'ער"ן – עזרה ראשונה נפשית',
    desc: "קו סיוע נפשי אנונימי וחינמי, לכל גיל ולכל סוג של מצוקה — כולל בדידות, חרדה, עצב, ופגיעה עצמית.",
    when: "מתאים כמעט לכל מצב — גם רק לדבר עם מישהו, וגם במצוקה קשה.",
    hours: "טלפון פעיל 24 שעות ביממה, כל ימות השנה.",
    action: { type: "tel", value: "1201", label: "התקשרות ל-1201" },
    icon: Heart,
  },
  {
    name: 'סה"ר – סיוע והקשבה ברשת',
    desc: "עמותה שמעניקה תמיכה נפשית אנונימית דרך צ'אט אינטרנטי וווטסאפ, בלי צורך בשיחת טלפון.",
    when: "מתאים אם קשה לדבר בטלפון ועדיף לכתוב.",
    hours: "פעילות בשעות הערב־לילה (מומלץ לבדוק שעות מדויקות באתר).",
    action: {
      type: "link",
      value: "https://sahar.org.il/",
      label: "מעבר לצ'אט של סה\"ר",
    },
    icon: MessageSquareHeart,
  },
  {
    name: "מוקד 105",
    desc: "המוקד הלאומי לפגיעות, אלימות ופשיעה נגד ילדים ונוער ברשת — כולל בריונות ואיומים אונליין.",
    when: "מתאים אם קרתה פגיעה, איום או ניצול ברשת.",
    hours: "פעיל 24 שעות ביממה, 7 ימים בשבוע.",
    action: { type: "tel", value: "105", label: "התקשרות ל-105" },
    icon: ShieldAlert,
  },
  {
    name: 'משטרת ישראל — 100 · מד"א — 101',
    desc: "כשיש סכנה מיידית לחיים — לעצמך או למישהו אחר — זו הדרך המהירה ביותר לקבל עזרה דחופה.",
    when: "מצב חירום ממשי, כאן ועכשיו.",
    hours: "זמין תמיד.",
    action: { type: "tel", value: "100", label: "התקשרות ל-100" },
    icon: Phone,
  },
];

/* ------------------------------ Chat script ------------------------------ */
const CHAT_SCRIPT = [
  {
    bot: ["היי ❤️ טוב שבאת.", "אני כאן כדי להקשיב ולעזור לך להבין מה יכול לעזור לך עכשיו."],
    question: "איך את/ה מרגיש/ה עכשיו?",
    chips: ["עצוב/ה", "לחוץ/ה", "בודד/ה", "מבולבל/ת", "לא בטוח/ה איך להגיד"],
  },
  {
    bot: ["תודה ששיתפת. זה לא תמיד קל לשים את זה במילים."],
    question: "מה הכי מעסיק אותך כרגע?",
    chips: ["משהו בבית", "משהו בבית ספר", "קשיים עם חברים", "משהו שקשה להסביר"],
  },
  {
    bot: ["אני שומע/ת אותך."],
    question: "יש מישהו שאת/ה מרגיש/ה בנוח לדבר איתו על זה?",
    chips: ["כן, יש מישהו", "לא בטוח/ה", "אין כרגע מישהו כזה"],
  },
];

const URGENT_KEYWORDS = [
  "להתאבד",
  "רוצה למות",
  "לשים קץ",
  "לפגוע בעצמי",
  "אין טעם להמשיך",
  "לא רוצה לחיות",
];

const GENERIC_SUPPORT_REPLIES = [
  "תודה שסיפרת לי את זה. אני כאן, ואת/ה לא חייב/ת להסביר הכול בבת אחת.",
  "זה נשמע לא פשוט. את/ה עושה משהו חשוב עכשיו — פשוט בכך שאת/ה מדבר/ת על זה.",
  "אין לי תשובה קסומה, אבל אני כאן להקשיב לכל מה שתרצה/י לשתף.",
];

/* --------------------------- Calm / help section --------------------------- */
const CALM_ACTIVITIES = [
  {
    id: "breathing",
    title: "תרגיל נשימה",
    icon: Wind,
    short: "כמה נשימות איטיות, בקצב של פרח שנפתח ונסגר.",
    interactive: true,
  },
  {
    id: "grounding",
    title: "תרגיל הארקה — 5 חושים",
    icon: Sparkles,
    short: "לחזור לרגע הזה דרך מה שרואים, שומעים ומרגישים.",
    steps: [
      "מצא/י 5 דברים שאת/ה יכול/ה לראות סביבך.",
      "שים/י לב ל-4 דברים שאת/ה יכול/ה לגעת בהם.",
      "הקשב/י ל-3 קולות שאת/ה שומע/ת כרגע.",
      "נסה/י לזהות 2 ריחות שאת/ה מרגיש/ה.",
      "שים/י לב לטעם אחד בפה שלך.",
    ],
  },
  {
    id: "break",
    title: "הפסקה קצרה",
    icon: Coffee,
    short: "לפעמים הדבר הכי טוב הוא פשוט לעצור לכמה דקות.",
    steps: [
      "תן/י לעצמך 5 דקות בלי טלפון ובלי מסך.",
      "אם אפשר, קום/י ותזיז/י את הגוף קצת — למתוח, ללכת בחדר.",
      "שתה/י מים או משהו חם.",
      "אחרי ההפסקה, אין חובה לחזור לאותו דבר בדיוק — אפשר לבחור מה עכשיו.",
    ],
  },
  {
    id: "write",
    title: "לכתוב את מה שמרגישים",
    icon: PenLine,
    short: "לפעמים קל יותר לכתוב ממה שקשה להגיד בקול.",
    steps: [
      "אין צורך לכתוב יפה או מסודר — רק מה שעולה.",
      "אפשר לכתוב ליד ולזרוק, או לשמור ביומן של האפליקציה.",
      "אפשר גם רק להעלות על הכתב שאלה אחת: מה הכי קשה לי עכשיו?",
    ],
  },
  {
    id: "music",
    title: "מוזיקה מרגיעה",
    icon: Music2,
    short: "פלייליסט שקט יכול לעזור לגוף להירגע קצת.",
    steps: [
      "נסה/י לשים שיר איטי או צליל טבע ברקע.",
      "אפשר לעצום עיניים לדקה ולשים לב רק לצליל.",
      "אין צורך שהמוזיקה 'תפתור' משהו — היא רק עוזרת להאט לרגע.",
    ],
  },
  {
    id: "people",
    title: "להיות ליד אנשים",
    icon: Users,
    short: "לפעמים רק הנוכחות של מישהו כבר עוזרת.",
    steps: [
      "אפשר לשבת ליד בני משפחה גם בלי לדבר על מה שקורה.",
      "לצאת לחלל משותף — סלון, חצר, מקום ציבורי שקט.",
      "אם יש חבר/ה קרוב/ה, אפילו הודעה קצרה 'מה נשמע' יכולה לעזור.",
    ],
  },
];

/* ---------------------------------------------------------------------- */
/*                              Small UI atoms                            */
/* ---------------------------------------------------------------------- */

function Petal({ className, delay = "0s" }) {
  return (
    <svg
      viewBox="0 0 60 60"
      className={className}
      style={{ animationDelay: delay }}
      aria-hidden="true"
    >
      <path
        d="M30 4C38 12 46 18 46 30C46 42 38 50 30 56C22 50 14 42 14 30C14 18 22 12 30 4Z"
        fill="#F6B8CE"
      />
    </svg>
  );
}

function BreathingFlower({ size = 120, active = true, phase = "idle" }) {
  // phase: idle | inhale | hold | exhale
  const scale = phase === "inhale" ? 1.25 : phase === "exhale" ? 0.85 : 1;
  return (
    <div
      style={{
        width: size,
        height: size,
        transition: "transform 3.6s ease-in-out",
        transform: `scale(${scale})`,
      }}
      className={active ? "flower-breathe" : ""}
    >
      <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
        <g transform="translate(60,60)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-26"
              rx="16"
              ry="26"
              fill="#F6B8CE"
              opacity="0.9"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle r="14" fill="#F2879E" />
        </g>
      </svg>
    </div>
  );
}

function BottomNav({ screen, setScreen }) {
  const items = [
    { id: "home", label: "בית", icon: Home },
    { id: "chat", label: "צ'אט", icon: MessageCircle },
    { id: "calm", label: "להירגע", icon: Flower2 },
    { id: "journal", label: "יומן", icon: BookOpen },
    { id: "conversations", label: "שיחות", icon: History },
  ];
  return (
    <nav className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-[#DDEFE9] z-30">
      <div className="max-w-md mx-auto grid grid-cols-5">
        {items.map(({ id, label, icon: Icon }) => {
          const isActive = screen === id;
          return (
            <button
              key={id}
              onClick={() => setScreen(id)}
              className="flex flex-col items-center gap-1 py-2.5"
            >
              <Icon
                size={22}
                strokeWidth={isActive ? 2.4 : 1.8}
                color={isActive ? "#1F7A70" : "#8FA6A2"}
              />
              <span
                className="text-[11px]"
                style={{
                  color: isActive ? "#1F7A70" : "#8FA6A2",
                  fontWeight: isActive ? 600 : 400,
                }}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function ScreenHeader({ title, onBack, right }) {
  return (
    <div className="flex items-center justify-between px-5 pt-6 pb-4">
      <div className="flex items-center gap-2">
        {onBack && (
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm"
            aria-label="חזרה"
          >
            <ChevronRight size={18} color="#1F7A70" />
          </button>
        )}
        <h1 className="text-lg font-semibold text-[#1F3B37]" style={{ fontFamily: "Rubik" }}>
          {title}
        </h1>
      </div>
      {right}
    </div>
  );
}

function EmergencyFloatingButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed left-4 z-30 flex items-center gap-1.5 bg-[#1F7A70] text-white rounded-full pl-4 pr-3 py-2.5 shadow-lg"
      style={{ bottom: "84px" }}
    >
      <ShieldAlert size={16} />
      <span className="text-xs font-medium" style={{ fontFamily: "Rubik" }}>
        עזרה מיידית
      </span>
    </button>
  );
}

/* ---------------------------------------------------------------------- */
/*                                 Screens                                */
/* ---------------------------------------------------------------------- */

function HomeScreen({ setScreen, startChat }) {
  return (
    <div className="pb-28">
      <div className="relative pt-8 pb-4 px-6 overflow-hidden">
        <Petal className="absolute w-9 h-9 -top-1 right-6 opacity-80 petal-float" delay="0s" />
        <Petal className="absolute w-6 h-6 top-8 left-10 opacity-60 petal-float" delay="1.1s" />
        <Petal className="absolute w-5 h-5 top-2 left-1/2 opacity-50 petal-float" delay="2s" />

        <div className="flex flex-col items-center text-center relative">
          <BreathingFlower size={92} />
          <div
            className="mt-2 text-2xl tracking-tight text-[#1F3B37]"
            style={{ fontFamily: "Rubik", fontWeight: 700 }}
          >
            נושמים
          </div>
          <div className="text-xs text-[#6E8580] mt-0.5">מקום רגוע להתחיל בו</div>
        </div>
      </div>

      <div className="px-5">
        <div className="bg-white rounded-3xl shadow-sm px-6 py-6 text-center">
          <p className="text-[17px] leading-8 text-[#22332F]" style={{ fontFamily: "Heebo", fontWeight: 500 }}>
            {getDailyMessage()}
          </p>
        </div>

        <button
          onClick={startChat}
          className="w-full mt-5 rounded-2xl py-4 text-white text-[17px] shadow-md active:scale-[0.99] transition"
          style={{
            background: "linear-gradient(135deg,#2C9A8A,#1F7A70)",
            fontFamily: "Rubik",
            fontWeight: 600,
          }}
        >
          מתחילים לדבר
        </button>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <button
            onClick={() => setScreen("calm")}
            className="bg-white rounded-2xl py-3.5 flex flex-col items-center gap-1.5 shadow-sm"
          >
            <Flower2 size={20} color="#1F7A70" />
            <span className="text-sm text-[#22332F]" style={{ fontFamily: "Heebo" }}>
              להירגע רגע
            </span>
          </button>
          <button
            onClick={() => setScreen("journal")}
            className="bg-white rounded-2xl py-3.5 flex flex-col items-center gap-1.5 shadow-sm"
          >
            <BookOpen size={20} color="#1F7A70" />
            <span className="text-sm text-[#22332F]" style={{ fontFamily: "Heebo" }}>
              היומן שלי
            </span>
          </button>
        </div>

        <div className="mt-8">
          <div className="flex items-center gap-2 mb-3">
            <ShieldAlert size={18} color="#1F7A70" />
            <h2 className="text-[15px] font-semibold text-[#1F3B37]" style={{ fontFamily: "Rubik" }}>
              צריך/ה עזרה עכשיו?
            </h2>
          </div>
          <div className="flex flex-col gap-3">
            {EMERGENCY_CONTACTS.slice(0, 2).map((c) => (
              <ContactCard key={c.name} contact={c} compact />
            ))}
          </div>
          <button
            onClick={() => setScreen("emergency")}
            className="w-full mt-3 rounded-2xl py-3 text-[#1F7A70] text-sm bg-[#DDEFE9] flex items-center justify-center gap-1"
            style={{ fontFamily: "Rubik", fontWeight: 600 }}
          >
            לכל אפשרויות העזרה
            <ChevronLeft size={16} />
          </button>
        </div>

        <p className="text-[11px] text-[#8FA6A2] text-center mt-6 leading-5 px-4">
          האפליקציה אנונימית ולא דורשת הרשמה. היא לא מחליפה טיפול מקצועי, רפואה
          דחופה או פנייה למבוגר/ת אמון/ה.
        </p>
      </div>
    </div>
  );
}

function ContactCard({ contact, compact }) {
  const Icon = contact.icon;
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#DDEFE9] flex items-center justify-center shrink-0">
          <Icon size={19} color="#1F7A70" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[15px] text-[#1F3B37]" style={{ fontFamily: "Rubik", fontWeight: 600 }}>
            {contact.name}
          </div>
          <p className="text-[13px] text-[#4C625D] mt-1 leading-5">{contact.desc}</p>
          {!compact && (
            <>
              <p className="text-[12px] text-[#1F7A70] mt-2">
                <span style={{ fontWeight: 600 }}>מתי לפנות: </span>
                {contact.when}
              </p>
              <p className="text-[12px] text-[#8FA6A2] mt-1">{contact.hours}</p>
            </>
          )}
          <a
            href={contact.action.type === "tel" ? `tel:${contact.action.value}` : contact.action.value}
            target={contact.action.type === "link" ? "_blank" : undefined}
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 mt-3 text-white text-xs rounded-full px-4 py-2"
            style={{ background: "#1F7A70", fontFamily: "Rubik", fontWeight: 600 }}
          >
            <Phone size={13} />
            {contact.action.label}
          </a>
        </div>
      </div>
    </div>
  );
}

function EmergencyScreen({ onBack }) {
  return (
    <div className="pb-28">
      <ScreenHeader title="אפשרויות עזרה" onBack={onBack} />
      <div className="px-5">
        <div className="bg-[#DDEFE9] rounded-2xl p-4 mb-4 flex gap-2.5">
          <Info size={17} color="#1F7A70" className="shrink-0 mt-0.5" />
          <p className="text-[12.5px] text-[#22332F] leading-5">
            כל הקווים כאן חינמיים ואנונימיים. אם מרגישים בסכנה ממשית — הכי
            חשוב לפנות עכשיו, לא לחכות.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          {EMERGENCY_CONTACTS.map((c) => (
            <ContactCard key={c.name} contact={c} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ChatBubble({ from, children }) {
  const isBot = from === "bot";
  return (
    <div className={`flex ${isBot ? "justify-start" : "justify-end"} mb-2.5`}>
      <div
        className="max-w-[78%] px-4 py-2.5 rounded-2xl text-[14.5px] leading-6"
        style={{
          background: isBot ? "#FFFFFF" : "#1F7A70",
          color: isBot ? "#22332F" : "#FFFFFF",
          borderBottomLeftRadius: isBot ? 6 : 18,
          borderBottomRightRadius: isBot ? 18 : 6,
          fontFamily: "Heebo",
          boxShadow: isBot ? "0 1px 3px rgba(31,59,55,0.08)" : "none",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function ChatScreen({ setScreen, chatState, dispatchChat, onFinishConversation }) {
  const { messages, step, finished, urgent } = chatState;
  const [input, setInput] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const currentStep = CHAT_SCRIPT[step];

  function handleUserReply(text) {
    if (!text.trim()) return;
    const isUrgent = URGENT_KEYWORDS.some((k) => text.includes(k));
    dispatchChat({ type: "USER_MESSAGE", text, isUrgent });
    setInput("");
  }

  return (
    <div className="pb-40 flex flex-col min-h-[70vh]">
      <ScreenHeader
        title="שיחה"
        onBack={() => setScreen("home")}
        right={
          <button
            onClick={() => setScreen("emergency")}
            className="text-xs text-[#1F7A70] bg-[#DDEFE9] rounded-full px-3 py-1.5 flex items-center gap-1"
            style={{ fontFamily: "Rubik", fontWeight: 600 }}
          >
            <ShieldAlert size={13} />
            עזרה מיידית
          </button>
        }
      />

      <div className="px-5 flex-1">
        {messages.map((m, i) =>
          m.type === "recommendation" ? (
            <RecommendationCard key={i} onGoProfessional={() => setScreen("professional")} />
          ) : (
            <ChatBubble key={i} from={m.from}>
              {m.text}
            </ChatBubble>
          )
        )}
        <div ref={endRef} />
      </div>

      {!finished && !urgent && currentStep && (
        <div className="px-5 mt-1">
          <div className="flex flex-wrap gap-2 mb-3">
            {currentStep.chips.map((chip) => (
              <button
                key={chip}
                onClick={() => handleUserReply(chip)}
                className="text-[13px] bg-white border border-[#CDE6DF] text-[#1F7A70] rounded-full px-3.5 py-2"
                style={{ fontFamily: "Heebo" }}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      )}

      {urgent && (
        <div className="px-5">
          <div className="bg-white rounded-2xl p-4 shadow-sm mb-3">
            <p className="text-[13.5px] text-[#22332F] leading-6 mb-3">
              נשמע שקשה לך מאוד עכשיו, ואני לוקח/ת את זה ברצינות. לפעמים הכי
              נכון זה לדבר עם מישהו עכשיו ולא לחכות.
            </p>
            <ContactCard contact={EMERGENCY_CONTACTS[0]} />
          </div>
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleUserReply(input);
        }}
        className="fixed bottom-16 inset-x-0 bg-[#EAF6F2] px-5 pt-2 pb-3"
      >
        <div className="max-w-md mx-auto flex items-center gap-2 bg-white rounded-full shadow-sm px-2 py-1.5">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="אפשר לכתוב כאן..."
            className="flex-1 bg-transparent outline-none text-sm px-3 text-[#22332F]"
            style={{ fontFamily: "Heebo" }}
          />
          <button
            type="submit"
            className="w-9 h-9 rounded-full bg-[#1F7A70] flex items-center justify-center shrink-0"
            aria-label="שליחה"
          >
            <Send size={15} color="#fff" />
          </button>
        </div>
      </form>
    </div>
  );
}

function RecommendationCard({ onGoProfessional }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm mb-3 border border-[#DDEFE9]">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles size={16} color="#1F7A70" />
        <span className="text-[13.5px] font-semibold text-[#1F3B37]" style={{ fontFamily: "Rubik" }}>
          נראה שיכול לעזור לך לדבר עם איש/ת מקצוע
        </span>
      </div>
      <p className="text-[13px] text-[#4C625D] leading-5 mb-3">
        לפי מה ששיתפת, זה יכול להתאים לפסיכולוג/ית או לעובד/ת סוציאלי/ת. אפשר
        להמשיך לשיחת הדגמה כדי לראות איך זה עשוי להיראות באפליקציה.
      </p>
      <div className="flex gap-2 mb-3">
        <span className="text-xs bg-[#DDEFE9] text-[#1F7A70] rounded-full px-3 py-1.5" style={{ fontFamily: "Heebo" }}>
          פסיכולוג/ית
        </span>
        <span className="text-xs bg-[#DDEFE9] text-[#1F7A70] rounded-full px-3 py-1.5" style={{ fontFamily: "Heebo" }}>
          עובד/ת סוציאלי/ת
        </span>
      </div>
      <button
        onClick={onGoProfessional}
        className="w-full rounded-xl py-3 text-white text-sm"
        style={{ background: "#1F7A70", fontFamily: "Rubik", fontWeight: 600 }}
      >
        להמשיך לשיחה מקצועית
      </button>
    </div>
  );
}

function ProfessionalChatScreen({ setScreen }) {
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "שלום, אני כאן כדי להקשיב. ספר/י לי קצת במילים שלך מה קורה?",
    },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef(null);
  const replyIndex = useRef(0);

  const REPLIES = [
    "תודה ששיתפת. זה בהחלט משהו שכדאי לתת לו מקום.",
    "אני שומע/ת כמה זה כבד עבורך. את/ה לא צריכ/ה להתמודד עם זה לבד.",
    "בואו נמשיך לחשוב יחד מה יכול לעזור לך בזמן הקרוב.",
  ];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function send() {
    if (!input.trim()) return;
    const reply = REPLIES[replyIndex.current % REPLIES.length];
    replyIndex.current += 1;
    setMessages((m) => [...m, { from: "user", text: input }, { from: "bot", text: reply }]);
    setInput("");
  }

  return (
    <div className="pb-40 flex flex-col min-h-[70vh]">
      <ScreenHeader title="שיחה מקצועית" onBack={() => setScreen("chat")} />
      <div className="px-5">
        <div className="bg-[#FFF3D6] rounded-2xl p-3.5 mb-4 flex gap-2">
          <Info size={16} color="#9A7B1E" className="shrink-0 mt-0.5" />
          <p className="text-[12px] text-[#7A5F14] leading-5">
            זו הדגמה בלבד לצורך המוצר. באפליקציה זו אין כרגע חיבור אמיתי
            לאיש/ת מקצוע — התכונה תגיע בהמשך.
          </p>
        </div>
      </div>
      <div className="px-5 flex-1">
        {messages.map((m, i) => (
          <ChatBubble key={i} from={m.from}>
            {m.text}
          </ChatBubble>
        ))}
        <div ref={endRef} />
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        className="fixed bottom-16 inset-x-0 bg-[#EAF6F2] px-5 pt-2 pb-3"
      >
        <div className="max-w-md mx-auto flex items-center gap-2 bg-white rounded-full shadow-sm px-2 py-1.5">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="כתוב/י הודעה..."
            className="flex-1 bg-transparent outline-none text-sm px-3 text-[#22332F]"
            style={{ fontFamily: "Heebo" }}
          />
          <button
            type="submit"
            className="w-9 h-9 rounded-full bg-[#1F7A70] flex items-center justify-center shrink-0"
            aria-label="שליחה"
          >
            <Send size={15} color="#fff" />
          </button>
        </div>
      </form>
    </div>
  );
}

function BreathingModal({ onClose }) {
  const [phase, setPhase] = useState("inhale");
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return;
    const sequence = ["inhale", "hold", "exhale", "hold"];
    let i = 0;
    setPhase(sequence[0]);
    const id = setInterval(() => {
      i = (i + 1) % sequence.length;
      setPhase(sequence[i]);
    }, 3600);
    return () => clearInterval(id);
  }, [running]);

  const label =
    phase === "inhale" ? "שאיפה..." : phase === "exhale" ? "נשיפה..." : "החזקה...";

  return (
    <div className="fixed inset-0 z-40 bg-[#EAF6F2] flex flex-col items-center justify-center px-6">
      <button
        onClick={onClose}
        className="absolute top-6 left-6 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm"
        aria-label="סגירה"
      >
        <X size={17} color="#1F7A70" />
      </button>
      <BreathingFlower size={190} phase={phase} active={false} />
      <p className="mt-8 text-xl text-[#1F3B37]" style={{ fontFamily: "Rubik", fontWeight: 600 }}>
        {label}
      </p>
      <p className="mt-2 text-sm text-[#6E8580] text-center leading-6 max-w-xs">
        עקבו אחרי הפרח: הוא נפתח כשנושמים פנימה, ונסגר כשנושפים החוצה. אין
        צורך למהר.
      </p>
      <button
        onClick={onClose}
        className="mt-10 rounded-2xl px-8 py-3 text-white text-sm"
        style={{ background: "#1F7A70", fontFamily: "Rubik", fontWeight: 600 }}
      >
        סיימתי, תודה
      </button>
    </div>
  );
}

function CalmScreen({ setScreen }) {
  const [open, setOpen] = useState(null);
  const [breathingOpen, setBreathingOpen] = useState(false);

  return (
    <div className="pb-28">
      <ScreenHeader title="להירגע" />
      <div className="px-5">
        <p className="text-[13px] text-[#4C625D] leading-6 mb-4">
          כמה דברים פשוטים שיכולים לעזור לרגע הזה. הם לא מחליפים טיפול
          מקצועי, אבל יכולים לתת קצת רווח.
        </p>
        <div className="flex flex-col gap-3">
          {CALM_ACTIVITIES.map((act) => {
            const Icon = act.icon;
            const isOpen = open === act.id;
            return (
              <div key={act.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <button
                  onClick={() =>
                    act.interactive ? setBreathingOpen(true) : setOpen(isOpen ? null : act.id)
                  }
                  className="w-full flex items-center gap-3 p-4 text-right"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#DDEFE9] flex items-center justify-center shrink-0">
                    <Icon size={19} color="#1F7A70" />
                  </div>
                  <div className="flex-1">
                    <div className="text-[14.5px] text-[#1F3B37]" style={{ fontFamily: "Rubik", fontWeight: 600 }}>
                      {act.title}
                    </div>
                    <div className="text-[12.5px] text-[#6E8580] mt-0.5">{act.short}</div>
                  </div>
                  <ChevronLeft
                    size={16}
                    color="#8FA6A2"
                    style={{ transform: isOpen ? "rotate(-90deg)" : "none" }}
                  />
                </button>
                {isOpen && !act.interactive && (
                  <div className="px-4 pb-4">
                    <ol className="flex flex-col gap-2">
                      {act.steps.map((s, i) => (
                        <li key={i} className="text-[13px] text-[#22332F] leading-5 flex gap-2">
                          <span className="text-[#1F7A70] font-semibold shrink-0">{i + 1}.</span>
                          {s}
                        </li>
                      ))}
                    </ol>
                    {act.id === "write" && (
                      <button
                        onClick={() => setScreen("journal")}
                        className="mt-3 text-xs text-[#1F7A70] bg-[#DDEFE9] rounded-full px-3.5 py-2"
                        style={{ fontFamily: "Rubik", fontWeight: 600 }}
                      >
                        לפתיחת היומן
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <p className="text-[11px] text-[#8FA6A2] text-center mt-6 leading-5 px-4">
          אם ההרגשה הקשה נמשכת או מחמירה, כדאי לפנות לאחת מאפשרויות העזרה
          במסך הבית.
        </p>
      </div>
      {breathingOpen && <BreathingModal onClose={() => setBreathingOpen(false)} />}
    </div>
  );
}

function JournalScreen({ entries, addEntry, setScreen }) {
  const [draft, setDraft] = useState("");
  const [reminder, setReminder] = useState(true);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    if (!draft.trim()) return;
    addEntry(draft.trim());
    setDraft("");
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  }

  return (
    <div className="pb-28">
      <ScreenHeader
        title="היומן שלי"
        right={
          <button
            onClick={() => setScreen("journalHistory")}
            className="text-xs text-[#1F7A70] bg-[#DDEFE9] rounded-full px-3 py-1.5"
            style={{ fontFamily: "Rubik", fontWeight: 600 }}
          >
            היסטוריה
          </button>
        }
      />
      <div className="px-5">
        <div className="bg-white rounded-3xl shadow-sm p-5">
          <p className="text-[15px] text-[#1F3B37] mb-3" style={{ fontFamily: "Rubik", fontWeight: 600 }}>
            מה היה דבר טוב אחד שקרה לך היום?
          </p>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={5}
            placeholder="אפשר לכתוב כאן בחופשיות..."
            className="w-full rounded-2xl bg-[#F3FAF8] p-3.5 text-sm text-[#22332F] outline-none resize-none"
            style={{ fontFamily: "Heebo" }}
          />
          <button
            onClick={handleSave}
            className="w-full mt-3 rounded-xl py-3 text-white text-sm"
            style={{ background: "#1F7A70", fontFamily: "Rubik", fontWeight: 600 }}
          >
            {saved ? "נשמר ✓" : "שמירה ביומן"}
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-4 mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Bell size={17} color="#1F7A70" />
            <div>
              <div className="text-[13.5px] text-[#1F3B37]" style={{ fontFamily: "Rubik", fontWeight: 600 }}>
                תזכורת יומית ליומן
              </div>
              <div className="text-[11.5px] text-[#8FA6A2]">הדגמה בפרוטוטייפ זה</div>
            </div>
          </div>
          <button
            onClick={() => setReminder((r) => !r)}
            className="w-11 h-6 rounded-full relative transition-colors"
            style={{ background: reminder ? "#1F7A70" : "#DDEFE9" }}
            aria-label="הפעלת תזכורת"
          >
            <span
              className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all"
              style={{ [reminder ? "right" : "left"]: "2px" }}
            />
          </button>
        </div>

        {entries.length > 0 && (
          <div className="mt-5">
            <div className="text-[13px] text-[#6E8580] mb-2">הרשומה האחרונה שלך</div>
            <JournalEntryCard entry={entries[0]} />
          </div>
        )}
      </div>
    </div>
  );
}

function JournalEntryCard({ entry }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4">
      <div className="text-[11.5px] text-[#8FA6A2] mb-1.5">{formatHebrewDate(entry.date)}</div>
      <p className="text-[14px] text-[#22332F] leading-6">{entry.text}</p>
    </div>
  );
}

function JournalHistoryScreen({ entries, onBack }) {
  return (
    <div className="pb-28">
      <ScreenHeader title="היסטוריית יומן" onBack={onBack} />
      <div className="px-5">
        {entries.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="עדיין אין רשומות"
            text="כשתכתוב/י ביומן, הרשומות שלך יופיעו כאן."
          />
        ) : (
          <div className="flex flex-col gap-3">
            {entries.map((e, i) => (
              <JournalEntryCard key={i} entry={e} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyState({ icon: Icon, title, text }) {
  return (
    <div className="flex flex-col items-center text-center py-14 px-4">
      <div className="w-16 h-16 rounded-full bg-[#DDEFE9] flex items-center justify-center mb-4">
        <Icon size={26} color="#1F7A70" />
      </div>
      <div className="text-[15px] text-[#1F3B37] mb-1.5" style={{ fontFamily: "Rubik", fontWeight: 600 }}>
        {title}
      </div>
      <p className="text-[13px] text-[#6E8580] leading-5 max-w-[220px]">{text}</p>
    </div>
  );
}

function ConversationsScreen({ conversations, setScreen }) {
  return (
    <div className="pb-28">
      <ScreenHeader title="שיחות קודמות" />
      <div className="px-5">
        {conversations.length === 0 ? (
          <EmptyState
            icon={UserRound}
            title="עדיין אין שיחות"
            text="ברגע שתתחיל/י לדבר עם הצ'אט, השיחות שלך יופיעו כאן."
          />
        ) : (
          <div className="flex flex-col gap-3">
            {conversations.map((c, i) => (
              <button
                key={i}
                onClick={() => setScreen("chat")}
                className="w-full text-right bg-white rounded-2xl shadow-sm p-4"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[13.5px] text-[#1F3B37]" style={{ fontFamily: "Rubik", fontWeight: 600 }}>
                    שיחה מ-{formatHebrewDate(c.date)}
                  </span>
                  <span className="text-[11px] text-[#8FA6A2]">{formatHebrewTime(c.date)}</span>
                </div>
                <p className="text-[12.5px] text-[#6E8580] truncate">{c.preview}</p>
              </button>
            ))}
          </div>
        )}
        {conversations.length > 0 && (
          <p className="text-[11px] text-[#8FA6A2] text-center mt-6 leading-5 px-4">
            השיחות נשמרות רק על המכשיר הזה, ולא נשלחות לאף אחד.
          </p>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*                             Chat reducer logic                          */
/* ---------------------------------------------------------------------- */

function initialChatState() {
  const first = CHAT_SCRIPT[0];
  return {
    messages: [...first.bot.map((t) => ({ from: "bot", text: t })), { from: "bot", text: first.question }],
    step: 0,
    finished: false,
    urgent: false,
  };
}

function chatReducer(state, action) {
  if (action.type === "RESET") return initialChatState();

  if (action.type === "USER_MESSAGE") {
    const newMessages = [...state.messages, { from: "user", text: action.text }];

    if (action.isUrgent) {
      return { ...state, messages: newMessages, urgent: true };
    }

    const nextStep = state.step + 1;
    if (nextStep < CHAT_SCRIPT.length) {
      const stepData = CHAT_SCRIPT[nextStep];
      stepData.bot.forEach((t) => newMessages.push({ from: "bot", text: t }));
      newMessages.push({ from: "bot", text: stepData.question });
      return { ...state, messages: newMessages, step: nextStep };
    }

    if (!state.finished) {
      newMessages.push({ type: "recommendation" });
      return { ...state, messages: newMessages, finished: true };
    }

    const reply =
      GENERIC_SUPPORT_REPLIES[(newMessages.length + 1) % GENERIC_SUPPORT_REPLIES.length];
    newMessages.push({ from: "bot", text: reply });
    return { ...state, messages: newMessages };
  }

  return state;
}

/* ---------------------------------------------------------------------- */
/*                                  App                                    */
/* ---------------------------------------------------------------------- */

export default function App() {
  const [screen, setScreen] = useState("home");
  const [chatState, setChatState] = useState(initialChatState);
  const [journalEntries, setJournalEntries] = useState([]);
  const [conversations, setConversations] = useState([]);
  const savedRef = useRef(false);

  function dispatchChat(action) {
    setChatState((s) => chatReducer(s, action));
  }

  function addJournalEntry(text) {
    setJournalEntries((prev) => [{ date: new Date(), text }, ...prev]);
  }

  // Save a lightweight preview of the current chat into "previous
  // conversations" once the user has actually exchanged messages and
  // reached a recommendation.
  useEffect(() => {
    if (chatState.finished && !savedRef.current) {
      const firstUserMsg = chatState.messages.find((m) => m.from === "user");
      setConversations((prev) => [
        {
          date: new Date(),
          preview: firstUserMsg ? firstUserMsg.text : "שיחה עם הצ'אט התומך",
        },
        ...prev,
      ]);
      savedRef.current = true;
    }
  }, [chatState.finished, chatState.messages]);

  function startChat() {
    savedRef.current = false;
    setChatState(initialChatState());
    setScreen("chat");
  }

  let body;
  if (screen === "home") body = <HomeScreen setScreen={setScreen} startChat={startChat} />;
  else if (screen === "chat")
    body = (
      <ChatScreen
        setScreen={setScreen}
        chatState={chatState}
        dispatchChat={dispatchChat}
      />
    );
  else if (screen === "professional") body = <ProfessionalChatScreen setScreen={setScreen} />;
  else if (screen === "emergency") body = <EmergencyScreen onBack={() => setScreen("home")} />;
  else if (screen === "calm") body = <CalmScreen setScreen={setScreen} />;
  else if (screen === "journal")
    body = <JournalScreen entries={journalEntries} addEntry={addJournalEntry} setScreen={setScreen} />;
  else if (screen === "journalHistory")
    body = <JournalHistoryScreen entries={journalEntries} onBack={() => setScreen("journal")} />;
  else if (screen === "conversations")
    body = <ConversationsScreen conversations={conversations} setScreen={setScreen} />;

  const showNav = !["professional"].includes(screen);
  const showFloatingEmergency = !["emergency", "professional"].includes(screen);

  return (
    <div dir="rtl" className="min-h-screen w-full flex justify-center" style={{ background: "#EAF6F2" }}>
      <style>{`
        @import url('${FONT_IMPORT_URL}');
        * { font-family: 'Heebo', sans-serif; }
        .flower-breathe { animation: flowerBreathe 6s ease-in-out infinite; }
        @keyframes flowerBreathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
        .petal-float { animation: petalFloat 5s ease-in-out infinite; }
        @keyframes petalFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-5px) rotate(4deg); }
        }
        input:focus, textarea:focus { outline: none; }
      `}</style>
      <div className="w-full max-w-md min-h-screen relative" style={{ background: "#EAF6F2" }}>
        {body}
        {showFloatingEmergency && <EmergencyFloatingButton onClick={() => setScreen("emergency")} />}
        {showNav && <BottomNav screen={screen} setScreen={setScreen} />}
      </div>
    </div>
  );
}
