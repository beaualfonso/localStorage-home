let visitCount = parseInt(localStorage.getItem("totalCount")) | 0;
let visitCountText = document.getElementById("visit-count");

function getVisitCount()
{
    visitCount += 1;
    localStorage.setItem("totalCount", visitCount);
    visitCountText.textContent = visitCount;
}

getVisitCount();

let timeGroup = document.getElementById("time");
let dayGroup = document.getElementById("day-week");
let dateGroup =document.getElementById("date");

let daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function time()
{
    var date = new Date();
    var hour = String(date.getHours()).padStart(2, '0');
    var minute = String(date.getMinutes()).padStart(2, '0');
    var seconds = String(date.getSeconds()).padStart(2, '0');

    var dayCount = date.getDay();

    var month = String(date.getMonth()).padStart(2, '0');
    var day = String(date.getDate()).padStart(2, '0');
    var year = String(date.getFullYear());

    dayGroup.textContent = daysOfWeek[dayCount];
    timeGroup.textContent = `${hour}:${minute}:${seconds}`;
    dateGroup.textContent = `${month}/${day}/${year}`;
    setTimeout(time, 1000);
}

time();