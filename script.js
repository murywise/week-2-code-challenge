document.addEventListener('DOMContentLoaded', () => {
    const characterList = document.getElementById('character-list');
    const characterImage = document.getElementById('character-image');
    const characterName = document.getElementById('character-name');
    const voteCount = document.getElementById('vote-count');
    const voteBtn = document.getElementById('vote-btn');
    const resetVotesBtn = document.getElementById('reset-votes');
    const addCharacterForm = document.getElementById('add-character-form');
    fetchCharacters()
    let currentCharacter = null;
    let characters = [];

    // Fetch all characters
    function fetchCharacters() {
        fetch('http://localhost:3000/characters')
            .then(response => response.json())
            .then(data => {
                characters = data;
                renderCharacterList();
                if (characters.length > 0) {
                    displayCharacter(characters[0]);
                }
            })
            .catch(error => console.error('Error fetching characters:', error));
    }

    // Render character list
    function renderCharacterList() {
        characterList.innerHTML = '';
        characters.forEach(character => {
            const li = document.createElement('li');
            li.className = 'character-item';
            li.textContent = character.name;
            li.addEventListener('click', () => displayCharacter(character));
            characterList.appendChild(li);
        });
    }

    // Display character details
    function displayCharacter(character) {
        currentCharacter = character;
        characterName.textContent = character.name;
        characterImage.src = character.image;
        characterImage.style.display = 'block';
        voteCount.textContent = character.votes;
        
        // Update active state in character list
        document.querySelectorAll('.character-item').forEach(item => {
            if (item.textContent === character.name) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    // Vote for a character
    voteBtn.addEventListener('click', () => {
        if (!currentCharacter) return;
        
        currentCharacter.votes++;
        voteCount.textContent = currentCharacter.votes;
        
        // Update the server
        updateCharacter(currentCharacter);
    });

    // Reset votes
    resetVotesBtn.addEventListener('click', () => {
        if (!currentCharacter) return;
        
        currentCharacter.votes = 0;
        voteCount.textContent = '0';
        
        // Update the server
        updateCharacter(currentCharacter);
    });

    // Update character on server
    function updateCharacter(character) {
        fetch(`http://localhost:3000/characters/${character.id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                votes: character.votes
            })
        })
        .then(response => response.json())
        .catch(error => console.error('Error updating character:', error));
    }

    // Add new character
    addCharacterForm.addEventListener('submit', (event) => {
        event.preventDefault();
        
        const name = document.getElementById('character-name-input').value;
        const image = document.getElementById('character-image-input').value;
        
        if (!name || !image) return;
        
        const newCharacter = {
            name,
            image,
            votes: 0
        };
        
        // Add to server
        fetch('http://localhost:3000/characters', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: "application/json"
            },
            body: JSON.stringify(newCharacter)
        })
        .then(response => response.json())
        .then(character => {
            characters.push(character);
            renderCharacterList();
            displayCharacter(character);
            addCharacterForm.reset();
        })
        .catch(error => console.error('Error adding character:', error));
    });

    // Initialize the app
    fetchCharacters();
});