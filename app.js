function submitChar() {
    const firstname = document.getElementById('firstname').value;
    const lastname = document.getElementById('lastname').value;
    fetch(`https://${GetParentResourceName()}/createCharacter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstname, lastname })
    });
    document.getElementById("charUI").innerHTML = "<p>Character Created</p>";
}
