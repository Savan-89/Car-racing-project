const audio = document.createElement("audio");

audio.src = "sound.mp3";
audio.loop = true;

document.body.appendChild(audio);

document.addEventListener("click", function () {

    audio.play()
        .then(() => {
            console.log("Sound playing");
        })
        .catch((error) => {
            console.log("Audio error:", error);
        });

}, { once: true });