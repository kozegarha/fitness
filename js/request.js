const form = document.getElementById("requestForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const age = document.getElementById("age").value.trim();
    const height = document.getElementById("height").value.trim();
    const weight = document.getElementById("weight").value.trim();
    const gender = document.getElementById("gender").value;
    const goal = document.getElementById("goal").value;
    const experience = document.getElementById("experience").value;
    const disease = document.getElementById("disease").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || phone === "") {

        alert("لطفاً نام و شماره موبایل را وارد کنید.");

        return;
    }

    if (!/^09\d{9}$/.test(phone)) {

        alert("شماره موبایل معتبر نیست.");

        return;
    }

    const text = `
📋 درخواست برنامه جدید

👤 نام: ${name}

📱 موبایل: ${phone}

🎂 سن: ${age}

📏 قد: ${height}

⚖️ وزن: ${weight}

🚻 جنسیت: ${gender}

🎯 هدف: ${goal}

🏋️ سابقه تمرین: ${experience}

❤️ بیماری:
${disease}

📝 توضیحات:
${message}
`;

    const whatsappNumber = "989907077264"; // شماره مرتضی

    window.open(
       ` https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
        "_blank"
    );

});