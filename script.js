function startTest() {

    
    let score = 0;

    
    let sleepHours = Number(prompt("How many hours do you sleep per day?"));

    if (sleepHours >= 4) {
        score = score + 1;
    }

   
    let music = prompt("Do you enjoy music? (yes / no)");
/* accepting the music response all in the lower case */
    if (music.toLowerCase() === "yes") {
        score = score + 1;
    }

   
    let mathAnswer = Number(prompt("What is 5 + 3 ?"));

    if (mathAnswer === 8) {
        score = score + 1;
    }

    
    let tired = prompt("Do you get tired? (yes / no)");

    if (tired.toLowerCase() === "yes") {
        score = score + 1;
    }

   
    if (score >= 3) {
        alert("✅ You are definitely human!");
    }
    else if (score >= 1) {
        alert("⚙️ Half human, half robot!");
    }
    else {
        alert("🤖 Robot detected!");
    }

    console.log("Final Score:", score);
}
