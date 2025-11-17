(() => {
  const { scientists, discoveryMissions, projectBlueprints, chatPrompts } = window.ATLAS_DATA;

  const dom = {};
  const state = {
    isOpen: false,
    greeted: false,
  };

  const normalise = (value) =>
    value
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    dom.toggle = document.getElementById("chatbot-toggle");
    dom.panel = document.getElementById("chatbot-panel");
    dom.close = document.getElementById("chatbot-close");
    dom.messages = document.getElementById("chatbot-messages");
    dom.form = document.getElementById("chatbot-form");
    dom.input = document.getElementById("chatbot-input");
    dom.quickReplies = document.getElementById("chatbot-quick-replies");

    if (!dom.toggle || !dom.panel || !dom.messages || !dom.form) {
      return;
    }

    bindChatEvents();
    populateQuickReplies();
    preloadGreeting();
  }

  function bindChatEvents() {
    dom.toggle.addEventListener("click", toggleChat);
    dom.close.addEventListener("click", closeChat);

    const openButton = document.getElementById("open-chatbot");
    if (openButton) {
      openButton.addEventListener("click", () => {
        openChat();
        focusInput();
      });
    }

    dom.form.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = dom.input.value.trim();
      if (!message) return;
      dom.input.value = "";
      addMessage("user", sanitize(message));
      respondToMessage(message);
    });

    window.addEventListener("atlas:chat:suggest", (event) => {
      const { missionId } = event.detail || {};
      const mission = discoveryMissions.find((item) => item.id === missionId);
      if (mission) {
        openChat();
        const scientist = getScientistById(mission.focusScientistId);
        addMessage(
          "assistant",
          formatMissionResponse(
            mission,
            scientist,
            "Here's a quick coaching card for that mission:"
          )
        );
        focusInput();
      }
    });
  }

  function populateQuickReplies() {
    if (!dom.quickReplies) return;
    dom.quickReplies.innerHTML = "";
    chatPrompts.slice(0, 4).forEach((prompt) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = prompt;
      button.addEventListener("click", () => {
        openChat();
        dom.input.value = prompt;
        dom.input.focus();
      });
      dom.quickReplies.appendChild(button);
    });
  }

  function preloadGreeting() {
    if (state.greeted) return;
    addMessage(
      "assistant",
      "👋 I'm the Atlas Guide. Ask for missions, project ideas, scientist spotlights, or launch hooks anytime."
    );
    state.greeted = true;
  }

  function openChat() {
    if (state.isOpen) return;
    state.isOpen = true;
    dom.panel.hidden = false;
    dom.toggle.setAttribute("aria-expanded", "true");
    focusInput();
  }

  function closeChat() {
    if (!state.isOpen) return;
    state.isOpen = false;
    dom.panel.hidden = true;
    dom.toggle.setAttribute("aria-expanded", "false");
    dom.toggle.focus();
  }

  function toggleChat() {
    if (state.isOpen) {
      closeChat();
    } else {
      openChat();
    }
  }

  function focusInput() {
    requestAnimationFrame(() => dom.input?.focus());
  }

  function addMessage(role, content) {
    if (!dom.messages) return;
    const wrapper = document.createElement("div");
    wrapper.className = `chatbot-message${role === "user" ? " user" : ""}`;
    const bubble = document.createElement("p");
    bubble.innerHTML = content;
    wrapper.appendChild(bubble);
    dom.messages.appendChild(wrapper);
    dom.messages.scrollTop = dom.messages.scrollHeight;
  }

  function respondToMessage(message) {
    const reply = composeResponse(message);
    addMessage("assistant", reply);
  }

  function composeResponse(message) {
    const cleanMessage = message.trim();
    const normalized = normalise(cleanMessage);

    const scientist = findScientist(normalized);
    if (scientist) {
      return formatScientistResponse(scientist);
    }

    if (normalized.includes("project") || normalized.includes("prototype") || normalized.includes("design")) {
      const blueprint = pickBlueprint(normalized);
      return formatBlueprintResponse(blueprint);
    }

    if (
      normalized.includes("mission") ||
      normalized.includes("activity") ||
      normalized.includes("lesson") ||
      normalized.includes("investigation")
    ) {
      const mission = pickMission(normalized);
      const missionScientist = getScientistById(mission.focusScientistId);
      return formatMissionResponse(mission, missionScientist);
    }

    if (
      normalized.includes("hook") ||
      normalized.includes("starter") ||
      normalized.includes("warm") ||
      normalized.includes("bellringer") ||
      normalized.includes("bell ringer")
    ) {
      const mission = pickMission(normalized);
      return `Try launching with this hook from <strong>${mission.title}</strong>: <em>${mission.launchActivity}</em>`;
    }

    if (normalized.includes("timeline")) {
      return "Use the timeline filter to anchor your lesson in a specific era. Invite students to map which mission aligns with the events they discover, then jump into the Discovery Missions section for hands-on work.";
    }

    if (
      normalized.includes("help") ||
      normalized.includes("how do i") ||
      normalized.includes("getting started")
    ) {
      return [
        "Here are quick ways to get started:",
        "1️⃣ Browse Discovery Missions by era to find ready-made inquiries.",
        "2️⃣ Pair a mission with a Project Lab blueprint for a multi-week build.",
        "3️⃣ Use the Teacher Toolkit rubrics to assess collaboration and research depth.",
      ].join("<br />");
    }

    const fallbackMission = pickMission(normalized);
    const fallbackScientist = getScientistById(fallbackMission.focusScientistId);
    return formatMissionResponse(
      fallbackMission,
      fallbackScientist,
      "Here's an idea to spark your classroom:"
    );
  }

  function formatScientistResponse(scientist) {
    return `
      <strong>${scientist.name}</strong> (${scientist.birth} – ${scientist.death ?? "present"})<br />
      ${scientist.summary}<br />
      Signature contributions:
      <ul>${scientist.contributions.map((item) => `<li>${item}</li>`).join("")}</ul>
      Try pairing their work with the mission <em>${findMissionByScientist(scientist.id)?.title ?? "closest match"}</em>.
    `;
  }

  function formatMissionResponse(mission, scientist, intro = "Here's a mission to explore:") {
    return `
      ${intro}<br />
      <strong>${mission.title}</strong> (${mission.gradeBand}, ${mission.duration})<br />
      Driving question: <em>${mission.drivingQuestion}</em><br />
      Maker task: ${mission.makerTask}<br />
      Showcase idea: ${mission.showcase}<br />
      ${scientist ? `Connect with: <strong>${scientist.name}</strong> (${scientist.disciplines.join(", ")})` : ""}
    `;
  }

  function formatBlueprintResponse(blueprint) {
    const inspirations = blueprint.inspirationScientistIds
      .map((id) => getScientistById(id)?.name)
      .filter(Boolean)
      .join(", ");
    return `
      <strong>${blueprint.title}</strong> (${blueprint.duration})<br />
      Theme: ${blueprint.theme}<br />
      Overview: ${blueprint.overview}<br />
      Inspired by: ${inspirations}<br />
      First steps:
      <ul>${blueprint.steps.slice(0, 3).map((step) => `<li>${step}</li>`).join("")}</ul>
      Success focus: ${blueprint.successCriteria[0]}
    `;
  }

  function pickMission(normalizedMessage) {
    const match = findMissionByKeyword(normalizedMessage);
    return match ?? discoveryMissions[Math.floor(Math.random() * discoveryMissions.length)];
  }

  function pickBlueprint(normalizedMessage) {
    const match = findBlueprintByKeyword(normalizedMessage);
    return match ?? projectBlueprints[Math.floor(Math.random() * projectBlueprints.length)];
  }

  function findMission(normalizedName) {
    return discoveryMissions.find((mission) => normalise(mission.title).includes(normalizedName));
  }

  function findMissionByScientist(scientistId) {
    return discoveryMissions.find((mission) => mission.focusScientistId === scientistId);
  }

  function findMissionByKeyword(normalizedMessage) {
    const tokens = new Set(normalizedMessage.split(/\s+/));
    return (
      discoveryMissions.find((mission) => {
        const scientist = getScientistById(mission.focusScientistId);
        const fields = [
          mission.title,
          mission.drivingQuestion,
          mission.makerTask,
          scientist?.name ?? "",
          ...(scientist?.disciplines ?? []),
        ];
        return fields.some((field) => {
          const words = normalise(field).split(/\s+/);
          return words.some((word) => tokens.has(word));
        });
      }) ?? null
    );
  }

  function findBlueprintByKeyword(normalizedMessage) {
    const tokens = new Set(normalizedMessage.split(/\s+/));
    return (
      projectBlueprints.find((blueprint) => {
        const scientistsForBlueprint = blueprint.inspirationScientistIds
          .map((id) => getScientistById(id)?.disciplines ?? [])
          .flat();
        const fields = [
          blueprint.title,
          blueprint.theme,
          blueprint.overview,
          ...scientistsForBlueprint,
        ];
        return fields.some((field) => {
          const words = normalise(field).split(/\s+/);
          return words.some((word) => tokens.has(word));
        });
      }) ?? null
    );
  }

  function findScientist(normalizedMessage) {
    return (
      scientists.find((scientist) => {
        const names = [
          normalise(scientist.name),
          ...scientist.name
            .split(/\s+/)
            .map((part) => normalise(part)),
        ];
        return names.some((name) => normalizedMessage.includes(name));
      }) ?? null
    );
  }

  function getScientistById(id) {
    return scientists.find((scientist) => scientist.id === id) ?? null;
  }

  function sanitize(value) {
    const div = document.createElement("div");
    div.textContent = value;
    return div.innerHTML;
  }
})();




