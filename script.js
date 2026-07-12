// =======================================
// BED Teen - script.js
// Part 1/4
// =======================================

// ---------- PARTICLES ----------
const particles = document.getElementById("particles");

if (particles) {
  for (let i = 0; i < 60; i++) {
    const p = document.createElement("div");
    p.classList.add("particle");
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = (10 + Math.random() * 10) + "s";
    p.style.animationDelay = Math.random() * 5 + "s";
    particles.appendChild(p);
  }
}

// ---------- MISSIONS ----------
const missions = [
  "Talk to one new person today.",
  "Answer one question in class.",
  "Maintain eye contact for 5 seconds.",
  "Give someone a genuine compliment.",
  "Speak first in a conversation.",
  "Ask a doubt without fear.",
  "Introduce yourself confidently.",
  "Spend 30 minutes without social media."
];

const missionBtn = document.getElementById("newMission");

if (missionBtn) {
  missionBtn.addEventListener("click", () => {
    const random = missions[Math.floor(Math.random() * missions.length)];
    document.getElementById("missionText").innerText = random;
  });
}

// ---------- CHAT ----------
const nextAgeBtn = document.getElementById("nextAge");

if (nextAgeBtn) {
  nextAgeBtn.addEventListener("click", () => {

    const age = document.getElementById("ageInput").value;

    if (!age) {
      alert("Please enter your age.");
      return;
    }

    const chatArea = document.getElementById("chatArea");

    chatArea.innerHTML = `
      <div class="bot-message">
        Nice! You are ${age} years old 👋
        <br><br>
        What is your biggest challenge?
        <br><br>

        <button class="problem">Insecurity</button>
        <button class="problem">Public Speaking</button>
        <button class="problem">Social Acceptance</button>
        <button class="problem">Study Problems</button>
      </div>
    `;

    attachProblemEvents();

  });
}

// ---------- PROBLEM EVENTS ----------
function attachProblemEvents() {

  document.querySelectorAll(".problem").forEach(btn => {

    btn.onclick = () => {

      const chatArea = document.getElementById("chatArea");

      let response = "";

      switch (btn.innerText) {

        case "Insecurity":

          response = `
          <div class="bot-message">
          ❤️ <b>Insecurity Coach</b>

          <br><br>

          What bothers you most?

          <br><br>

          <button class="deep">Height</button>
          <button class="deep">Looks</button>
          <button class="deep">Weight</button>
          <button class="deep">Confidence</button>

          </div>
          `;

          chatArea.innerHTML += response;

          attachDeepEvents();

          break;

        case "Public Speaking":

          chatArea.innerHTML += `
          <div class="bot-message">
          🎤 Public Speaking
          <br><br>
          • Practice in front of a mirror.
          <br>
          • Answer one question in class.
          <br>
          • Record your voice daily.
          </div>
          `;

          break;

        case "Social Acceptance":

          chatArea.innerHTML += `
          <div class="bot-message">
          👥 You don't need everyone's approval.
          <br><br>
          Build genuine friendships and stay true to yourself.
          </div>
          `;

          break;

        default:

          chatArea.innerHTML += `
          <div class="bot-message">
          📚 Study Coach
          <br><br>
          • Study for 25 minutes.
          <br>
          • Remove distractions.
          <br>
          • Review every night.
          </div>
          `;
      }

    };

  });

}
// =======================================
// BED Teen - script.js
// Part 2/4
// =======================================

// ---------- DEEP EVENTS ----------
function attachDeepEvents() {

  document.querySelectorAll(".deep").forEach(btn => {

    btn.onclick = () => {

      const chatArea = document.getElementById("chatArea");

      let advice = "";

      switch (btn.innerText) {

        case "Height":
          advice = "Your height does not define your value. Focus on posture, fitness and confidence.";
          break;

        case "Looks":
          advice = "Looks fade, but confidence, kindness and personality make a lasting impression.";
          break;

        case "Weight":
          advice = "Build healthy habits with good food, exercise and consistency instead of chasing perfection.";
          break;

        default:
          advice = "Confidence grows every time you do something that scares you.";
      }

      chatArea.innerHTML += `
      <div class="bot-message">
      ${advice}

      <br><br>

      😈 Today's Mission:
      <br>
      Do one thing outside your comfort zone.
      </div>
      `;

    };

  });

}

// ---------- MOOD BUTTONS ----------
document.querySelectorAll(".mood").forEach(button => {

  button.onclick = () => {

    const chatArea = document.getElementById("chatArea");

    let message = "";

    if (button.innerText.includes("Low")) {

      message = "💙 A bad day doesn't mean a bad life. Focus on one small win today.";

    }

    else if (button.innerText.includes("Stressed")) {

      message = "🫡 Slow down. Breathe. Solve one problem at a time.";

    }

    else if (button.innerText.includes("Motivated")) {

      message = "🔥 Awesome! Use this energy to finish something important today.";

    }

    else {

      message = "🙂 Keep improving slowly. Small progress every day beats perfection.";

    }

    chatArea.innerHTML += `
    <div class="bot-message">
    ${message}
    </div>
    `;

  };

});

// ---------- GROWTH PLAN ----------
const generatePlanBtn = document.getElementById("generatePlan");

if (generatePlanBtn) {

  generatePlanBtn.onclick = () => {

    const goal = document.getElementById("goalInput").value.toLowerCase();

    let plan = "";

    if (
      goal.includes("girl") ||
      goal.includes("boy") ||
      goal.includes("opposite")
    ) {

      plan = `
      📅 Today's Mission<br>
      Say hi to one person you're nervous to talk to.

      <br><br>

      🎯 Weekly Goal<br>
      Have a 2-minute conversation.

      <br><br>

      🚀 Habit<br>
      Stop overthinking every word.
      `;

    }

    else if (
      goal.includes("friend") ||
      goal.includes("social")
    ) {

      plan = `
      📅 Today's Mission<br>
      Start one conversation.

      <br><br>

      🎯 Weekly Goal<br>
      Talk to 3 new people.

      <br><br>

      🚀 Habit<br>
      Ask questions instead of waiting.
      `;

    }

    else if (goal.includes("height")) {

      plan = `
      📅 Today's Mission<br>
      Walk with good posture.

      <br><br>

      🎯 Weekly Goal<br>
      Sleep 8 hours daily.

      <br><br>

      🚀 Habit<br>
      Focus on growth, not comparison.
      `;

    }
    else if (
      goal.includes("looks") ||
      goal.includes("face")
    ) {

      plan = `
      📅 Today's Mission<br>
      List 3 things you like about yourself.

      <br><br>

      🎯 Weekly Goal<br>
      Avoid comparing yourself to others.

      <br><br>

      🚀 Habit<br>
      Build confidence through actions.
      `;

    }

    else if (goal.includes("confidence")) {

      plan = `
      📅 Today's Mission<br>
      Do one uncomfortable thing today.

      <br><br>

      🎯 Weekly Goal<br>
      Speak up at least 3 times.

      <br><br>

      🚀 Habit<br>
      Challenge fear daily.
      `;

    }

    else if (goal.includes("public")) {

      plan = `
      📅 Today's Mission<br>
      Answer one question today.

      <br><br>

      🎯 Weekly Goal<br>
      Speak for 2 minutes in front of others.

      <br><br>

      🚀 Habit<br>
      Practice speaking 5 minutes daily.
      `;

    }

    else if (
      goal.includes("study") ||
      goal.includes("exam")
    ) {

      plan = `
      📅 Today's Mission<br>
      Complete one 25-minute study session.

      <br><br>

      🎯 Weekly Goal<br>
      Study 5 days this week.

      <br><br>

      🚀 Habit<br>
      Keep your phone away while studying.
      `;

    }

    else if (goal.includes("overthink")) {

      plan = `
      📅 Today's Mission<br>
      Write your biggest worry on paper.

      <br><br>

      🎯 Weekly Goal<br>
      Challenge one negative thought every day.

      <br><br>

      🚀 Habit<br>
      Focus on facts, not assumptions.
      `;

    }

    else {

      plan = `
      📅 Today's Mission<br>
      Take one small step toward your goal.

      <br><br>

      🎯 Weekly Goal<br>
      Stay consistent for 7 days.

      <br><br>

      🚀 Habit<br>
      Improve by 1% every day.
      `;

    }

    document.getElementById("planOutput").innerHTML = plan;

  };

}

// ======================
// STREAK TRACKER
// ======================

let streak =
Number(localStorage.getItem("bedStreak")) || 0;

let history =
JSON.parse(localStorage.getItem("bedHistory")) || [];

updateTracker();

const completeDayBtn =
document.getElementById("completeDay");

if (completeDayBtn) {

  completeDayBtn.onclick = () => {

    streak++;

    history.push("✅ Day " + streak + " Complete");

    localStorage.setItem("bedStreak", streak);

    localStorage.setItem(
      "bedHistory",
      JSON.stringify(history)
    );

    updateTracker();

  };

}

function updateTracker() {

  const streakCount =
  document.getElementById("streakCount");

  const historyBox =
  document.getElementById("history");

  if (!streakCount || !historyBox) return;

  streakCount.innerText =
  "🔥 Current Streak: " + streak + " Days";

  historyBox.innerHTML =
  history.join("<br>");

}
// ======================
// DAILY CHALLENGE
// ======================

const challenges = [
  "Talk to one new person today.",
  "Ask one question in class.",
  "Study for 25 minutes without distraction.",
  "Compliment someone genuinely.",
  "Speak first in a conversation.",
  "Go 1 hour without social media.",
  "Introduce yourself confidently.",
  "Help someone today.",
  "Write 3 things you're grateful for.",
  "Spend 20 minutes exercising."
];

const challengeBtn = document.getElementById("challengeBtn");

if (challengeBtn) {

  challengeBtn.onclick = () => {

    const random =
      challenges[Math.floor(Math.random() * challenges.length)];

    document.getElementById("dailyChallenge").innerText = random;

  };

}

// ======================
// JOURNAL
// ======================

const journalText = document.getElementById("journalText");

if (journalText) {

  const savedEntry = localStorage.getItem("bedJournal");

  if (savedEntry) {
    journalText.value = savedEntry;
  }

}

const saveJournalBtn = document.getElementById("saveJournal");

if (saveJournalBtn) {

  saveJournalBtn.onclick = () => {

    const text =
      document.getElementById("journalText").value;

    localStorage.setItem("bedJournal", text);

    document.getElementById("journalStatus").innerHTML =
      "✅ Journal Saved Successfully!";

  };

}

// ======================
// CHOICE BUTTONS
// ======================

document.querySelectorAll(".choice").forEach(btn => {

  btn.onclick = () => {

    alert("🚀 BED AI Response Coming Soon!");

  };

});

console.log("✅ BED Teen Loaded Successfully");