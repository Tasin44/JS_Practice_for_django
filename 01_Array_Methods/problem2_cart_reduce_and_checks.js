/**
 * ============================================================================
 * টপিক: Array Methods - reduce(), some(), every(), unary + operator
 * ফোকাস: ই-কমার্স কার্ট ক্যালকুলেশন এবং ভ্যালিডেশন চেক (API Checkout এর আগে)
 * ============================================================================
 *
 * 📌 ১. প্রবলেম কোশ্চেন (Problem Question):
 * ধরো, ইউজার চেকআউট বাটনে ক্লিক করার আগে ফ্রন্টএন্ডে কার্টের ডেটা চেক করতে হবে।
 * কখনো কখনো HTML input field থেকে `quantity` স্ট্রিং হিসেবে আসে (যেমন: "2"),
 * যেটাকে নাম্বারে কনভার্ট করা না হলে যোগ করার সময় NaN বা ভুল স্ট্রিং জোড়া লাগার সমস্যা হয়।
 *
 * তোমার কাজ:
 * ১) চেক করো কার্টের **সবগুলো** আইটেমের স্টক ভ্যালিড কিনা (`quantity > 0`) -> `every()` দিয়ে।
 * ২) চেক করো কার্টে **অন্তত একটি** ফ্রি ডেলিভারি এলিজিবল আইটেম (`freeDelivery: true`) আছে কিনা -> `some()` দিয়ে।
 * ৩) কার্টের মোট দাম (Total Price) বের করো -> `reduce()` এবং unary `+` অপারেটর ব্যবহার করে।
 *
 * ============================================================================
 * 💡 ২. এটার সলিউশন কিভাবে করব? (How to Solve):
 * ধাপ ১: স্ট্রিং সংখ্যাকে নাম্বারে বদলাতে ভ্যারিয়েবলের আগে `+` (Unary plus, যেমন `+item.qty`)
 *        বসালে সহজেই নাম্বার হয়ে যায়। আর যদি ইনভ্যালিড স্ট্রিং হয় তবে `Number.isNaN()` দিয়ে চেক করব।
 * ধাপ ২: `.every()` সব আইটেম শর্ত মানলে `true` দেয়, একটিও না মানলে `false` দেয়।
 * ধাপ ৩: `.some()` যেকোনো একটি আইটেম শর্ত মানলেই `true` দেয়।
 * ধাপ ৪: `.reduce((acc, item) => ..., 0)` দিয়ে শুরুতে মোট দাম `0` ধরে প্রতি আইটেমের
 *        `(price * quantity)` যোগ করে ফাইনাল সামারি অবজেক্ট রিটার্ন করব।
 * ============================================================================
 */

const cartItems = [
  { id: 1, name: "Django Book", price: "550", qty: "2", freeDelivery: false },
  { id: 2, name: "React Course", price: 1200, qty: "1", freeDelivery: true },
  { id: 3, name: "Notebook", price: "100", qty: 3, freeDelivery: false }
];

// ============================================================================
// ✅ ৩. সলিউশন উইথ কমেন্ট (Solution with Comments):
// ============================================================================

function getCheckoutSummary(cart) {
  // ১. সব আইটেমের পরিমাণ ০ এর বেশি কিনা চেক (Unary + দিয়ে স্ট্রিং থেকে নাম্বার করা হয়েছে)
  const isAllValidQty = cart.every((item) => +item.qty > 0);

  // ২. অন্তত একটি আইটেমে ফ্রি ডেলিভারি আছে কিনা চেক
  const hasFreeDelivery = cart.some((item) => item.freeDelivery === true);

  // ৩. reduce() দিয়ে পুরো কার্টের মোট দাম হিসাব করা
  const subTotal = cart.reduce((total, item) => {
    const price = +item.price; // স্ট্রিং "550" হয়ে যাবে নাম্বার 550
    const quantity = +item.qty;

    // সেফটি চেক: কোনো কারণে ভুল ইনপুটের জন্য NaN হলে যেন পুরো যোগফল NaN না হয়ে যায়
    if (Number.isNaN(price) || Number.isNaN(quantity)) {
      return total;
    }

    return total + price * quantity;
  }, 0); // Here 0 is initial value of reduce() function, which indicated total = 0

  // ফ্রি ডেলিভারি থাকলে ডেলিভারি চার্জ ০, নাহলে ৬০ টাকা
  const deliveryCharge = hasFreeDelivery ? 0 : 60;

  return {
    canProceedToCheckout: isAllValidQty,
    subTotal,
    deliveryCharge,
    grandTotal: subTotal + deliveryCharge
  };
}

console.log("Checkout Summary:", getCheckoutSummary(cartItems));

