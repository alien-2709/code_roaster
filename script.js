console.log("JS connected!")
const codeInput = document.getElementById('codeInput')
const roastLevel = document.getElementById('roastLevelSelect')
const language = document.getElementById('languageSelect')
const roastButton = document.getElementById('roastButton')
const roastOutput = document.getElementById('roastOutput')
roastButton.addEventListener('click',async function() {
const code = codeInput.value
const level = roastLevel.value
const lang = language.value
if (code == "") {
    roastOutput.innerHTML = "Please enter some code to roast!"
    return
}
roastOutput.innerText = 'Roasting...'

    const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
    "Content-Type": "application/json",
    "anthropic-dangerous-direct-browser-access": "true",

        },
        body: JSON.stringify({
            model: "claude-sonnet-4-6",
            max_tokens: 1000,
            messages: [
                {
                    role: "user",
                    content: `You are a savage. Roast this ${lang} code at ${level} level\n\n${code}`
                }
            ]
        })
    })

    const data = await response.json()
    console.log(data)
    const roastText = data.content[0].text
    roastOutput.innerText = roastText
})
