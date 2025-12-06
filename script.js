document.addEventListener('DOMContentLoaded',() => {
    const reqbtn =  document.getElementById('enable')
    reqbtn.addEventListener('click', () => {  
        Notification.requestPermission()
    });
    const sendbtn = document.getElementById('send')
    sendbtn.addEventListener('click', () => {
        if(Notification.permission === "granted"){
            const message = new Notification("Hey there!");
        } else {
            alert("Please enable notifications first");
        }
    });
});