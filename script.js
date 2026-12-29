// ============================
// プロフィール情報
// ここを編集してください
// ============================

const profile = {

    name: "ここに名前を入力",

    university: "ここに大学名を入力",

    department: "ここに学部・学科名を入力",

    grade: "ここに学年を入力",

    hobby: "ここに趣味を入力",

    // 写真を追加するときに設定
    photo: ""

};


// ============================
// プロフィールを表示
// ============================

document.getElementById("name").textContent =
    profile.name;

document.getElementById("university").textContent =
    profile.university;

document.getElementById("department").textContent =
    profile.department;

document.getElementById("grade").textContent =
    profile.grade;

document.getElementById("hobby").textContent =
    profile.hobby;


// ============================
// 写真の表示
// ============================

const photo = document.getElementById("profile-photo");

const placeholder =
    document.getElementById("photo-placeholder");

if (profile.photo.trim() !== "") {

    photo.src = profile.photo;

    photo.hidden = false;

    placeholder.style.display = "none";

}


// ============================
// ボタンの動作
// ============================

const button =
    document.getElementById("message-button");

button.addEventListener("click", function() {

    document.getElementById("message").textContent =
        "プロフィールを見てくれてありがとう ♡";

});
