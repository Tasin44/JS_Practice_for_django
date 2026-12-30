/**
 * ============================================================================
 * টপিক: JavaScript Closure, Higher Order Function, setTimeout (Debounce)
 * ফোকাস: সার্চ বক্সে টাইপ করার সময় প্রতি অক্ষরে API কল না করে থামার পর কল করা
 * ============================================================================
 *
 * 📌 ১. প্রবলেম কোশ্চেন (Problem Question):
 * ধরো, তোমার Django প্রজেক্টে একটি প্রোডাক্ট সার্চ ইনপুট বক্স আছে।
 * ইউজার যদি `"laptop"` লেখে (৬টি অক্ষর), আর তুমি `onInput`/`onChange` এ সরাসরি API কল করো,
 * তাহলে সার্ভারে ৬ বার রিকোয়েস্ট যাবে! এতে সার্ভার স্লো হয়ে যাবে।
 *
 * তোমার কাজ:
 * Closure এবং `setTimeout` ব্যবহার করে একটি `createDebounce(fn, delay)` ফাংশন তৈরি করো।
 * ইউজার টাইপ করা থামানোর `delay` মিলিসেকেন্ড পর শুধুমাত্র শেষের সার্চ টেক্সট দিয়ে ফাংশনটি রান হবে।
 *
 * ============================================================================
 * 💡 ২. এটার সলিউশন কিভাবে করব? (How to Solve):
 * ধাপ ১: `createDebounce` ফাংশনের ভেতরে একটি `timerId` ভ্যারিয়েবল নেব।
 * ধাপ ২: ভেতর থেকে আরেকটি ফাংশন রিটার্ন করব (এটাই Closure তৈরি করবে, ফলে ভেতরের ফাংশনটি
 *        আগের `timerId` মনে রাখতে পারবে!)।
 * ধাপ ৩: ইউজার নতুন অক্ষর টাইপ করলেই `clearTimeout(timerId)` দিয়ে আগের টাইমার বাতিল করে দেব,
 *        এবং নতুন `setTimeout` সেট করব।
 * ============================================================================
 */

// ============================================================================
// ✅ ৩. সলিউশন উইথ কমেন্ট (Solution with Comments):
// ============================================================================

function createDebounce(callback, delay) {
  // এই timerId ভ্যারিয়েবলটি Closure-এর মাধ্যমে সংরক্ষিত থাকবে
  let timerId;

  return function (...args) {// args = সব arguments এক অ্যারেতে
    // ইউজার আবার টাইপ করলে আগের অপেক্ষমাণ টাইমারটি বাতিল করে দাও
    clearTimeout(timerId);

    // নতুন টাইমার সেট করো: নির্দিষ্ট সময় পর আসল ফাংশন কল হবে
    timerId = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}

// ডামি API কল ফাংশন
const fetchSearchResults = (searchQuery) => {
  console.log(`🌐 Django API কল হচ্ছে এই কিওয়ার্ড দিয়ে: "${searchQuery}"`);
};

// ৫০০ মিলিসেকেন্ড ডিবাউন্স সহ সার্চ ফাংশন তৈরি
const handleSearchInput = createDebounce(fetchSearchResults, 500);

// সিমুলেশন: ইউজার দ্রুত টাইপ করছে "r" -> "re" -> "rea" -> "react"
console.log("ইউজার টাইপ শুরু করল...");
handleSearchInput("r");
handleSearchInput("re");
handleSearchInput("rea");
handleSearchInput("react"); // শুধুমাত্র এই শেষেরটির জন্য ৫০০ms পর ১ বার API কল হবে!
/*
মূল কথা

প্রতি অক্ষরে আগের টাইমার বাতিল হয়, তাই শুধু শেষ টাইমারটি চলে।

Execution Order


ধাপ ১: ফাংশন মেমোরিতে রাখা
JS createDebounce আর fetchSearchResults কে চিনে রাখে। কোনোটিই এখনো চলে না।


ধাপ ২: createDebounce কল

const handleSearchInput = createDebounce(fetchSearchResults, 500);


-callback = fetchSearchResults, delay = 500
-let timerId; এর মান এখন undefined
-ভেতরের ফাংশনটি setTimerout () return হয়ে handleSearchInput এ জমা হয়

createDebounce শেষ হলেও ভেতরের ফাংশন timerId, callback, delay মনে রাখে। এটাই Closure।

ধাপ ৩: প্রথম লগ
ইউজার টাইপ শুরু করল... প্রিন্ট হয়।

ধাপ ৪: চারটি কল, পরপর সঙ্গে সঙ্গে

প্রতিবার দুটি কাজ: clearTimeout(timerId), তারপর নতুন setTimeout। (নিচের T1, T2 হলো টাইমার ID বোঝানোর নাম।)

কল	        args	        বাতিল হয়	          নতুন timerId
("r")	       ["r"]	        কিছু না	                    T1
("re")	     ["re"]	        T1	                       T2
("rea")	     ["rea"]	      T2	                       T3
("react")	   ["react"]	    T3	                       T4 (বেঁচে থাকে)



ধাপ ৫: প্রায় ৫০০ms পর

T4 শেষ → callback("react") → fetchSearchResults("react")

শেষ setTimeout-এর ভেতরের arrow function চলে → callback(...args) → fetchSearchResults("react")।


এখন প্রশ্ন হলো ঃ 
callback(...args) টু fetchSearchResults("react")
এদের মধ্যে কানেকশন টা কোথায় স্টাব্লিস্ট হয়েছিলো ?

const handleSearchInput = createDebounce(fetchSearchResults, 500);


এখানে createDebounce কল হওয়ার সময়:
-callback প্যারামিটারে fetchSearchResults ফাংশনটাই ঢুকেছে।
-delay = 500।

এখন createDebounce-এর ভেতরের ফাংশনটি closure হিসেবে callback (মানে fetchSearchResults) এবং delay মনে রেখেছে। এই "মনে রাখা"-ই হলো কানেকশন।






Output
ইউজার টাইপ শুরু করল...
🌐 Django API কল হচ্ছে এই কিওয়ার্ড দিয়ে: "react"



...args এর কাজ

function (...args)   // সব ইনপুট একটি array তে জমা করে: ["react"]
callback(...args)    // array খুলে আবার পাঠায়: "react"


মনে রাখার সূত্র
Closure timerId মনে রাখে
clearTimeout আগের কাজ বাতিল করে
setTimeout নতুন করে অপেক্ষা শুরু করে

বাস্তবে ইউজার যদি দুই অক্ষরের মাঝে ৫০০ms এর বেশি থামে, তাহলে তখনও একটি API কল যাবে।


















*/