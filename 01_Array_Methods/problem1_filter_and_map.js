/**
 * ============================================================================
 * টপিক: Array Methods - filter(), map(), join()
 * ফোকাস: API থেকে আসা ডেটা ফিল্টার করে ফ্রন্টএন্ডে দেখানোর উপযোগী করা
 * ============================================================================
 *
 * 📌 ১. প্রবলেম কোশ্চেন (Problem Question):
 * ধরো, তোমার Django ব্যাকএন্ড API থেকে কিছু প্রোডাক্টের লিস্ট JSON আকারে এসেছে।
 * কিছু প্রোডাক্ট স্টকে আছে (inStock: true), আর কিছু স্টকে নেই (inStock: false)।
 * আবার কিছু প্রোডাক্টের ডিসকাউন্ট আছে।
 *
 * তোমার কাজ:
 * ১) শুধুমাত্র যে প্রোডাক্টগুলো স্টকে আছে (inStock === true) সেগুলো আলাদা করো।
 * ২) প্রতিটি স্টকে থাকা প্রোডাক্টের জন্য নতুন একটি অবজেক্ট তৈরি করো যেখানে থাকবে:
 *    - id
 *    - title (প্রোডাক্টের নাম)
 *    - finalPrice (যদি discount থাকে তাহলে মূল দাম থেকে বাদ দিয়ে, না থাকলে মূল দাম)
 *    - tagText (tags অ্যারেটিকে কমা ও স্পেস ", " দিয়ে জোড়া লাগিয়ে একটি স্ট্রিং বানাও)
 *
 * ============================================================================
 * 💡 ২. এটার সলিউশন কিভাবে করব? (How to Solve):
 * ধাপ ১: প্রথমে মূল অ্যারের ওপর `.filter()` চালাব। শর্ত দেব `product.inStock === true`।
 *        এতে স্টকের বাইরের প্রোডাক্টগুলো বাদ পড়ে যাবে।
 * ধাপ ২: ফিল্টার করা অ্যারের ওপর `.map()` চালাব, কারণ আমাদের প্রতিটি এলিমেন্টকে
 *        বদলে নতুন ফরম্যাটে (UI বা React Component-এ পাঠানোর মতো করে) সাজাতে হবে।
 * ধাপ ৩: `.map()` এর ভেতরে ডিসকাউন্ট হিসাব করব এবং `tags` অ্যারের ওপর `.join(", ")`
 *        ব্যবহার করে স্ট্রিং বানিয়ে রিটার্ন করব।
 * ============================================================================
 */

// ব্যাকএন্ড API থেকে আসা ডামি ডেটা
const apiProducts = [
  { id: 101, name: "Wireless Mouse", price: 1200, discount: 200, inStock: true, tags: ["electronics", "accessories"] },
  { id: 102, name: "Mechanical Keyboard", price: 3500, discount: 0, inStock: false, tags: ["electronics", "gaming"] },
  { id: 103, name: "USB-C Hub", price: 1800, discount: 300, inStock: true, tags: ["accessories", "laptop"] },
  { id: 104, name: "Monitor Stand", price: 1500, discount: 0, inStock: true, tags: ["desk", "office"] }
];

// ============================================================================
// ✅ ৩. সলিউশন উইথ কমেন্ট (Solution with Comments):
// ============================================================================

function formatAvailableProducts(products) {
  return products
    // ধাপ ১: শুধু স্টকে থাকা প্রোডাক্টগুলো রাখছি
    .filter((product) => product.inStock === true)
    // ধাপ ২: ফ্রন্টএন্ড কার্ডে দেখানোর জন্য নতুন অবজেক্ট ফরম্যাট তৈরি করছি
    .map((product) => {
      const calculatedPrice = product.price - product.discount;

      return {
        id: product.id,
        title: product.name,
        finalPrice: calculatedPrice,
        // join() ব্যবহার করে অ্যারের আইটেমগুলোকে একটি স্ট্রিংয়ে রূপান্তর করছি
        tagText: product.tags.join(", ")
      };
    });
}

// ফাংশন কল করে রেজাল্ট চেক করা
const uiReadyProducts = formatAvailableProducts(apiProducts);
console.log("UI Ready Products:", uiReadyProducts);

/*
-----------------------------------------Question: 

.filter((product) => product.inStock === true)

WHEN i'M using that line , isn't is should I write like apiProducts.filter, তাহলে এরে.filter কেনো লিখলাম না? 


Answer: 

এখানে মূল বিষয় হলো Function Parameter।

তোমার কোডটি দেখো:
function formatAvailableProducts(products) {
  return products
    .filter((product) => product.inStock === true);
}


যখন তুমি Function Call করছ:
formatAvailableProducts(apiProducts);


তখন যা হচ্ছে:

Step 1: apiProducts Array-টি products Parameter-এর মধ্যে চলে যাচ্ছে।

অর্থাৎ:

products = apiProducts;


Step 2: তাই Function-এর ভিতরে products এবং apiProducts একই Array-কে নির্দেশ করছে।

সেজন্য লিখছি:

products.filter(...)
apiProducts.filter(...) লিখতে হচ্ছে না।

তাহলে দুটো কি একই?

হ্যাঁ, এই ক্ষেত্রে দুটোই কাজ করবে:
apiProducts.filter(...)
products.filter(...)

কিন্তু Function-এর ভিতরে products ব্যবহার করাই ভালো, কারণ Function-টি যেকোনো Array গ্রহণ করতে পারবে।





-------------------------------------Question: 

return products শুরুতে কেন লিখেছি?

কারণ আমরা Method Chaining ব্যবহার করছি।
return products
  .filter(...)
  .map(...);


এখানে কাজের ধাপ:
1. প্রথমে products Array নেওয়া হচ্ছে।
2. তার ওপর .filter() চালানো হচ্ছে।
3. Filter-এর Result-এর ওপর .map() চালানো হচ্ছে।
4. সবশেষে Final Result Return হচ্ছে।


function formatAvailableProducts(products) {

  const filteredProducts = products.filter(
    product => product.inStock === true
  );

  const formattedProducts = filteredProducts.map(product => {
    return {
      id: product.id,
      title: product.name,
      finalPrice: product.price - product.discount,
      tagText: product.tags.join(", ")
    };
  });

  return formattedProducts;
}



----------------------------------------------Question 
map() কেন ব্যবহার করছি?
ধরো, API থেকে একটি Product এসেছে:
{
  id: 101,
  name: "Wireless Mouse",
  price: 1200,
  discount: 200,
  inStock: true,
  tags: ["electronics", "accessories"]
}


আমরা এটাকে পরিবর্তন করে নতুন Format বানাচ্ছি:
{
  id: 101,
  title: "Wireless Mouse",
  finalPrice: 1000,
  tagText: "electronics, accessories"
}


এখানে map() প্রতিটি পুরোনো Object থেকে নতুন Object তৈরি করছে।




*/