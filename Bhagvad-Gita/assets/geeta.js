
// check if chaptersinfo div exist or not
var chaptersDiv = document.getElementById("chaptersinfo");

if (chaptersDiv) {

    // fetch api data
    fetch("https://vedicscriptures.github.io/chapters")
        .then(function (response) {
            // convert response to json
            return response.json();
        })
        .then(function (data) {

            // empty html variable
            var html = "";

            // loop through all chapters
            data.forEach(function (chapter) {

                // default summary empty
                var summary = "";

                // check summary exist
                if (chapter.summary) {
                    if (chapter.summary.hi) {
                        summary = chapter.summary.hi;
                    }
                }

                // create card html
                html = html + `
                    <div class="col-md-6 mb-4">
                        <div class="card p-4 shadow-sm">
                            <h6 class="text-muted">
                                Chapter ${chapter.chapter_number}
                            </h6>

                            <h4>${chapter.name}</h4>

                            <p>${summary}</p>

                            <p>
                                <strong>${chapter.verses_count} Verses</strong>
                            </p>
                        </div>
                    </div>
                `;
            });

            // put html inside div
            chaptersDiv.innerHTML = html;
        });

}
