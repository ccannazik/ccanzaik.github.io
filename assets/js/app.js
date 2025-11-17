(() => {
  const { eras, scientists, timelineEvents, discoveryMissions, projectBlueprints } =
    window.ATLAS_DATA;

  const state = {
    eraFilter: "all",
    disciplineFilter: "all",
    searchQuery: "",
    timelineEra: "all",
    missionEra: "all",
    highlightedScientist: null,
  };

  const dom = {};

  document.addEventListener("DOMContentLoaded", () => {
    cacheDom();
    injectCurrentYear();
    populateSelects();
    renderTimeline();
    renderScientists();
    renderDiscoveryMissions();
    renderProjectBlueprints();
    bindEvents();
  });

  function cacheDom() {
    dom.timelineSelect = document.getElementById("timeline-era");
    dom.timelineList = document.getElementById("timeline-events");
    dom.filterEra = document.getElementById("filter-era");
    dom.filterDiscipline = document.getElementById("filter-discipline");
    dom.filterSearch = document.getElementById("filter-search");
    dom.scientistGrid = document.getElementById("scientist-grid");
    dom.missionSelect = document.getElementById("mission-era");
    dom.missionGrid = document.getElementById("mission-grid");
    dom.projectGallery = document.getElementById("project-gallery");
  }

  function injectCurrentYear() {
    const currentYearNode = document.getElementById("current-year");
    if (currentYearNode) {
      currentYearNode.textContent = new Date().getFullYear();
    }
  }

  function populateSelects() {
    eras.forEach((era) => {
      const option = new Option(era.label, era.id);
      if (dom.timelineSelect) {
        dom.timelineSelect.add(option.cloneNode(true));
      }
      if (dom.filterEra) {
        dom.filterEra.add(option);
      }
      if (dom.missionSelect) {
        dom.missionSelect.add(option.cloneNode(true));
      }
    });

    const disciplines = Array.from(
      new Set(scientists.flatMap((scholar) => scholar.disciplines))
    ).sort();

    disciplines.forEach((discipline) => {
      dom.filterDiscipline.add(new Option(discipline, discipline));
    });
  }

  function bindEvents() {
    dom.timelineSelect.addEventListener("change", (event) => {
      state.timelineEra = event.target.value;
      renderTimeline();
    });

    dom.filterEra.addEventListener("change", (event) => {
      state.eraFilter = event.target.value;
      renderScientists();
    });

    dom.filterDiscipline.addEventListener("change", (event) => {
      state.disciplineFilter = event.target.value;
      renderScientists();
    });

    dom.filterSearch.addEventListener("input", (event) => {
      state.searchQuery = event.target.value.toLowerCase();
      renderScientists();
    });

    if (dom.missionSelect) {
      dom.missionSelect.addEventListener("change", (event) => {
        state.missionEra = event.target.value;
        renderDiscoveryMissions();
      });
    }
  }

  function renderTimeline() {
    dom.timelineList.innerHTML = "";
    const filteredEvents = timelineEvents.filter((event) => {
      if (state.timelineEra === "all") return true;
      return event.eraId === state.timelineEra;
    });

    if (!filteredEvents.length) {
      dom.timelineList.appendChild(createEmptyMessage("No events for this era yet."));
      return;
    }

    filteredEvents
      .sort((a, b) => a.year - b.year)
      .forEach((event) => {
        const scientist = scientists.find((item) => item.id === event.scientistId);
        const listItem = document.createElement("li");
        listItem.className = "timeline-event";
        listItem.tabIndex = 0;
        listItem.dataset.scientistId = event.scientistId;
        listItem.innerHTML = `
          <div class="timeline-meta">
            <span>${formatYear(event.year)}</span>
            ${scientist ? `<span>${scientist.name}</span>` : ""}
          </div>
          <h3>${event.title}</h3>
          <p class="timeline-description">${event.description}</p>
        `;

        listItem.addEventListener("click", () => highlightScientist(event.scientistId));
        listItem.addEventListener("keypress", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            highlightScientist(event.scientistId);
          }
        });

        dom.timelineList.appendChild(listItem);
      });
  }

  function renderScientists() {
    dom.scientistGrid.innerHTML = "";
    const filteredScientists = scientists.filter((scientist) => {
      if (state.eraFilter !== "all" && scientist.eraId !== state.eraFilter) {
        return false;
      }

      if (
        state.disciplineFilter !== "all" &&
        !scientist.disciplines.includes(state.disciplineFilter)
      ) {
        return false;
      }

      if (state.searchQuery) {
        const haystack = [
          scientist.name,
          scientist.summary,
          scientist.disciplines.join(" "),
          scientist.keywords.join(" "),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(state.searchQuery)) {
          return false;
        }
      }

      return true;
    });

    if (!filteredScientists.length) {
      dom.scientistGrid.appendChild(
        createEmptyMessage("No scientists match your filters yet. Try broadening the search.")
      );
      return;
    }

    filteredScientists.forEach((scientist) => {
      const card = document.createElement("article");
      card.className = "scientist-card";
      card.id = `scientist-${scientist.id}`;
      if (state.highlightedScientist === scientist.id) {
        card.classList.add("highlight");
      }

      card.innerHTML = `
        <header class="scientist-header">
          <div>
            <h3 class="scientist-name">${scientist.name}</h3>
            <p class="scientist-era">${formatLifeSpan(scientist.birth, scientist.death)} · ${
        lookupEra(scientist.eraId)?.label ?? ""
      }</p>
          </div>
        </header>
        <p class="scientist-summary">${scientist.summary}</p>
        <div class="scientist-fields">
          ${scientist.disciplines.map((field) => `<span>${field}</span>`).join("")}
        </div>
        <ul class="scientist-contributions">
          ${scientist.contributions.map((item) => `<li>${item}</li>`).join("")}
        </ul>
        <p class="scientist-links">
          ${scientist.references
            .map(
              (ref, index) =>
                `<a href="${ref.url}" target="_blank" rel="noreferrer">Reference ${index + 1}</a>`
            )
            .join("")}
        </p>
      `;

      dom.scientistGrid.appendChild(card);
    });
  }

  function renderDiscoveryMissions() {
    if (!dom.missionGrid) return;

    dom.missionGrid.innerHTML = "";

    const filteredMissions = discoveryMissions.filter((mission) => {
      if (state.missionEra === "all") return true;
      return mission.eraId === state.missionEra;
    });

    if (!filteredMissions.length) {
      dom.missionGrid.appendChild(createEmptyMessage("No missions for this era yet."));
      return;
    }

    filteredMissions.forEach((mission) => {
      const scientist = scientists.find((item) => item.id === mission.focusScientistId);
      const card = document.createElement("article");
      card.className = "card mission-card";
      card.innerHTML = `
        <header>
          <span class="mission-badge">${mission.gradeBand}</span>
          <h3>${mission.title}</h3>
        </header>
        <div class="mission-meta">
          <span>${mission.duration}</span>
          <span>${lookupEra(mission.eraId)?.label ?? ""}</span>
          ${scientist ? `<span>${scientist.name}</span>` : ""}
        </div>
        <p><strong>Driving question:</strong> ${mission.drivingQuestion}</p>
        <p><strong>Launch:</strong> ${mission.launchActivity}</p>
        <p><strong>Maker task:</strong> ${mission.makerTask}</p>
        <p><strong>Showcase:</strong> ${mission.showcase}</p>
        <ul>
          ${mission.inquiryPrompts.map((prompt) => `<li>${prompt}</li>`).join("")}
        </ul>
        <p><strong>Student deliverable:</strong> ${mission.takeHome}</p>
        <div class="mission-actions">
          <button type="button" class="link-button" data-highlight="${mission.focusScientistId}">
            View ${scientist ? scientist.name.split(" ")[0] : "scientist"} profile
          </button>
          <button type="button" class="link-button" data-open-chat="${mission.id}">
            Ask Atlas for tips
          </button>
        </div>
      `;

      card.querySelectorAll("[data-highlight]").forEach((button) => {
        button.addEventListener("click", () => highlightScientist(mission.focusScientistId));
      });

      card.querySelectorAll("[data-open-chat]").forEach((button) => {
        button.addEventListener("click", () => {
          const event = new CustomEvent("atlas:chat:suggest", {
            detail: { missionId: mission.id },
          });
          window.dispatchEvent(event);
        });
      });

      dom.missionGrid.appendChild(card);
    });
  }

  function renderProjectBlueprints() {
    if (!dom.projectGallery) return;

    dom.projectGallery.innerHTML = "";

    if (!projectBlueprints.length) {
      dom.projectGallery.appendChild(createEmptyMessage("Project blueprints coming soon."));
      return;
    }

    projectBlueprints.forEach((blueprint) => {
      const inspirations = blueprint.inspirationScientistIds
        .map((id) => getScientistName(id))
        .filter(Boolean)
        .join(", ");

      const card = document.createElement("article");
      card.className = "card project-card";
      card.innerHTML = `
        <header>
          <h3>${blueprint.title}</h3>
          <p class="project-duration">${blueprint.duration} · ${blueprint.theme}</p>
        </header>
        <p>${blueprint.overview}</p>
        <p><strong>Inspired by:</strong> ${inspirations}</p>
        <ul class="project-steps">
          ${blueprint.steps.map((step) => `<li>${step}</li>`).join("")}
        </ul>
        <p class="project-outcome"><strong>Outcome:</strong> ${blueprint.output}</p>
        <div class="project-card-footer">
          <div>
            <strong>Success criteria</strong>
            <ul>
              ${blueprint.successCriteria.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>
          <div>
            <strong>Tech tips</strong>
            <ul>
              ${blueprint.techTips.map((tip) => `<li>${tip}</li>`).join("")}
            </ul>
          </div>
        </div>
      `;

      dom.projectGallery.appendChild(card);
    });
  }

  function highlightScientist(scientistId) {
    state.highlightedScientist = scientistId;
    const targetCard = document.getElementById(`scientist-${scientistId}`);
    if (targetCard) {
      document.querySelectorAll(".scientist-card.highlight").forEach((node) => {
        node.classList.remove("highlight");
      });
      targetCard.classList.add("highlight");
      targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      // If the card is not currently rendered due to filters, sync filters with timeline.
      const scientist = scientists.find((item) => item.id === scientistId);
      if (scientist) {
        dom.filterEra.value = scientist.eraId;
        state.eraFilter = scientist.eraId;
        dom.filterDiscipline.value = "all";
        state.disciplineFilter = "all";
        dom.filterSearch.value = "";
        state.searchQuery = "";
        renderScientists();
        setTimeout(() => highlightScientist(scientistId), 50);
      }
    }
  }

  function createEmptyMessage(message) {
    const emptyState = document.createElement("div");
    emptyState.className = "card";
    emptyState.textContent = message;
    return emptyState;
  }

  function formatYear(year) {
    if (year < 0) {
      return `${Math.abs(year)} BCE`;
    }
    return `${year}`;
  }

  function formatLifeSpan(birth, death) {
    return death ? `${birth} – ${death}` : `${birth} – present`;
  }

  function lookupEra(eraId) {
    return eras.find((era) => era.id === eraId);
  }

  function getScientistName(id) {
    return scientists.find((scientist) => scientist.id === id)?.name ?? "";
  }
})();

