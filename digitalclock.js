const hoursEl = document.getElementById('hours')
const minutesEl = document.getElementById('minutes')
const secondsEl = document.getElementById('seconds')
const meridiem = document.getElementById('meridiem')


setInterval(() => {
    const date = new Date()
    const hour = date.getHours()
    
    const minutes = date.getMinutes()
    const seconds = date.getSeconds()
    
    
    // console.log(`${hour} : ${minutes} : ${seconds}`);
    
    hoursEl.textContent =  `${hour - 12}`.padStart(2, '0')

    minutesEl.textContent = minutes.toString().padStart(2, '0')

    secondsEl.textContent = `${seconds}`.padStart(2, '0')

    
    if (hour < 12) {
        meridiem.textContent = 'am'
    } else {
        meridiem.textContent = 'PM'
    }


}, 1000);