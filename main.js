document.addEventListener("DOMContentLoaded",function(){
    const monthYear = document.getElementById('month-year');
    const daysContainer = document.getElementById('days');
    const prevButton = document.getElementById('prev');
    const nextButton = document.getElementById('next');
    const months = [
        '1月','2月','3月','4月','5月','6月','7月','8月','9月',
        '10月','11月','12月'
    ]

    const formContainer = document.getElementById("account-form-container");
    const selectedDateEl = document.getElementById("selected-date");
    const form = document.getElementById("account-form");

    let currentDate = new Date();
    let today = new Date();

    function renderCalendar(date){
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year,month,1).getDay();
        const lastDay = new Date(year,month+1,0).getDate();
         
        monthYear.textContent = `${year}年 ${months[month]}`;

        daysContainer.innerHTML = '';
        
        const prevMonthLastDay = new Date(year,month,0).getDate();
        for(let i = firstDay; i>0; i--){
            const dayDiv = document.createElement('div');
            dayDiv.textContent = prevMonthLastDay-i+1;
            dayDiv.classList.add('fade');
            daysContainer.appendChild(dayDiv);
        }
        //currentmonth'sdates
        for(let i = 1; i<=lastDay; i++){
            const dayDiv = document.createElement('div');
            dayDiv.textContent=i;
            if(i===today.getDate()&&month===today.getMonth()&&year===today.getFullYear()){
                dayDiv.classList.add('today');
            }
            daysContainer.appendChild(dayDiv);
        }
        //next month's dates
        const nextMonthStartDay = 7-new Date(year,month+1,0).getDay()-1;
        for(let i =1; i<=nextMonthStartDay; i++){
            const dayDiv = document.createElement('div');
            dayDiv.textContent=i;
            dayDiv.classList.add('fade');
            daysContainer.appendChild(dayDiv);
        }
    }

    prevButton.addEventListener('click',function(){
        currentDate.setMonth(currentDate.getMonth()-1);
        renderCalendar(currentDate);
    });

    nextButton.addEventListener('click',function(){
        currentDate.setMonth(currentDate.getMonth()+1);
        renderCalendar(currentDate);
    })
   
 daysContainer.addEventListener("click", function(e){
  if(e.target.tagName === "DIV" && !e.target.classList.contains("fade")) {
    const clickedDay = e.target.textContent;
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth() + 1;

    // 선택한 날짜 표시
    selectedDateEl.textContent = `${year}-${month}-${clickedDay}`;

    // 입력폼 보이기
    formContainer.classList.remove("hidden");
  }
});

form.addEventListener("submit", function(e){
  e.preventDefault();
  const item = document.getElementById("item").value;
  const amount = document.getElementById("amount").value;
  const memo = document.getElementById("memo").value;

  alert(`저장됨!\n날짜: ${selectedDateEl.textContent}\n항목: ${item}\n금액: ${amount}\n메모: ${memo}`);

  form.reset();
  formContainer.classList.add("hidden"); // 저장 후 다시 숨김
});
    renderCalendar(currentDate);
});

