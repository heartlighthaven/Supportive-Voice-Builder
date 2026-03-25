const steps = document.querySelectorAll(".step");
const dots = document.querySelectorAll(".dot");
const nextBtn = document.getElementById("nextBtn");
const backBtn = document.getElementById("backBtn");
const stepLabel = document.getElementById("stepLabel");

const needButtons = document.querySelectorAll(".need-card");
const supportChips = document.querySelectorAll(".support-chip");
const selectedNeedsText = document.getElementById("selectedNeedsText");

const feelingNowInput = document.getElementById("feelingNow");
const hardNowInput = document.getElementById("hardNow");
const otherNeedInput = document.getElementById("otherNeed");
const voiceTextInput = document.getElementById("voiceText");
const shortPhraseInput = document.getElementById("shortPhrase");
const bodyNoticeInput = document.getElementById("bodyNotice");
const whatStayedInput = document.getElementById("whatStayed");

const resultSection = document.getElementById("result");
const copyBtn = document.getElementById("copyBtn");
const resetBtn = document.getElementById("resetBtn");
const copyMessage = document.getElementById("copyMessage");

const resultFeelingNow = document.getElementById("resultFeelingNow");
const resultHardNow = document.getElementById("resultHardNow");
const resultNeeds = document.getElementById("resultNeeds");
const resultVoice = document.getElementById("resultVoice");
const resultShortPhrase = document.getElementById("resultShortPhrase");
const resultBodyNotice = document.getElementById("resultBodyNotice");
const resultWhatStayed = document.getElementById("resultWhatStayed");
const resultReflection = document.getElementById("resultReflection");

let currentStep = 0;
let selectedNeeds = [];

function updateSteps() {
  steps.forEach((step, index) => {
    step.classList.toggle("active", index === currentStep);
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentStep);
  });

  stepLabel.textContent = `Step ${currentStep + 1} of ${steps.length}`;
  backBtn.style.display = currentStep === 0 ? "none" : "inline-flex";
  nextBtn.textContent = currentStep === steps.length - 1 ? "Finish" : "Next";
}

updateSteps();

needButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;

    if (selectedNeeds.includes(value)) {
      selectedNeeds = selectedNeeds.filter((need) => need !== value);
      button.classList.remove("selected");
    } else {
      selectedNeeds.push(value);
      button.classList.add("selected");
    }

    selectedNeedsText.textContent = selectedNeeds.length
      ? selectedNeeds.join(", ")
      : "No need selected yet.";
  });
});

supportChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const text = chip.dataset.text;
    const current = voiceTextInput.value.trim();

    if (!current) {
      voiceTextInput.value = text;
    } else if (!current.includes(text)) {
      voiceTextInput.value = `${current} ${text}`;
    }

    chip.classList.add("used");
  });
});

nextBtn.addEventListener("click", () => {
  if (currentStep < steps.length - 1) {
    currentStep += 1;
    updateSteps();
  } else {
    generateResult();
  }
});

backBtn.addEventListener("click", () => {
  if (currentStep > 0) {
    currentStep -= 1;
    updateSteps();
  }
});

function generateResult() {
  const feelingNow = feelingNowInput.value.trim();
  const hardNow = hardNowInput.value.trim();
  const otherNeed = otherNeedInput.value.trim();
  const voiceText = voiceTextInput.value.trim();
  const shortPhrase = shortPhraseInput.value.trim();
  const bodyNotice = bodyNoticeInput.value.trim();
  const whatStayed = whatStayedInput.value.trim();

  const allNeeds = [
    ...selectedNeeds,
    ...(otherNeed ? [otherNeed] : [])
  ];

  resultFeelingNow.textContent = feelingNow || "You did not add this yet.";
  resultHardNow.textContent = hardNow || "You did not add this yet.";
  resultNeeds.textContent = allNeeds.length ? allNeeds.join(", ") : "No need selected yet.";
  resultVoice.textContent = voiceText || "It’s okay that this is hard. You do not have to figure it all out right now. I’m here with you in this.";
  resultShortPhrase.textContent = shortPhrase || "I can meet myself gently.";
  resultBodyNotice.textContent = bodyNotice || "You have not added this yet.";
  resultWhatStayed.textContent = whatStayed || "You have not added this yet.";
  resultReflection.textContent = buildReflection(feelingNow, allNeeds, voiceText, shortPhrase);

  resultSection.classList.remove("hidden");
  resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function buildReflection(feelingNow, needs, voiceText, shortPhrase) {
  const feelingPart = feelingNow
    ? `What you are feeling deserves care.`
    : `Even if the feelings are hard to name, they still deserve care.`;

  const needPart = needs.length
    ? `Noticing what you need is part of building safety with yourself.`
    : `Learning what support helps you is part of building safety with yourself.`;

  const voicePart = voiceText
    ? `The voice you wrote does not need to be perfect to matter. It only needs to feel more honest and supportive than the old one.`
    : `A supportive voice can begin with even one gentle sentence.`;

  const phrasePart = shortPhrase
    ? `Let your daily phrase become something you return to, not something you perform.`
    : `You are allowed to return to one small supportive truth again and again.`;

  return `${feelingPart} ${needPart} ${voicePart} ${phrasePart}`;
}

copyBtn.addEventListener("click", async () => {
  const textToCopy = `My Supportive Voice:
${resultVoice.textContent}

My Daily Return Phrase:
${resultShortPhrase.textContent}

What I Need:
${resultNeeds.textContent}

Gentle Reflection:
${resultReflection.textContent}`;

  try {
    await navigator.clipboard.writeText(textToCopy);
    copyBtn.textContent = "Copied";
    showCopyMessage("Supportive voice copied");
  } catch (error) {
    copyBtn.textContent = "Unable to Copy";
    showCopyMessage("Unable to copy");
  }

  setTimeout(() => {
    copyBtn.textContent = "Copy My Supportive Voice";
  }, 1800);
});

resetBtn.addEventListener("click", () => {
  currentStep = 0;
  selectedNeeds = [];

  needButtons.forEach((button) => button.classList.remove("selected"));
  supportChips.forEach((chip) => chip.classList.remove("used"));

  selectedNeedsText.textContent = "No need selected yet.";

  feelingNowInput.value = "";
  hardNowInput.value = "";
  otherNeedInput.value = "";
  voiceTextInput.value = "";
  shortPhraseInput.value = "";
  bodyNoticeInput.value = "";
  whatStayedInput.value = "";

  resultSection.classList.add("hidden");
  updateSteps();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function showCopyMessage(message) {
  copyMessage.textContent = message;
  copyMessage.classList.add("show");

  setTimeout(() => {
    copyMessage.classList.remove("show");
  }, 1800);
}