const btn = document.getElementById("calculateBMI");

btn.addEventListener("click", () => {

    const height = document.getElementById("height").value / 100;

    const weight = document.getElementById("weight").value;

    if (!height || !weight) return;

    const bmi = (weight / (height * height)).toFixed(1);

    document.getElementById("bmiValue").innerHTML = bmi;

    let text = "";

    if (bmi < 18.5) {

        text = "کمبود وزن";

    } else if (bmi < 25) {

        text = "وزن نرمال";

    } else if (bmi < 30) {

        text = "اضافه وزن";

    } else {

        text = "چاقی";

    }

    document.getElementById("bmiText").innerHTML = text;

});