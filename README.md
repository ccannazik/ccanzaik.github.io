# Turkish Islamic Scientists – Knowledge Atlas

This lightweight static website highlights the scientific heritage of Turkish and Turkic scholars from antiquity through the modern Republic era. It now includes classroom-ready discovery missions, project blueprints, and an embedded chatbot coach to help teachers guide inquiry-driven lessons.

## Project Structure

- `index.html` — Main page containing content sections and layout hooks.
- `assets/css/styles.css` — Styling with responsive layout, timeline, and card components.
- `assets/js/data.js` — Structured data for eras, scientist profiles, timeline events, discovery missions, and project blueprints.
- `assets/js/app.js` — Renders the interactive timeline, missions, blueprints, and scholar filters.
- `assets/js/chatbot.js` — Handles the Atlas Guide chatbot with scripted responses and quick prompts.
- `assets/images/` — Placeholder for future imagery or icons.

## Getting Started

Open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari). No build step or server is required.

- Click “Atlas Guide” or the hero button to open the chatbot for on-demand coaching.
- Use the Discovery Missions dropdown to focus on an era, then connect to the Project Lab for extended builds.

## Classroom Customisation

1. **Add scientists, events, or missions**
   - Append new entries in `assets/js/data.js` under the respective collection.
   - Discovery missions should specify `focusScientistId`, grade band, duration, prompts, and deliverables.
   - Project blueprints include `inspirationScientistIds`, an overview, steps, success criteria, and tech tips.
2. **Localise language or grade levels**
   - Update section copy in `index.html` and adjust tone for region-specific curricula.
   - Modify CSS typography scales or colour palette in `assets/css/styles.css`.
3. **Extend interactivity**
   - Enhance `assets/js/app.js` with new filters (e.g., standards alignment) or export features.
   - Expand the chatbot response library in `assets/js/chatbot.js` with additional heuristics or API hooks.

## Customising Content

1. **Add scientists or events**
   - Append new entries in `assets/js/data.js`.
   - Each scientist requires `id`, `name`, `birth`, `death`, `eraId`, `disciplines`, `summary`, `contributions`, and at least one reference.
   - Timeline events can reference a scientist via `scientistId` to enable card highlighting.
2. **Update styling**
   - Modify CSS variables in `assets/css/styles.css` to adjust colour palette or typography.
   - Extend component classes to add imagery, layouts, or animations.
3. **Enhance interactivity**
   - Extend `assets/js/app.js` to add features such as bookmarking, exporting data, or fetching external datasets.

## Roadmap Ideas

- Expand the dataset with additional Seljuk and contemporary scholars.
- Localise the interface into Turkish and other languages.
- Add a printable PDF or timeline export.
- Integrate maps or story maps highlighting key institutions and observatories.
- Bundle printable mission cards and rubrics for offline classrooms.
- Connect the chatbot to live data sources or LMS integrations.

## License

Content is shared under Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0) unless noted otherwise. Adapt and remix responsibly while crediting original sources.

