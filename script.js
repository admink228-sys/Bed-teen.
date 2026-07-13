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

    else if(
goal.includes("lonely") ||
goal.includes("loneliness")
){

plan=`

📅 Today's Mission
Start one conversation.

🎯 Weekly Goal
Connect with one new person.

🚀 Habit
Reach out instead of isolating yourself.

`;

}

else if(
goal.includes("anger") ||
goal.includes("angry")
){

plan=`

📅 Today's Mission
Pause 10 seconds before reacting.

🎯 Weekly Goal
Avoid one unnecessary argument.

🚀 Habit
Respond instead of reacting.

`;

}

else if(
goal.includes("bullied") ||
goal.includes("bully")
){

plan=`

📅 Today's Mission
Talk to a trusted person.

🎯 Weekly Goal
Build one supportive friendship.

🚀 Habit
Other people's words don't define you.

`;

}

else if(
goal.includes("breakup") ||
goal.includes("heartbroken")
){

plan=`

📅 Today's Mission
Do one thing for yourself today.

🎯 Weekly Goal
Spend time on hobbies and friends.

🚀 Habit
Healing takes time. Keep moving forward.

`;

}

else if(
goal.includes("anxiety") ||
goal.includes("stress")
){

plan=`

📅 Today's Mission
Write down your biggest worry.

🎯 Weekly Goal
Challenge one fear every day.

🚀 Habit
Focus on what you can control.

`;

}

else if(
goal.includes("gym") ||
goal.includes("fitness") ||
goal.includes("exercise")
){

plan=`

📅 Today's Mission
Exercise for 15 minutes.

🎯 Weekly Goal
Work out 4 times this week.

🚀 Habit
Consistency beats intensity.

`;

}

else if(
goal.includes("sleep") ||
goal.includes("insomnia")
){

plan=`

📅 Today's Mission
Sleep before 11 PM.

🎯 Weekly Goal
Get 8 hours of sleep every night.

🚀 Habit
Avoid screens before bed.

`;

}

else if(
goal.includes("phone") ||
goal.includes("mobile") ||
goal.includes("addiction")
){

plan=`

📅 Today's Mission
Stay away from your phone for 30 minutes.

🎯 Weekly Goal
Reduce screen time by 1 hour daily.

🚀 Habit
Keep your phone away while studying.

`;

}

else if(
goal.includes("lazy") ||
goal.includes("procrastination")
){

plan=`

📅 Today's Mission
Work for 10 minutes without stopping.

🎯 Weekly Goal
Finish one task before scrolling.

🚀 Habit
Start immediately instead of waiting.

`;

}

else if(
goal.includes("doubt") ||
goal.includes("self doubt")
){

plan=`

📅 Today's Mission
Write down one thing you did well.

🎯 Weekly Goal
Track small wins daily.

🚀 Habit
Judge yourself by effort, not perfection.

`;

}

else if(
goal.includes("fear") ||
goal.includes("scared")
){

plan=`

📅 Today's Mission
Do one thing that feels slightly uncomfortable.

🎯 Weekly Goal
Face one fear each day.

🚀 Habit
Courage grows through action.

`;

}

else if(
goal.includes("motivation")
){

plan=`

📅 Today's Mission
Work for 10 minutes even if you don't feel like it.

🎯 Weekly Goal
Show up every day.

🚀 Habit
Discipline lasts longer than motivation.

`;

}

else if(
goal.includes("discipline")
){

plan=`

📅 Today's Mission
Complete one planned task.

🎯 Weekly Goal
Follow a simple routine.

🚀 Habit
Keep promises to yourself.

`;

}

else if(
goal.includes("career") ||
goal.includes("future")
){

plan=`

📅 Today's Mission
Learn one new skill today.

🎯 Weekly Goal
Research one career path.

🚀 Habit
Focus on growth, not predictions.

`;

}

else if(
goal.includes("failure") ||
goal.includes("fail")
){

plan=`

📅 Today's Mission
Write down one lesson from a mistake.

🎯 Weekly Goal
Try again instead of quitting.

🚀 Habit
Treat failure as feedback.

`;

}

else if(
goal.includes("comparison") ||
goal.includes("compare")
){

plan=`

📅 Today's Mission
Avoid comparing yourself for one day.

🎯 Weekly Goal
Track your own progress.

🚀 Habit
Compete with yesterday's version of yourself.

`;

}

else if(
goal.includes("family")
){

plan=`

📅 Today's Mission
Have one calm conversation.

🎯 Weekly Goal
Focus on understanding before reacting.

🚀 Habit
Build communication step by step.

`;

}

else if(
goal.includes("rejection") ||
goal.includes("rejected")
){

plan=`

📅 Today's Mission
Try again at something you avoided.

🎯 Weekly Goal
Take one social risk.

🚀 Habit
Rejection is information, not identity.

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
