const button = document.getElementById('fetch-btn');
const display = document.getElementById('card-display');

async function getRandomCard() {
    // Show loading state
    display.innerHTML = '<p class="placeholder">Summoning...</p>';
    button.disabled = true;

    try {
        // Fetch from Scryfall API
        const response = await fetch('https://api.scryfall.com/cards/random');
        if (!response.ok) throw new Error('Network response was not ok');
        
        const card = await response.json();
        
        // Handle image source (some cards are double-sided)
        let imageUrl;
        if (card.image_uris) {
            imageUrl = card.image_uris.normal;
        } else if (card.card_faces && card.card_faces[0].image_uris) {
            imageUrl = card.card_faces[0].image_uris.normal;
        } else {
            throw new Error('No image found for this card');
        }

        // Update the DOM
        display.innerHTML = `<img src="${imageUrl}" alt="${card.name}">`;
        
    } catch (error) {
        console.error('Error:', error);
        display.innerHTML = '<p class="placeholder">Fizzled! Try again.</p>';
    } finally {
        button.disabled = false;
    }
}

button.addEventListener('click', getRandomCard);