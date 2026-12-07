# Maintaining the Sharon Housing Trust preview

This GitHub preview is a static site. A maintainer with repository access can make small updates in GitHub’s file editor, preferably on a branch for review. For files or changes spanning multiple pages, ask the site maintainer to stage the update together. Keep a copy of the source approval and check the preview before sharing.

| Routine update | Where and how |
| --- | --- |
| Add a newsletter or release | Upload the approved PDF under `assets/documents/news/newsletters/` or `press/`. Copy an entry in `news-data.js` and fill in a unique ID, publication date or issue label, title, description, local PDF link and official source. Use a project tag only when relevant. Regenerate the no-JavaScript list with `python3 tools/update-news-fallback.py` and include the changed `news.html`. Check the archive, filters, homepage and relevant project. |
| Update a project | Edit its `project-*.html` page. Keep the Trust’s source wording and credit photography or drawings. If the status changes, check Our Work and Apply for Housing for related summaries. |
| Replace an application | Replace the approved blank PDF under `assets/documents/applications/`. If its filename changes, update the link in `apply-for-housing.html`. Confirm dates, eligibility, and submission instructions with the Trust before editing the page. Open both forms as a visitor. |
| Change leadership | Edit the officer list and the expanded board roster in `about.html`. Confirm spelling and titles with the Trust. |
| Update donor recognition | Use the approved public roster in `donate.js` and the matching cutoff in `donate.html`. Keep household names together and exclude anonymous names. Houses are generated from the list, so check long names on a phone before publishing. |
| Update Annual Appeal | Edit `annual-appeal.html` for the new campaign. Have the PayPal administrator confirm the correct appeal button. General giving uses its own destination on `donate.html`. |
| Maintain organizational documents | Upload the original PDF under `assets/documents/` and add its link under the right year and heading in `organizational-documents.html`. Keep complete unaltered originals. |

Do not store credentials, completed application forms or private donor records in this public repository. For a dashboard-based editing workflow, the separate local WordPress prototype is the starting point. It is not the published GitHub preview.
