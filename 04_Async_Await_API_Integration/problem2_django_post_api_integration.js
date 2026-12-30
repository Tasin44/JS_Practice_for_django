/**
 * ============================================================================
 * টপিক: Django POST API Integration (CSRF Token, JSON.stringify, Form Validation Errors)
 * ফোকাস: জ্যাংগো প্রজেক্টে পেজ রিলোড ছাড়া ফর্ম সাবমিট করা এবং ভ্যালিডেশন এরর দেখানো
 * ============================================================================
 *
 * 📌 ১. প্রবলেম কোশ্চেন (Problem Question):
 * Django প্রজেক্টে জাভাস্ক্রিপ্ট দিয়ে `POST`, `PUT`, বা `DELETE` রিকোয়েস্ট পাঠাতে গেলে
 * সবচেয়ে বেশি যে দুটি জায়গায় সাফার করতে হয়:
 * ১) `403 Forbidden (CSRF verification failed)` — কারণ হেডারে `X-CSRFToken` পাঠানো হয়নি।
 * ২) `400 Bad Request` — যখন Django Serializer/Form ভ্যালিডেশন এরর রিটার্ন করে
 *    (যেমন: `{ email: ["This email already exists."] }`), সেটাকে ঠিকমতো ধরে ইউজারকে দেখানো।
 *
 * তোমার কাজ:
 * ১) ব্রাউজারের `cookieString` থেকে `csrftoken` বের করার একটি ফাংশন `getCookie(name, cookieStr)` লেখো।
 * ২) একটি `submitDjangoForm(url, formData, cookieStr)` async ফাংশন লেখো যা `POST` মেথডে
 *    JSON ডেটা ও `X-CSRFToken` পাঠাবে এবং `201 Created` ও `400 Validation Error` আলাদাভাবে হ্যান্ডেল করবে।
 *
 * ============================================================================
 * 💡 ২. এটার সলিউশন কিভাবে করব? (How to Solve):
 * ধাপ ১: কুকি স্ট্রিংকে `";"` দিয়ে `.split(";")` করে প্রতিটি অংশ `.trim()` করব। যে অংশটি
 *        `name + "="` দিয়ে শুরু হয় (`.startsWith()`), সেটার মান বের করে রিটার্ন করব।
 * ধাপ ২: `fetch(url, { method: "POST", headers: { "Content-Type": "application/json", "X-CSRFToken": token }, body: JSON.stringify(formData) })` কল করব।
 * ধাপ ৩: রেসপন্স JSON পার্স করার পর যদি `response.status === 400` হয়, তাহলে ব্যাকএন্ডের
 *        ভ্যালিডেশন এরর অবজেক্ট রিটার্ন করব যাতে ফর্মের নিচে লাল রঙে এরর দেখানো যায়।
 * ============================================================================
 */

// ============================================================================
// ✅ ৩. সলিউশন উইথ কমেন্ট (Solution with Comments):
// ============================================================================

// ১. Django ডকুমেন্টেশন স্টাইলে কুকি থেকে csrftoken বের করার ক্লিন ফাংশন
function getCookie(name, cookieSource = "") {
  // ব্রাউজারে থাকলে document.cookie নিবে, নাহলে টেস্ট প্যারামিটার ব্যবহার করবে
  const rawCookies =
    typeof document !== "undefined" ? document.cookie : cookieSource;

// typeof document !== "undefined" → চেক করে document অবজেক্ট আছে কি না (মানে আমরা ব্রাউজারে আছি কি না)।
// ব্রাউজারে থাকলে → document.cookie থেকে কুকি নেয়।
// ব্রাউজারে না থাকলে (যেমন Node.js টেস্ট পরিবেশ) → cookieSource প্যারামিটার থেকে কুকি নেয়।

  if (!rawCookies) return null;

  const cookies = rawCookies.split(";");
  for (const cookie of cookies) {
    const trimmed = cookie.trim();
    // চেক করছি কুকিটি "csrftoken=" দিয়ে শুরু হয়েছে কিনা
    if (trimmed.startsWith(`${name}=`)) {
      return decodeURIComponent(trimmed.slice(name.length + 1));
    }
  }
  return null;
}

// টেস্টের জন্য ডামি Django ব্যাকএন্ড রেসপন্স সিমুলেটর
async function mockDjangoBackend(url, options) {
  const csrf = options.headers["X-CSRFToken"];
  const bodyData = JSON.parse(options.body);//JSON String-কে আবার JavaScript Object বানাচ্ছে।

  // CSRF টোকেন না থাকলে Django যেভাবে 403 দেয়
  if (!csrf) {
    return {
      ok: false,
      status: 403,
      async json() {
        return { detail: "CSRF Failed: CSRF token missing." };
      }
    };
  }

  // ইমেইল আগে থেকে থাকলে Django DRF যেভাবে 400 ভ্যালিডেশন এরর দেয়
  if (bodyData.email === "taken@example.com") {
    return {
      ok: false,
      status: 400,
      async json() {
        return { email: ["এই ইমেইল দিয়ে আগেই অ্যাকাউন্ট খোলা হয়েছে।"] };
      }
    };
  }

  // সব ঠিক থাকলে 201 Created
  return {
    ok: true,
    status: 201,
    async json() {
      return { id: 99, message: "সফলভাবে সেভ হয়েছে!", data: bodyData };
    }
  };
}

// ২. Django-তে POST রিকোয়েস্ট পাঠানোর মূল ফাংশন
async function submitDjangoForm(url, formData, testCookie = "", fetcher = mockDjangoBackend) {
  const csrfToken = getCookie("csrftoken", testCookie);

  try {
    // রিয়েল প্রজেক্টে fetcher এর জায়গায় সরাসরি fetch(...) ব্যবহার করবে
    const response = await fetcher(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": csrfToken // জ্যাংগোর জন্য মাস্ট!
      },
      body: JSON.stringify(formData) // JS অবজেক্টকে JSON স্ট্রিং বানিয়ে পাঠানো, here formData is Tasin's Object
    });

    const result = await response.json();

    // কেস ১: ফর্ম ভ্যালিডেশন এরর (400 Bad Request)
    if (response.status === 400) {
      console.warn("⚠️ ফর্ম ভ্যালিডেশন এরর:", result);
      return { success: false, fieldErrors: result };
    }

    // কেস ২: CSRF বা সার্ভার এরর (403 / 500)
    if (!response.ok) {
      throw new Error(result.detail || `Server Error (${response.status})`);
    }

    // কেস ৩: সফলভাবে ডেটা সেভ হয়েছে
    console.log("🎉 সফল রেসপন্স:", result);
    return { success: true, data: result };
  } catch (error) {
    console.error("❌ রিকোয়েস্ট ব্যর্থ:", error.message);
    return { success: false, generalError: error.message };
  }
}

// তিনটি বাস্তব সিনারিও রান করে দেখা যাক:
(async () => {
  const browserCookie = "sessionid=xyz123; csrftoken=django_secret_token_987";//Cookie String

  console.log("--- টেস্ট ১: সব ঠিক আছে (201 Created) ---");
  await submitDjangoForm("/api/contact/", { name: "Tasin", email: "tasin@dev.com" }, browserCookie);

  console.log("\n--- টেস্ট ২: ডুপ্লিকেট ইমেইল ভ্যালিডেশন এরর (400 Bad Request) ---");
  await submitDjangoForm("/api/contact/", { name: "Tasin", email: "taken@example.com" }, browserCookie);

  console.log("\n--- টেস্ট ৩: CSRF টোকেন মিসিং হলে (403 Forbidden) ---");
  await submitDjangoForm("/api/contact/", { name: "Tasin", email: "tasin@dev.com" }, "");
})();




/*
------------------------------------------------------Question
  const cookies = rawCookies.split(";");

  for (const cookie of cookies) {
    const trimmed = cookie.trim();
    // চেক করছি কুকিটি "csrftoken=" দিয়ে শুরু হয়েছে কিনা
    if (trimmed.startsWith(`${name}=`)) {
      return decodeURIComponent(trimmed.slice(name.length + 1));
    }


Answer: 

এই কোডটি কুকি স্ট্রিং থেকে নির্দিষ্ট নামের (যেমন csrftoken) কুকির মান বের করে।

ধাপে ধাপে:

js
const cookies = rawCookies.split(";");
→ কুকি স্ট্রিংকে ; দিয়ে ভেঙে অ্যারেতে রূপান্তর করে।

উদাহরণ: "sessionid=xyz123; csrftoken=abc987" → ["sessionid=xyz123", " csrftoken=abc987"]

js
for (const cookie of cookies) {
→ প্রতিটি কুকি একে একে লুপ করে।

js
const trimmed = cookie.trim();
→ সামনের-পেছনের অতিরিক্ত স্পেস মুছে ফেলে।
" csrftoken=abc987" → "csrftoken=abc987"

js
if (trimmed.startsWith(`${name}=`)) {
→ চেক করে কুকিটি name= দিয়ে শুরু হয়েছে কি না।
name = "csrftoken" হলে চেক করে "csrftoken=" দিয়ে শুরু হয়েছে কি না।

js
return decodeURIComponent(trimmed.slice(name.length + 1));
→ মিল পেলে:

trimmed.slice(name.length + 1) → name= এর পরের অংশ (মান) কেটে নেয়।
"csrftoken=abc987".slice(10) → "abc987"

decodeURIComponent(...) → URL-এনকোডেড মান থাকলে ডিকোড করে।




trimmed.slice(name.length + 1) কুকির নাম ও = চিহ্ন বাদ দিয়ে শুধু মান (value) অংশটি কেটে নেয়।

উদাহরণ দিয়ে:

js
name = "csrftoken"          // name.length = 9
trimmed = "csrftoken=abc987"
name.length + 1 = 9 + 1 = 10

trimmed.slice(10) → ইনডেক্স ১০ থেকে শেষ পর্যন্ত কাটে

text
ইনডেক্স:  0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15
অক্ষর:    c s r f t o k e n =  a  b  c  9  8  7
                              ↑
                         এখান থেকে শুরু (ইনডেক্স 10)
ফলাফল: "abc987"

কেন +1?
name.length শুধু নামের দৈর্ঘ্য (৯) দেয়, কিন্তু = চিহ্নটাও বাদ দিতে হয়, তাই +1 যোগ করা হয়। তাহলে = এর ঠিক পরের অক্ষর থেকে মান শুরু হয়।

সারাংশ: name.length + 1 = নাম + = এর মোট দৈর্ঘ্য, তাই slice() ঠিক মানের শুরুতে গিয়ে কাটে।

*/