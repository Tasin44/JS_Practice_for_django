/*
Part 2: JavaScript-এ fetch() কী?
JavaScript-এ API call করার জন্য আমরা fetch() ব্যবহার করব।
এটি browser-এর built-in function
*/

// Basic structure of fetch():
// Step 1: Call fetch() with the URL
fetch(url, options)

  // Step 2: fetch returns a "Response" object.
  // .json() converts the response body into a JS object
  .then(response => response.json())

  // Step 3: Now you have the actual data
  .then(data => {
    console.log(data); // { name: "Tasin", id: 26, salary: 17500 }
  })

  // Step 4: Catch any error (network fail, bad URL, etc.)
  .catch(error => {
    console.error("Something went wrong:", error);
  });

///but nowadays we use async/await 



//-------------------------------------------------Step 1: The Simplest GET Request-------------------------------------

// Step 1: Basic HTML

/*
                <button id="getProfileBtn">Get Profile</button>
                <div id="profileData"></div>
*/

// Step 2: JavaScript দিয়ে API call
const getProfileBtn = document.getElementById("getProfileBtn");

getProfileBtn.addEventListener("click", getProfile);// Button-এ click করলে getProfile() function execute হবে।


//JS
async function getProfile() {//ফাংশনটিকে async বানানো হয়েছে যাতে ভিতরে await ব্যবহার করা যায়।
    const response = await fetch("http://127.0.0.1:8000/api/profiles/26/");
    // → fetch() সার্ভারে রিকোয়েস্ট পাঠায় এবং Promise রিটার্ন করে।
    // await দিয়ে Promise শেষ হওয়া পর্যন্ত অপেক্ষা করা হয়।যাতে কোড পরের লাইনে না চলে যায় । 


    const data = await response.json();//→ রেসপন্সকে JSON-এ রূপান্তর করতেও সময় লাগে, তাই আবার await।
    console.log(data);
}
/*
কেন async এবং await?

-fetch() এবং response.json() Promise রিটার্ন করে (তাৎক্ষণিক রেজাল্ট দেয় না)।

-await না দিলে কোড পরের লাইনে চলে যাবে, ডেটা আসার আগেই।
async ফাংশন ছাড়া await ব্যবহার করা যায় না।

সহজ কথায়:
async = এই ফাংশনে অপেক্ষা করতে পারব
await = ফলাফল আসা পর্যন্ত অপেক্ষা করো

1. fetch() API request পাঠাবে।
2. await ওই function-এর execution pause করবে।
3. Browser অন্য কাজ করতে পারবে।
4. API response আসলে function আবার continue করবে।
5. console.log("Hello") execute হবে।
*/



//-----------------Improvement of GET using Try catch 

/*
মনে রাখবে, fetch() সাধারণত 404 বা 500-এর জন্য নিজে থেকে catch-এ যায় না। Network failure হলে যায়। তাই response.ok check করা জরুরি।
*/

async function getProfile() {

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/api/profiles/26/"
        );

        // HTTP error check
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        // JSON data convert
        const data = await response.json();

        console.log(data);

    } catch (error) {

        console.log("API Error:", error.message);

    }
}

/*

1. JSON vs JavaScript Object
Method	                                    কাজ
JSON.stringify(data)	                    JS Object → JSON String
response.json()	                          Response JSON → JS Object
*/


