/**
 * ============================================================================
 * টপিক: Async/Await, Fetch API (GET), HTTP Status Check এবং Try/Catch/Finally
 * ফোকাস: ব্যাকএন্ড API থেকে ডেটা আনা, লোডিং স্টেট এবং 404/500 এরর সঠিকভাবে হ্যান্ডেল করা
 * ============================================================================
 *
 * 📌 ১. প্রবলেম কোশ্চেন (Problem Question):
 * `fetch()` ব্যবহার করার সময় নতুনদের সবচেয়ে বড় যে ভুলটি হয়:
 * সার্ভার থেকে `404 Not Found` বা `500 Server Error` আসলেও `fetch()` নিজে থেকে `catch` ব্লকে যায় না!
 * কারণ নেটওয়ার্ক রিকোয়েস্ট সফলভাবে সার্ভারে গেছে। তাই `response.ok` চেক না করলে ভুল ডেটা পার্স হতে গিয়ে অ্যাপ ভেঙে পড়ে।
 *
 * তোমার কাজ:
 * একটি `loadDashboardUsers(apiUrl)` async ফাংশন লেখো যা:
 * ১) শুরুতে `isLoading = true` দেখাবে।
 * ২) `fetch(apiUrl)` দিয়ে ডেটা আনবে এবং চেক করবে `!response.ok` কিনা। সমস্যা থাকলে স্ট্যাটাস কোডসহ `throw new Error(...)` করবে।
 * ৩) সফল হলে JSON পার্স করে শুধু অ্যাক্টিভ ইউজারদের নাম ও ইমেইল রিটার্ন করবে।
 * ৪) যেকোনো এরর `catch` ব্লকে ধরবে এবং সফল বা ব্যর্থ যাই হোক `finally` ব্লকে `isLoading = false` করবে।
 *
 * ============================================================================
 * 💡 ২. এটার সলিউশন কিভাবে করব? (How to Solve):
 * ধাপ ১: ফাংশনের আগে `async` লিখব এবং ভেতরে `try { ... } catch (error) { ... } finally { ... }` নেব।
 * ধাপ ২: `const response = await fetch(url)` লিখব।
 * ধাপ ৩: `if (!response.ok)` দিয়ে চেক করব স্ট্যাটাস ২০০-২৯৯ এর মধ্যে আছে কিনা। না থাকলে ম্যানুয়ালি এরর থ্রো করব।
 * ধাপ ৪: `const data = await response.json()` দিয়ে JSON ডেটা বের করে রিটার্ন করব।
 * ============================================================================
 */

// ============================================================================
// ✅ ৩. সলিউশন উইথ কমেন্ট (Solution with Comments):
// ============================================================================

/**
 * রিয়েল ব্রাউজার/React/Django প্রজেক্টে সরাসরি `fetch(apiUrl)` চলবে।
 * নিচে অফলাইনেও যেন তুমি Node.js দিয়ে টেস্ট করতে পারো সেজন্য একটি ছোট ডেমো ফেচ ফাংশন দেওয়া হলো।
 */
async function mockFetch(url) {
  // নেটওয়ার্ক ডিলে সিমুলেশন (৩০০ মিলিসেকেন্ড)
  await new Promise((resolve) => setTimeout(resolve, 300));

  if (url.includes("invalid-endpoint")) {
    return { ok: false, status: 404, statusText: "Not Found" };
  }

  return {
    ok: true,
    status: 200,
    async json() {
      return [
        { id: 1, name: "Tasin", email: "tasin@django.com", is_active: true },
        { id: 2, name: "Karim", email: "karim@django.com", is_active: false },
        { id: 3, name: "Nadia", email: "nadia@django.com", is_active: true }
      ];
    }
  };
}

async function loadDashboardUsers(apiUrl, fetcher = mockFetch) {
  let isLoading = true;
  console.log(`⏳ Loading started for: ${apiUrl} (isLoading: ${isLoading})`);

  try {
    // ১. API রিকোয়েস্ট পাঠানো (রিয়েল প্রজেক্টে fetcher এর বদলে সরাসরি fetch(apiUrl) লিখবে)এখানে  fetcher এর মধ্যে mockFetch রাখা হয়েছে, তাই mockFetch এর মধ্যে apiUrl চলে যাবে যদি fetcher(apiUrl) করি । 
    const response = await fetcher(apiUrl);

    // ২. অত্যন্ত গুরুত্বপূর্ণ চেক: 404, 401, 500 এরর ধরার জন্য response.ok চেক
    if (!response.ok) {
      throw new Error(`HTTP Error! Status: ${response.status} (${response.statusText})`);
    }

    // ৩. রেসপন্স বডিকে JSON থেকে JS অ্যারে/অবজেক্টে রূপান্তর
    const users = await response.json();

    // ৪. শুধু অ্যাক্টিভ ইউজারদের ফিল্টার করে ক্লিন ডেটা রিটার্ন
    const activeUsers = users
      .filter((user) => user.is_active)
      .map(({ id, name, email }) => ({ id, name, email }));

    console.log("✅ Active Users Loaded:", activeUsers);
    return activeUsers;
  } catch (error) {
    // নেটওয়ার্ক বন্ধ থাকলে অথবা ওপরে throw করা HTTP Error এখানে ধরা পড়বে
    console.error("❌ Failed to fetch users:", error.message);
    return [];
  } finally {
    // সফল হোক বা এরর খাক—লোডিং স্পিনার বন্ধ করার জায়গা হলো finally
    isLoading = false;
    console.log(`🏁 Request finished (isLoading: ${isLoading})\n`);
  }
}

// টেস্ট ১: সঠিক API URL এবং টেস্ট ২: ভুল URL (404 Error হ্যান্ডলিং টেস্ট)
(async () => {
  await loadDashboardUsers("/api/v1/users/");
  await loadDashboardUsers("/api/v1/invalid-endpoint/");
})();

/*

------------------------------------------------------------------Question:
await new Promise((resolve) => setTimeout(resolve, 300));


এখানে ৩টি জিনিস আছে: Promise, resolve এবং setTimeout।



১. Promise কী?
JavaScript-এ Promise হলো এমন একটি Object, যা ভবিষ্যতে কোনো কাজের Result দেবে।

ধরো, তুমি Django API থেকে Data আনছো। Data আসতে ২ সেকেন্ড লাগবে।

এই অপেক্ষার কাজকে Promise দিয়ে বোঝানো যায়।

Promise-এর ৩টি State:
- pending → কাজ চলছে, Result আসেনি।
- fulfilled → কাজ সফল হয়েছে।
- rejected → কাজ ব্যর্থ হয়েছে।




২. new Promise() কোথা থেকে আসলো?
new Promise()


Promise JavaScript-এর Built-in Constructor।

এটি JavaScript-এ আগে থেকেই আছে। তোমাকে আলাদাভাবে Declare করতে হয় না।

যেমন:
const myPromise = new Promise();


তবে এভাবে ব্যবহার করলে Promise Pending থাকবে। কাজ শেষ করার Logic দিতে হয়।

সাধারণ Structure:
const myPromise = new Promise((resolve, reject) => {
  // কাজ হবে এখানে
});


এখানে resolve ও reject হলো Function।




৩. resolve কোথা থেকে আসলো?
new Promise((resolve) => {


এখানে resolve JavaScript-এর Promise Constructor নিজে Callback Function-কে Parameter হিসেবে দেয়।

তুমি চাইলে নাম পরিবর্তন করতে পারো:
new Promise((success) => {


এটিও কাজ করবে।

কারণ resolve কোনো Reserved Keyword নয়, এটি একটি Parameter Name।

এর কাজ হলো Promise-কে জানানো যে কাজ সফলভাবে শেষ হয়েছে।

উদাহরণ:
const myPromise = new Promise((resolve) => {
  resolve("Success");
});


এখানে resolve("Success") কল করলে Promise Fulfilled হবে এবং "Success" Result হিসেবে পাওয়া যাবে।



৪. setTimeout কোথা থেকে আসলো?
setTimeout(resolve, 300);


setTimeout() JavaScript-এর Timer API-এর একটি Function। ব্রাউজার এবং Node.js-এ এটি পাওয়া যায়।

এর কাজ:

নির্দিষ্ট সময় পর কোনো Function Execute করা।

উদাহরণ:
setTimeout(() => {
  console.log("Hello");
}, 300);


এখানে প্রায় ৩০০ মিলিসেকেন্ড পর Hello Print হবে।






-------------------------------------------------------Question 
await new Promise((resolve) => setTimeout(resolve, 300));

is here resolve value will change after 300 ms and it'll update to the anyother thing like status?



না, এখানে resolve-এর Value Change হচ্ছে না। বরং ৩০০ms পর resolve() Call হচ্ছে, আর এর মাধ্যমে Promise-কে জানানো হচ্ছে যে কাজ শেষ।


await new Promise((resolve) => setTimeout(resolve, 300));

ধাপে ধাপে:
1. new Promise() একটি Pending Promise তৈরি করে।
2. setTimeout(resolve, 300) বলে ৩০০ms পর resolve Function-টি Call করো।
3. ৩০০ms পর resolve() Call হয়।
4. Promise বুঝতে পারে কাজ শেষ, তাই Fulfilled হয়।
5. await-এর অপেক্ষা শেষ হয়, পরের লাইন Execute হয়।





---------------------------------------------------------------Question

await response.json()

তুমি response থেকেই .json() নিচ্ছ। .json() হলো response object-এর ভেতরের একটা function।

১. Server আসলে যা পাঠায় (শুধু লেখা)
          HTTP/1.1 200 OK                      ← status
          Content-Type: application/json       ← header

[{"id":1,"name":"Tasin","is_active":true}]   ← body



২. fetch এটাকে যে object বানায়

                const response = await fetch(url);

response দেখতে মোটামুটি এমন (সহজ করে দেখানো):

js
{
  ok: true,
  status: 200,
  statusText: "OK",
  headers:
  body: // raw data, সরাসরি পড়ার মতো না 
  json: function () { body পড়ে JS data বানায়  }
}

খেয়াল করো, এখানে name: "Tasin" সরাসরি নেই। তাই response.name দিলে undefined পাবে।


৩. .json() দিয়ে body পড়া

              const users = await response.json();


এখন users হলো:
[
  { id: 1, name: "Tasin", is_active: true }
]



এবার users[0].name দিলে "Tasin" পাবে।




------------------------------------------------------Question
.map(({ id, name, email }) => ({ id, name, email }));

why I'm using id,name,email on both side?


Answer: 

left side: Original Object থেকে তিনটি Property বের করছে (Destructuring)।
right side: নতুন Object তৈরি করছে, যেখানে শুধু এই তিনটি Property থাকবে।

যেমন Original:

{
  id: 1,
  name: "Tasin",
  email: "tasin@gmail.com",
  is_active: true,
  age: 25
}

Result:
{
  id: 1,
  name: "Tasin",
  email: "tasin@gmail.com"
}

কারণ: অপ্রয়োজনীয় Property বাদ দিয়ে Clean Object তৈরি করা।




-------------------------------------------------------Question 
Is finally {} a built-in function?

Answer:
না, finally কোনো Function নয়। এটি JavaScript-এর Built-in Syntax, যা try...catch-এর সঙ্গে ব্যবহার করা হয়।
  try {
    console.log("Try");
  } catch (error) {
    console.log("Error");
  } finally {
    console.log("Always executes");
  }

Error হোক বা না হোক, finally Block Execute হবে।

সাধারণ ব্যবহার:
- Loading বন্ধ করা।
- Connection বা resource cleanup করা।
- Temporary resource release করা।




------------------------------------------------------Question 

return { }-এর ভেতরে return [ ] কেন?

দুটি আলাদা function-এর আলাদা return:

js
return {                 // mockFetch দেয়: response object
  ok: true,
  async json() {
    return [  ];   // json() দেয়: user-দের array
  }
};

[ ] তখনই পাওয়া যায়, যখন তুমি response.json() call করো।

মনে রাখবে: return [] এবং return { users: [] } এক জিনিস নয়। প্রথমটি Array, দ্বিতীয়টি Object।




--------------------------------------Question 
১. Function-এর আগে const কেন? let বা var দেওয়া যাবে?

const, let, var বসে variable-এর আগে। Function-কে variable-এ রাখলেই কেবল এগুলো লাগে।

js
function greet() {}          // declaration: const লাগে না
const greet2 = () => {};     // reassign করা যাবে না (recommended)
let greet3 = () => {};       // পরে অন্য function বসানো যাবে
var greet4 = () => {};       // পুরনো পদ্ধতি, এড়িয়ে চলো

তোমার কোডে const response = await fetcher(apiUrl); লাইনে const function-এর জন্য নয়, result রাখার জন্য।




২. ; কখন দেব?

নিয়ম: Statement শেষে ; দাও, block-এর } শেষে দিও না।

js
function a() {}              // ❌ লাগে না
if (x) {}                    // ❌ লাগে না
const b = () => {};          // ✅ এটি variable assignment
const n = 5;                 // ✅
return users;                // ✅

JavaScript অনেক সময় নিজেই ; বসিয়ে নেয়, তবু লেখা নিরাপদ। বিশেষ করে ( দিয়ে শুরু হওয়া লাইনের (যেমন (async () => {})()) আগের statement-এ ; না থাকলে error হতে পারে।
*/
