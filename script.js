async function getMeaning() {
    let word = document.getElementById("word").value;
    let result = document.getElementById("result");

    if (word === "") {
        result.innerHTML = "⚠️ Please enter a word";
        return;
    }

    result.innerHTML = "⏳ Searching...";

    try {
        let response = await fetch(
            `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
        );
        let data = await response.json();

        result.innerHTML = `
            <b>Meaning:</b><br>
            ${data[0].meanings[0].definitions[0].definition}
            <br><br>
            <b>Example:</b><br>
            ${data[0].meanings[0].definitions[0].example || "No example available"}
        `;
    } catch (error) {
        result.innerHTML = "❌ Word not found";
    }
}

