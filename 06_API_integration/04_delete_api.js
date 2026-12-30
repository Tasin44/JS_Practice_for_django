/*
Part 6: DELETE API — Data Delete করা
ধরো, profile ID 26 delete করতে চাও।

API:
DELETE /api/profiles/26/


Step 1: HTML
<button id="deleteProfileBtn">Delete Profile</button>

*/

//Step 2: JavaScript


const deleteProfileBtn = document.getElementById("deleteProfileBtn");

deleteProfileBtn.addEventListener("click", deleteProfile);

async function deleteProfile() {

    // DELETE API call
    const response = await fetch("http://127.0.0.1:8000/api/profiles/26/", {

        method: "DELETE"

    });

    // Delete successful কিনা check করছি
    if (response.ok) {

        console.log("Profile deleted successfully!");

    } else {

        console.log("Something went wrong!");

    }
}
/*
এখানে একটা গুরুত্বপূর্ণ বিষয়:

DELETE API অনেক সময় 204 No Content response দেয়।

অর্থাৎ সফলভাবে delete হলেও কোনো JSON data ফেরত নাও দিতে পারে।

তাই এখানে আমরা:

if (response.ok)

ব্যবহার করেছি।

response.ok কী?
- Status 200–299 হলে true
- অন্য HTTP status হলে false
তাই DELETE-এর ক্ষেত্রে response.json() ব্যবহার করা বাধ্যতামূলক নয়।

*/














