let html = ``;
let container = document.getElementById('countries');

async function loadCountries() {
    const url = "countries.json";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const countries = await response.json();

        countries.forEach(country => {
            html += `
            
            <div class="country-card">
                 <div class="country-name-flag">
                    <img src="${country.flags.svg}" alt="" >
                    <h2>${country.name.common}</h2>
                </div> 
     
                <div class="country-text"> 
                    <i class='fa fa-globe'></i><p>Region:${country.region}</p>
                    <p>Capital: ${country.capital}</p>
                </div>
                
                <div class="country-text">
                    <i class='fa fa-users'></i><p>Population: ${country.population}</p>
                    <i class='fa fa-map'></i><p>Area: ${country.area} km²</p>
                </div>
                
                <div class="country-text">
                    <i class='fa fa-language'></i><p>Language: ${Object.values(country.languages).join(", ")}</p>
                    <i class='fa fa-money'></i><p>Currancie: ${Object.values(country.currencies).map(c => `${c.symbol} ${c.name}`).join(", ")}</p>
                </div>
                
                <div class="country-text-time">
                    <p><i class='fa fa-clock-o'></i>Time-zone: ${country.timezones}</p>
                </div>
            </div>
        `;
        })

        container.innerHTML = html;

        console.log(countries);
    } catch (error) {
        console.error(error.message);
    }
}



loadCountries();