
// Part 4: POST API — Backend-এ নতুন Data পাঠানো
// এবার ধরো তুমি নতুন profile তৈরি করবে।

API:
POST /api/profiles/


// তোমাকে Backend-এ এই data পাঠাতে হবে:
{
  "name": "Tasin",
  "id": 26,
  "salary": 17500
}


// Step 1: HTML
/*
                <input type="text" id="name" placeholder="Enter name">

                <input type="number" id="userId" placeholder="Enter ID">

                <input type="number" id="salary" placeholder="Enter salary">

                <button id="createProfileBtn">Create Profile</button>

*/

// Step 2: JavaScript


const createProfileBtn = document.getElementById("createProfileBtn");

createProfileBtn.addEventListener("click", createProfile);

async function createProfile() {

    // Step 1: Input থেকে data নিচ্ছি
    const name = document.getElementById("name").value;

    const id = document.getElementById("userId").value;

    const salary = document.getElementById("salary").value;

    // Step 2: JavaScript object তৈরি করছি
    const profileData = {
        name: name,
        id: Number(id),
        salary: Number(salary)
    };


    // Step 3: API call করছি
    const response = await fetch("http://127.0.0.1:8000/api/profiles/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(profileData)//fetch()-এর body-তে JavaScript object সরাসরি পাঠানো যায় না। তাই JSON.stringify() দিয়ে JSON string বানিয়ে পাঠাই।
        /*
        যেমন:

         JavaScript Object:
                {
                    name: "Tasin",
                    id: 26,
                    salary: 17500
                }


        JSON String:
            {"name":"Tasin","id":26,"salary":17500}


Backend এই JSON receive করে নিজের মতো process করবে।
        */

    });

    // Step 4: Backend response নিচ্ছি
    const data = await response.json();

    // Step 5: Result দেখাচ্ছি
    console.log(data);
}


















