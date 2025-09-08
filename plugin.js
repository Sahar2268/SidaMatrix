// نام: سحر مهدیان
// تاریخ ایجاد: ۱۴ دی ۱۴۰۳
// توضیحات: افزونه محاسبه مجموع و میانگین دروس در لیست ماتریسی سامانه سیدا
// ایمیل: mahdiyan.sahar@gmail.com

(function () {
  const table = document.querySelector('.table.table-bordered.table-striped');

  if (table) {
    const rows = table.querySelectorAll('tr');
    const colCount = rows[0].children.length;

    const sums = new Array(colCount).fill(0);
    const counts = new Array(colCount).fill(0);
    const avgs = new Array(colCount).fill(0);

    // محاسبه مجموع و تعداد
    rows.forEach((row, i) => {
      if (i > 0) {
        const cells = row.children;
        for (let j = 4; j < cells.length; j++) {
          const val = parseFloat(cells[j].textContent.trim());
          if (!isNaN(val) && val !== 0) {
            sums[j] += val;
            counts[j]++;
          }
        }
      }
    });

    // محاسبه میانگین
    for (let j = 4; j < colCount; j++) {
      avgs[j] = counts[j] > 0 ? (sums[j] / counts[j]).toFixed(2) : "N/A";
    }

    // ردیف مجموع
    const sumRow = document.createElement('tr');
    sumRow.style.backgroundColor = "#f0f0f0";
    sumRow.innerHTML =
      `<td colspan="4">مجموع:</td>` +
      sums.slice(4).map(v => `<td>${v}</td>`).join("");

    // ردیف میانگین
    const avgRow = document.createElement('tr');
    avgRow.style.backgroundColor = "#d9f7be";
    avgRow.innerHTML =
      `<td colspan="4">میانگین:</td>` +
      avgs.slice(4).map(v => `<td>${v}</td>`).join("");

    // افزودن به جدول
    const tbody = table.querySelector('tbody');
    tbody.appendChild(sumRow);
    tbody.appendChild(avgRow);

    // لاگ برای مدیر
    console.log("📊 مجموع ستون‌ها:", sums.slice(4));
    console.log("📊 میانگین ستون‌ها:", avgs.slice(4));
  }
})();