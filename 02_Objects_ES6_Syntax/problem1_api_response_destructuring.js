/**
 * ============================================================================
 * টপিক: Object Destructuring, Optional Chaining (?.), Nullish Coalescing (??), String Prefix/Suffix
 * ফোকাস: Django REST API এর Nested JSON থেকে নিরাপদে ডেটা বের করা (যাতে অ্যাপ ক্র্যাশ না করে)
 * ============================================================================
 *
 * 📌 ১. প্রবলেম কোশ্চেন (Problem Question):
 * ফ্রন্টএন্ডে কাজ করার সময় সবচেয়ে কমন এরর হলো:
 * "Uncaught TypeError: Cannot read properties of null (reading 'city')"
 * কারণ ব্যাকএন্ড থেকে অনেক সময় কোনো ইউজারের `profile` বা `address` ফিল্ড `null` আসে!
 * আবার ইমেজের URL কখনো রিলেটিভ পাথ (`/media/avatar.png`) হিসেবে আসে, কখনো পুরো URL আসে।
 *
 * তোমার কাজ:
 * একটি ফাংশন লেখো যা ইউজারের API রেসপন্স অবজেক্ট নেবে এবং নিরাপদে রিটার্ন করবে:
 * ১) `fullName`: ইউজারের `first_name` ও `last_name` (Template Literal ব্যবহার করে)।
 * ২) `city`: `user.profile.address.city` থেকে শহর বের করবে, না থাকলে ডিফল্ট `"Dhaka"` বসাবে (`?.` এবং `??` দিয়ে)।
 * ৩) `points`: ইউজারের `reward_points` যদি `0` হয় তবে `0`-ই দেখাবে, কিন্তু `null` বা `undefined` হলে `"No Points"` দেখাবে (খেয়াল করো: `||` দিলে `0` কে falsy ধরে ভুল করে ফেলে, তাই `??` লাগবে!)।
 * ৪) `avatarUrl`: যদি `avatar` স্ট্রিংটি `"http"` দিয়ে শুরু হয় (`.startsWith()`), তবে সেটাই রাখবে; আর যদি `"/media/"` দিয়ে শুরু হয় তবে সামনে `"http://127.0.0.1:8000"` যোগ করে দেবে।
 *
 * ============================================================================
 * 💡 ২. এটার সলিউশন কিভাবে করব? (How to Solve):
 * ধাপ ১: অবজেক্ট ডিস্ট্রাকচারিং `{ first_name, last_name, reward_points } = apiUser` দিয়ে মূল প্রপার্টিগুলো আনব।
 * ধাপ ২: গভীরের ডেটার জন্য `apiUser?.profile?.address?.city ?? "Dhaka"` ব্যবহার করব।
 * ধাপ ৩: স্ট্রিং প্রিফিক্স চেক করার জন্য `.startsWith("http")` মেথড ব্যবহার করব।
 * ============================================================================
 */

const djangoUserResponse1 = {
  id: 1,
  first_name: "Tasin",
  last_name: "Ahmed",
  reward_points: 0, // ০ একটি ভ্যালিড সংখ্যা!
  profile: {
    avatar: "/media/users/tasin.png",
    address: {
      city: "Chattogram"
    }
  }
};

const djangoUserResponse2 = {
  id: 2,
  first_name: "Rahim",
  last_name: "Uddin",
  reward_points: null,
  profile: null // নতুন ইউজার, এখনো প্রোফাইল আপডেট করেনি!
};

// ============================================================================
// ✅ ৩. সলিউশন উইথ কমেন্ট (Solution with Comments):
// ============================================================================

const BASE_BACKEND_URL = "http://127.0.0.1:8000";

function normalizeUserData(apiUser) {
  // ১. Object Destructuring করে প্রয়োজনীয় ফিল্ডগুলো বের করে নেওয়া
  const { first_name = "Guest", last_name = "", reward_points } = apiUser;

  // ২. Optional Chaining (?.) ও Nullish Coalescing (??) দিয়ে নিরাপদে city বের করা
  const city = apiUser?.profile?.address?.city ?? "Dhaka";

  // ৩. ?? ব্যবহার করায় reward_points = 0 হলেও 0 ই থাকবে (|| দিলে ভুল করে "No Points" হয়ে যেত)
  const points = reward_points ?? "No Points";

  // ৪. ইমেজ পাথ প্রিফিক্স চেক (.startsWith)
  const rawAvatar = apiUser?.profile?.avatar;
  let avatarUrl = "https://via.placeholder.com/150"; // ডিফল্ট অ্যাভাটার

  if (rawAvatar) {
    avatarUrl = rawAvatar.startsWith("http") ? rawAvatar : `${BASE_BACKEND_URL}${rawAvatar}`;
  }

  return {
    fullName: `${first_name} ${last_name}`.trim(),
    city,
    points,
    avatarUrl
  };
}

console.log("User 1 (Complete Profile):", normalizeUserData(djangoUserResponse1));
console.log("User 2 (Null Profile - No Crash!):", normalizeUserData(djangoUserResponse2));




/**
 * ----------------------Question:
 * why not reward_points like 
  const points =apiUser?. reward_points ?? "No Points";

 কারণ আগেই Destructuring করে reward_points বের করে নেওয়া হয়েছে:
const { reward_points } = apiUser;


তাই সরাসরি ব্যবহার করা যাচ্ছে:
const points = reward_points ?? "No Points";


তবে চাইলে এভাবেও লিখতে পারো:
const points = apiUser?.reward_points ?? "No Points";


দুটোই ঠিক। শুধু প্রথমটিতে Destructuring করা variable ব্যবহার করা হয়েছে।




------------------------Question: 
const city = apiUser?.profile?.address?.city ?? "Dhaka";


এই লাইনটা ধাপে ধাপে:

    apiUser?.profile → profile আছে? থাকলে ভেতরে যাও, না থাকলে (null) → undefined (crash নয়)।

    ?.address → address আছে? থাকলে যাও, না থাকলে → undefined।

    ?.city → city আছে? থাকলে তার মান, না থাকলে → undefined।

    ?? "Dhaka" → ফলাফল null বা undefined হলে → "Dhaka" বসাও; নাহলে আসল মান।

সংক্ষেপে: ?. = "থাকলে ঢোকো, না থাকলে crash কোরো না"; ?? = "শূন্য/খালি হলে ডিফল্ট দাও"। তাই প্রোফাইল/ঠিকানা না থাকলেও কোড ভেঙে পড়ে না, "Dhaka" রিটার্ন করে।
*/
