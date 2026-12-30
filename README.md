# 🚀 JavaScript Refresh & API Integration Practice (Django + React Prep)

আপনার দেওয়া টপিক লিস্ট অনুযায়ী **Django ফ্রন্টএন্ড API ইন্টিগ্রেশন** এবং **React-এ ফিরে যাওয়ার প্রস্তুতির** জন্য সবচেয়ে দরকারি প্রবলেমগুলো ৫টি আলাদা ফোল্ডারে সাজানো হয়েছে।

প্রতিটি ফাইলের ভেতরে ৩টি অংশ আছে:
1. **📌 প্রবলেম কোশ্চেন (Problem Question)** — বাস্তব প্রজেক্টে যে সমস্যার মুখোমুখি হতে হয়।
2. **💡 এটার সলিউশন কিভাবে করব? (How to Solve)** — কোড করার আগে ধাপে ধাপে চিন্তা করার উপায়।
3. **✅ সলিউশন উইথ কমেন্ট (Solution with Comments)** — সহজ বাংলায় কমেন্টসহ পূর্ণাঙ্গ কোড।

---

## 📂 ফোল্ডার ও প্র্যাকটিস অর্ডার

### ১. `01_Array_Methods` (API ডেটা প্রসেসিং)
- `problem1_filter_and_map.js` — `filter()`, `map()`, `join()` দিয়ে স্টকে থাকা প্রোডাক্ট আলাদা করে UI কার্ডের উপযোগী করা।
- `problem2_cart_reduce_and_checks.js` — `reduce()`, `some()`, `every()` এবং unary `+` অপারেটর (NaN এড়াতে) দিয়ে কার্টের হিসাব।
- `problem3_frequency_and_sorting.js` — `for...of` দিয়ে অর্ডার স্ট্যাটাস গণনা এবং মূল অ্যারে নষ্ট না করে (Immutable) `.sort()` করা।

### ২. `02_Objects_ES6_Syntax` (JSON ও React State)
- `problem1_api_response_destructuring.js` — Nested Django API রেসপন্স থেকে ক্র্যাশ ছাড়াই ডেটা বের করা (`?.`, `??`, Destructuring, `.startsWith()`)।
- `problem2_state_update_spread.js` — Spread (`...`) দিয়ে স্টেট আপডেট এবং Rest (`...`) দিয়ে API-তে পাঠানোর আগে অপ্রয়োজনীয় ফিল্ড বাদ দেওয়া।

### ৩. `03_Functions_Closures_Debounce` (পারফরম্যান্স ও লজিক)
- `problem1_search_debounce_closure.js` — Closure ও `setTimeout` দিয়ে লাইভ সার্চ ইনপুটের জন্য **Debounce** তৈরি (যাতে প্রতি অক্ষরে API কল না হয়)।

### ৪. `04_Async_Await_API_Integration` (Django & REST API)
- `problem1_fetch_get_with_error_handling.js` — `async/await`, `try/catch/finally`, লোডিং স্টেট এবং `404/500` HTTP এরর ধরা (`!response.ok`)।
- `problem2_django_post_api_integration.js` — কুকি থেকে Django `csrftoken` বের করা, `POST` রিকোয়েস্ট পাঠানো এবং `400 Validation Error` ও `403 CSRF Error` হ্যান্ডেল করা।

### ৫. `05_DOM_Events_Browser` (ব্রাউজার প্র্যাকটিস)
- `problem1_dynamic_todo_and_events.html` — ফর্ম সাবমিট (`preventDefault`), ইনপুট ভ্যালিডেশন এবং **Event Bubbling / Delegation**।
- `problem2_live_api_user_search.html` — মিনি প্রজেক্ট: পেজ লোডে `fetch()` API কল + সার্চ Debounce + ড্রপডাউন ফিল্টার + কার্ড রেন্ডারিং।

---

## ▶️ কিভাবে রান ও প্র্যাকটিস করবেন?

1. **`.js` ফাইলগুলো টার্মিনালে রান করতে:**
   ```powershell
   node .\01_Array_Methods\problem1_filter_and_map.js
   ```
2. **`.html` ফাইলগুলো রান করতে:**
   `05_DOM_Events_Browser` ফোল্ডারের `.html` ফাইলগুলোতে ডাবল-ক্লিক করে যেকোনো ব্রাউজারে (Chrome/Edge) ওপেন করুন এবং `F12` চেপে Console/Network ট্যাব দেখে প্র্যাকটিস করুন।
3. **নিজে প্র্যাকটিস করার টিপস:**
   ফাইল ওপেন করে প্রথমে শুধু **প্রবলেম কোশ্চেন** ও **কিভাবে সলিউশন করব** অংশটুকু পড়ে নিচে নিজে ফাংশনটি লেখার চেষ্টা করুন, তারপর সলিউশনের সাথে মিলিয়ে নিন!
