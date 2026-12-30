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
    // ১. API রিকোয়েস্ট পাঠানো (রিয়েল প্রজেক্টে fetcher এর বদলে সরাসরি fetch(apiUrl) লিখবে)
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
