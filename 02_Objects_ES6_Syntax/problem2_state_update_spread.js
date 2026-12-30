/**
 * ============================================================================
 * টপিক: Spread Operator (...) এবং Rest Operator (...) - Immutability
 * ফোকাস: React State আপডেট এবং API-তে ডেটা পাঠানোর আগে সংবেদনশীল ফিল্ড বাদ দেওয়া
 * ============================================================================
 *
 * 📌 ১. প্রবলেম কোশ্চেন (Problem Question):
 * React বা আধুনিক ফ্রন্টএন্ডে ফর্মের ডেটা অবজেক্ট আকারে থাকে।
 *
 * তোমার দুটি কাজ:
 * ১) `updateFormState(currentState, updates)`: মূল `currentState` অবজেক্টকে পরিবর্তন না করে
 *    (Shallow/Nested copy করে) নতুন ডেটা মার্জ করে নতুন অবজেক্ট রিটার্ন করো।
 * ২) `prepareApiPayload(formState)`: ব্যাকএন্ড API-তে POST করার সময় ফর্মের ভেতর থাকা
 *    `confirmPassword` এবং `uiError` ফিল্ড দুটি পাঠানোর দরকার নেই। Rest operator (`...`)
 *    ব্যবহার করে এই দুটি ফিল্ড বাদ দিয়ে বাকি সব ডেটা নিয়ে ক্লিন পেলোড তৈরি করো।
 *
 * ============================================================================
 * 💡 ২. এটার সলিউশন কিভাবে করব? (How to Solve):
 * ধাপ ১: স্প্রেড অপারেটর `{ ...currentState, ...updates }` ব্যবহার করলে পুরোনো অবজেক্টের
 *        কপি তৈরি হয় এবং নতুন প্রপার্টিগুলো ওভাররাইট হয়।
 * ধাপ ২: অবজেক্ট ডিস্ট্রাকচারিংয়ের সময় বাম পাশে `{ confirmPassword, uiError, ...cleanPayload } = state`
 *        লিখলে প্রথম দুটি ফিল্ড আলাদা হয়ে যায় এবং বাকি সব প্রপার্টি `cleanPayload`-এর ভেতর চলে আসে!
 * ============================================================================
 */

const initialSignupForm = {
  username: "tasin_dev",
  email: "tasin@example.com",
  password: "secret123",
  confirmPassword: "secret123",
  role: "developer",
  uiError: null
};

// ============================================================================
// ✅ ৩. সলিউশন উইথ কমেন্ট (Solution with Comments):
// ============================================================================

// কাজ ১: পুরোনো স্টেট নষ্ট না করে নতুন স্টেট তৈরি (React setForm এ ঠিক এভাবেই কাজ করা হয়)
const updateFormState = (currentState, newValues) => {
  return {
    ...currentState,
    ...newValues
  };
};

// কাজ ২: Rest Operator ব্যবহার করে অপ্রয়োজনীয় ফ্রন্টএন্ড ফিল্ড বাদ দিয়ে API পেলোড বানানো
const prepareApiPayload = (formState) => {
  // confirmPassword এবং uiError আলাদা করে বাকি সব ফিল্ড apiData তে নিয়ে নিলাম
  const { confirmPassword, uiError, ...apiData } = formState;
  return apiData;
};

// টেস্ট করে দেখা যাক:
const updatedForm = updateFormState(initialSignupForm, {
  email: "tasin.new@example.com",
  uiError: "Checked"
});

const payloadForDjango = prepareApiPayload(updatedForm);

console.log("Original Email (Unchanged):", initialSignupForm.email);
console.log("Clean Payload for Django API:", payloadForDjango);
