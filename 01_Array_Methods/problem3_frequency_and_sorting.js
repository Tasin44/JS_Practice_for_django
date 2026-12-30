/**
 * ============================================================================
 * টপিক: for...of লুপ দিয়ে Frequency Count এবং Immutable Sorting (.toSorted / [...arr].sort)
 * ফোকাস: ড্যাশবোর্ডে অর্ডারের স্ট্যাটাস গণনা করা এবং মূল অ্যারে নষ্ট না করে সর্ট করা
 * ============================================================================
 *
 * 📌 ১. প্রবলেম কোশ্চেন (Problem Question):
 * একটি অ্যাডমিন ড্যাশবোর্ডের জন্য API থেকে অর্ডারের একটি লিস্ট এসেছে।
 *
 * তোমার কাজ:
 * ১) কোন স্ট্যাটাসের কয়টি অর্ডার আছে তা গণনা করো (যেমন: { pending: 3, delivered: 2, cancelled: 1 })।
 * ২) মূল অ্যারেটিকে পরিবর্তন (mutate) না করে অর্ডারের `amount` অনুযায়ী বড় থেকে ছোট
 *    (High to Low) ক্রমে সাজিয়ে নতুন একটি অ্যারে তৈরি করো। (React-এ মূল state অ্যারে
 *    সরাসরি `.sort()` করলে বাগ তৈরি হয়, তাই কপি করে বা `.toSorted()` দিয়ে করতে হয়)।
 *
 * ============================================================================
 * 💡 ২. এটার সলিউশন কিভাবে করব? (How to Solve):
 * ধাপ ১ (Frequency Count): একটি খালি অবজেক্ট `statusCount = {}` নেব। এরপর `for...of`
 *        লুপ চালিয়ে প্রতিটি অর্ডারের `status` দেখব। অবজেক্টে আগে থেকে থাকলে `1` বাড়াব,
 *        না থাকলে `1` সেট করব: `statusCount[status] = (statusCount[status] || 0) + 1`।
 * ধাপ ২ (Sorting): মূল অ্যারে ঠিক রাখতে `[...orders]` স্প্রেড অপারেটর দিয়ে কপি করে তারপর
 *        `.sort((a, b) => b.amount - a.amount)` চালাব (অথবা আধুনিক JS-এ `orders.toSorted(...)`)।
 * ============================================================================
 */

const orders = [
  { orderId: "ORD-01", amount: 1500, status: "pending" },
  { orderId: "ORD-02", amount: 4200, status: "delivered" },
  { orderId: "ORD-03", amount: 800, status: "pending" },
  { orderId: "ORD-04", amount: 3100, status: "cancelled" },
  { orderId: "ORD-05", amount: 5000, status: "delivered" },
  { orderId: "ORD-06", amount: 1200, status: "pending" }
];

// ============================================================================
// ✅ ৩. সলিউশন উইথ কমেন্ট (Solution with Comments):
// ============================================================================

// কাজ ১: প্রতিটি স্ট্যাটাসের ফ্রিকোয়েন্সি গণনা
function countOrderStatuses(orderList) {
  const counts = {};

  for (const order of orderList) {
    const currentStatus = order.status;
    // যদি আগে থেকেই অবজেক্টে থাকে তবে তার সাথে ১ যোগ হবে, না থাকলে ০ + ১ = ১ হবে
    counts[currentStatus] = (counts[currentStatus] || 0) + 1;
  }

  return counts;
}

// কাজ ২: মূল অ্যারে অক্ষত রেখে বড় থেকে ছোট অ্যামাউন্ট অনুযায়ী সর্ট করা
function sortOrdersByHighestAmount(orderList) {
  // স্প্রেড অপারেটর [...orderList] দিয়ে কপি করে সর্ট করছি যাতে মূল orders অ্যারে বদলে না যায়
  return [...orderList].sort((a, b) => b.amount - a.amount);
}

console.log("Order Status Summary:", countOrderStatuses(orders));
console.log("Top Orders (High to Low):", sortOrdersByHighestAmount(orders));
console.log("Original First Order Still Intact:", orders[0].orderId); // ORD-01 ই থাকবে


