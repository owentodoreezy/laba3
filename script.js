const url = "https://knureigs.github.io/itech/lb/ITech1_JS/ITech1_LabJS_meteo_kh.htm";

// після натискання кнопки таблиця завантажується і вставляється у блок data
function getData() {
  document.getElementById("result").innerHTML = "<span class='spinner'></span> завантаження";
  fetch(url)
    .then(function(response) {
      return response.text();
    })
    .then(function(html) {
      document.getElementById("data").innerHTML = html;
      showHottestDay();
    })
    .catch(function() {
      document.getElementById("result").innerHTML =
        "Не вдалося завантажити дані";
    });
}

function showHottestDay() {
  const rows = document.getElementsByTagName("table")[0].rows;
  let maxTemp = -Infinity;
  let hottestRow;

  // рядок 0 - заголовок таблиці, тому перегляд починається з 1
  for (let i = 1; i < rows.length; i++) {
    const temp = parseFloat(rows[i].cells[3].innerHTML);
    if (temp > maxTemp) {
      maxTemp = temp;
      hottestRow = rows[i];
    }
  }

  const date = hottestRow.cells[2].innerHTML;
  hottestRow.id = "hottest";

  document.getElementById("result").innerHTML =
    "<b>найбільш спекотний день:</b> " + date +
    ", температура " + maxTemp + " °C " +
    "<a href='#hottest'>показати в таблиці</a>";
    
}
