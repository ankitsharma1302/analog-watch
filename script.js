let hour=document.querySelector(".hour")
let minute=document.querySelector(".minute")
let second=document.querySelector(".second")

let h=document.getElementById("hours")
let m=document.getElementById("minutes")
let s=document.getElementById("seconds")

function updateClock(){
    let now=new Date()

    let hr=now.getHours()
    let min=now.getMinutes()
    let sec=now.getSeconds()

    let hourDeg=(hr%12)*30 + min*0.5
    let minDeg=min*6
    let secDeg=sec*6

    hour.style.transform=`translateX(-50%) rotate(${hourDeg}deg)`
    minute.style.transform=`translateX(-50%) rotate(${minDeg}deg)`
    second.style.transform=`translateX(-50%) rotate(${secDeg}deg)`

    h.innerHTML = `<span style="color:#00eaff">${String(hr).padStart(2,'0')}</span>`
    m.innerHTML = `<span style="color:#ff4d88">${String(min).padStart(2,'0')}</span>`
    s.innerHTML = `<span style="color:#00ffcc">${String(sec).padStart(2,'0')}</span>`
}

setInterval(updateClock,1000)
updateClock()