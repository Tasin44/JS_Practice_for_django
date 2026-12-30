

/*
Part 5: PATCH API — Existing Data Update করা
ধরো, তোমার profile-এর salary পরিবর্তন করতে চাও।

আগে salary ছিল 17500, এখন 20000 করতে চাও।

API:
PATCH /api/profiles/26/


Request Body:
{
    "salary": 20000
}


এখানে PATCH-এর বিশেষত্ব হলো, শুধু যে field পরিবর্তন করতে চাও সেটাই পাঠাবে।

*/

// Step 1: HTML
/*
        <input type="number" id="newSalary" placeholder="New salary">
        <button id="updateProfileBtn">Update Salary</button>
*/


//JS
const updateProfileBtn = document.getElementById("updateProfileBtn");

updateProfileBtn.addEventListener("click", updateProfile);

async function updateProfile() {

    // Input থেকে নতুন salary নিচ্ছি
    const salary = document.getElementById("newSalary").value;
    // Update করার data তৈরি করছি
    const updateData = {
        salary: Number(salary)
    };

    // PATCH API call
    const response = await fetch("http://127.0.0.1:8000/api/profiles/26/", {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updateData)
    });

    // Backend response
    const data = await response.json();

    console.log(data);
}

// PATCH vs PUT
// PATCH	                                 PUT
// নির্দিষ্ট field update	                 সাধারণত সম্পূর্ণ resource replace
// শুধু salary পাঠাতে পারো	              সম্পূর্ণ profile পাঠাতে হতে পারে
// Partial update	                     Full replacement

// মনে রাখবে, PUT-এর exact behaviour Backend-এর implementation-এর ওপরও নির্ভর করে।







