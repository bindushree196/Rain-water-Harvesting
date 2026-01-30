let  count = 0;

function increase() {
    count ++;
    document.getElementById('count').innerText = count;

}

function decrease() {
    count --;
    document.querySelector('#count').innerText = count;
}

function changebg() {
    let r =Math.trunc(Math.random() * 256);
    let g =Math.trunc(Math.random() * 256);
    let b =Math.trunc(Math.random() * 256);

    const bodybg = document.querySelector('body');
    bodybg.style.cssText = `background-color:rgb(${r} ${g} ${b})`;

    const h2_bg = document.querySelector('#RGB');
    h2_bg.innerHTML = `RGB(${r} ${g} ${b})`
}

let isDark = false;

function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById("themeBtn");

    if (!isDark) {
        body.classList.remove("light");
        body.classList.add("dark");
        btn.innerText = "Light Mode";
        isDark = true;
    } else {
        body.classList.remove("dark");
        body.classList.add("light");
        btn.innerText = "Dark Mode";
        isDark = false;
    }
}




let isSubscribed = false;

function toggleSubscribe() {
    const btn = document.getElementById("subBtn");

    if (!isSubscribed) {
        alert("Subscribed");
        btn.innerText = "Unsubscribe";
        isSubscribed = true;
    } else {
        alert("Unsubscribed");
        btn.innerText = "Subscribe";
        isSubscribed = false;
    }
}