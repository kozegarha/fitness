const calculateCalories = document.getElementById("calculateCalories");

calculateCalories.addEventListener("click", () => {

    const age = +document.getElementById("age").value;
    const height = +document.getElementById("heightCal").value;
    const weight = +document.getElementById("weightCal").value;

    const gender = document.getElementById("gender").value;

    const activity = +document.getElementById("activity").value;

    if (!age || !height || !weight) {
        alert("لطفاً همه اطلاعات را وارد کنید.");
        return;
    }

    let bmr;

    if (gender === "male") {

        bmr = 10 * weight + 6.25 * height - 5 * age + 5;

    } else {

        bmr = 10 * weight + 6.25 * height - 5 * age - 161;

    }

    const calories = Math.round(bmr * activity);

    document.getElementById("calorieResult").innerHTML = calories + " kcal";

    document.getElementById("calorieText").innerHTML =
        "کالری تقریبی مورد نیاز روزانه شما";
});