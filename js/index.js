const GRID_CONTAINER = document.getElementById('character__grid');
const IMG_BLOCK = document.getElementById('img__block');
const DATE = new Date();
const YEAR = DATE.getFullYear()


fetch('https://hp-api.onrender.com/api/characters')
    .then(response => response.json())
    .then(data => data.forEach(character => {
            let age = YEAR - character.yearOfBirth;
            let newCharacter = document.createElement('div');
            newCharacter.classList.add('character__card', character.house);
            newCharacter.innerHTML = `
            <div id="img__block">
                <img src="${character.image}" class="character__img">
            </div>
            <div class="card__content">
                <h3 class="character__name">${character.name}</h3>  
                <span class="character__specie">${character.species}</span> 
                <span class="character__house">${character.house}</span> 
                <span class="character__age">${age}</span>
            </div>`
            GRID_CONTAINER.appendChild(newCharacter);
        })
        
    )
    .catch(error => console.error(error))
    

