function createHeart(event){
    const heart=document.createElement("span");
    heart.className="heart";
    heart.innerHTML = "❤";

    heart.style.left = `${event.clientX}px`;
    heart.style.top = `${event.clientY}px`;

    const size = Math.random() * 20 + 10;
    heart.style.fontSize = `${size}px`;

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 1000);
}

var mySong = document.getElementById("mySong");
var playPauseButton = document.getElementById("playPauseButton");
var isPlaying = false;

playPauseButton.addEventListener("click", function() {
    if (isPlaying) {
        mySong.pause();
    } else {
        mySong.play();
    }
});

