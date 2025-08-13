const btn = document.querySelector(".entask");
const main = document.getElementById("101");
const task = document.getElementById("404");

btn.addEventListener("click", (eo) => {
  eo.preventDefault();

  const x = task.value.trim(); // ناخد القيمة من الانبوت ونشيل المسافات الزايدة
  if (x === "") return; // لو فاضي ما يضيفش حاجة

  const i = `
    <div class="task glass-card">
      <p>${x}</p>
      <button class="delete-btn">🗑️</button>
    </div>
  `;

  main.innerHTML += i;
  task.value = "";
  attachDeleteEvents(); // نعيد تفعيل زر الحذف بعد كل إضافة
});

// 🔁 وظيفة لإضافة الـ event للزرار بعد ما العناصر تضاف
function attachDeleteEvents() {
  const deleteButtons = document.querySelectorAll(".delete-btn");

  deleteButtons.forEach((btn) => {
    btn.onclick = () => {
      btn.parentElement.remove(); // نحذف العنصر اللي فيه الزر
    };
  });
}

// 🧠 لو عندك Tasks موجودة من الأول، لازم نربط الزرار ليها برضو
attachDeleteEvents();
