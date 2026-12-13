
// =====================================
// FLAG MASTER - IL GIOCO DELLE BANDIERE
// =====================================

// ELENCO DEI PAESI E DEI CODICI DELLE BANDIERE

const countryData = `
af|Afghanistan
al|Albania
dz|Algeria
ad|Andorra
ao|Angola
ag|Antigua e Barbuda
ar|Argentina
am|Armenia
au|Australia
at|Austria
az|Azerbaigian
bs|Bahamas
bh|Bahrein
bd|Bangladesh
bb|Barbados
by|Bielorussia
be|Belgio
bz|Belize
bj|Benin
bt|Bhutan
bo|Bolivia
ba|Bosnia ed Erzegovina
bw|Botswana
br|Brasile
bn|Brunei
bg|Bulgaria
bf|Burkina Faso
bi|Burundi
cv|Capo Verde
kh|Cambogia
cm|Camerun
ca|Canada
cf|Repubblica Centrafricana
td|Ciad
cl|Cile
cn|Cina
co|Colombia
km|Comore
cg|Congo
cr|Costa Rica
ci|Costa d'Avorio
hr|Croazia
cu|Cuba
cy|Cipro
cz|Repubblica Ceca
kp|Corea del Nord
cd|Repubblica Democratica del Congo
dk|Danimarca
dj|Gibuti
dm|Dominica
do|Repubblica Dominicana
ec|Ecuador
eg|Egitto
sv|El Salvador
gq|Guinea Equatoriale
er|Eritrea
ee|Estonia
sz|Eswatini
et|Etiopia
fj|Figi
fi|Finlandia
fr|Francia
ga|Gabon
gm|Gambia
ge|Georgia
de|Germania
gh|Ghana
gr|Grecia
gd|Grenada
gt|Guatemala
gn|Guinea
gw|Guinea-Bissau
gy|Guyana
ht|Haiti
hn|Honduras
hu|Ungheria
is|Islanda
in|India
id|Indonesia
ir|Iran
iq|Iraq
ie|Irlanda
il|Israele
it|Italia
jm|Giamaica
jp|Giappone
jo|Giordania
kz|Kazakistan
ke|Kenya
ki|Kiribati
kw|Kuwait
kg|Kirghizistan
la|Laos
lv|Lettonia
lb|Libano
ls|Lesotho
lr|Liberia
ly|Libia
li|Liechtenstein
lt|Lituania
lu|Lussemburgo
mg|Madagascar
mw|Malawi
my|Malaysia
mv|Maldive
ml|Mali
mt|Malta
mh|Isole Marshall
mr|Mauritania
mu|Mauritius
mx|Messico
fm|Micronesia
mc|Monaco
mn|Mongolia
me|Montenegro
ma|Marocco
mz|Mozambico
mm|Myanmar
na|Namibia
nr|Nauru
np|Nepal
nl|Paesi Bassi
nz|Nuova Zelanda
ni|Nicaragua
ne|Niger
ng|Nigeria
mk|Macedonia del Nord
no|Norvegia
om|Oman
pk|Pakistan
pw|Palau
ps|Palestina
pa|Panama
pg|Papua Nuova Guinea
py|Paraguay
pe|Perù
ph|Filippine
pl|Polonia
pt|Portogallo
qa|Qatar
kr|Corea del Sud
md|Moldavia
ro|Romania
ru|Russia
rw|Ruanda
kn|Saint Kitts e Nevis
lc|Santa Lucia
vc|Saint Vincent e Grenadine
ws|Samoa
sm|San Marino
st|São Tomé e Príncipe
sa|Arabia Saudita
sn|Senegal
rs|Serbia
sc|Seychelles
sl|Sierra Leone
sg|Singapore
sk|Slovacchia
si|Slovenia
sb|Isole Salomone
so|Somalia
za|Sudafrica
ss|Sud Sudan
es|Spagna
lk|Sri Lanka
sd|Sudan
sr|Suriname
se|Svezia
ch|Svizzera
sy|Siria
tj|Tagikistan
tz|Tanzania
th|Thailandia
tl|Timor Est
tg|Togo
to|Tonga
tt|Trinidad e Tobago
tn|Tunisia
tr|Turchia
tm|Turkmenistan
tv|Tuvalu
ug|Uganda
ua|Ucraina
ae|Emirati Arabi Uniti
gb|Regno Unito
us|Stati Uniti
uy|Uruguay
uz|Uzbekistan
vu|Vanuatu
va|Città del Vaticano
ve|Venezuela
vn|Vietnam
ye|Yemen
zm|Zambia
zw|Zimbabwe
`;

// Trasformazione dell'elenco in un array
const countries = countryData.trim().split("\n").map(line => {
    const [code, name] = line.split("|");

    return {
        code: code.trim(),
        name: name.trim()
    };
});

// =====================================
// ELEMENTI HTML
// =====================================

const homeScreen = document.getElementById("home-screen");
const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const nextBtn = document.getElementById("next-btn");

const flagImage = document.getElementById("flag-image");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");

const scoreDisplay = document.getElementById("score");
const questionNumber = document.getElementById("question-number");
const progressFill = document.getElementById("progress-fill");
const percentageDisplay = document.getElementById("percentage");

// =====================================
// VARIABILI DEL GIOCO
// =====================================

let questions = [];
let currentQuestion = 0;
let score = 0;
let answered = false;

// =====================================
// FUNZIONE PER MESCOLARE I PAESI
// =====================================

function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

// =====================================
// INIZIO PARTITA
// =====================================

function startGame() {

    score = 0;
    currentQuestion = 0;

    questions = shuffle(countries);

    scoreDisplay.textContent = score;

    homeScreen.classList.remove("active");
    endScreen.classList.remove("active");
    gameScreen.classList.add("active");

    showQuestion();
}

// =====================================
// MOSTRA UNA DOMANDA
// =====================================

function showQuestion() {

    answered = false;

    const correctCountry = questions[currentQuestion];

    questionNumber.textContent =
        `DOMANDA ${currentQuestion + 1} / ${questions.length}`;

    const percentage = Math.round(
        (currentQuestion / questions.length) * 100
    );

    percentageDisplay.textContent = percentage + "%";
    progressFill.style.width = percentage + "%";

    // Carica la bandiera direttamente da FlagCDN
    flagImage.src =
        `https://flagcdn.com/w640/${correctCountry.code}.png`;

    flagImage.alt = "Bandiera da indovinare";

    feedback.textContent = "";
    feedback.className = "feedback";

    nextBtn.classList.add("hidden");

    // Genera tre risposte sbagliate
    const wrongAnswers = shuffle(
        countries.filter(country =>
            country.code !== correctCountry.code
        )
    ).slice(0, 3);

    // Mescola le quattro risposte
    const options = shuffle([
        correctCountry,
        ...wrongAnswers
    ]);

    answersContainer.innerHTML = "";

    options.forEach(country => {

        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = country.name;

        button.addEventListener("click", () => {
            checkAnswer(country, correctCountry, button);
        });

        answersContainer.appendChild(button);

    });

}

// =====================================
// CONTROLLO DELLA RISPOSTA
// =====================================

function checkAnswer(selected, correct, selectedButton) {

    if (answered) return;

    answered = true;

    const buttons =
        answersContainer.querySelectorAll("button");

    buttons.forEach(button => {

        button.disabled = true;

        if (button.textContent === correct.name) {
            button.classList.add("correct");
        }

    });

    if (selected.code === correct.code) {

        score += 10;

        scoreDisplay.textContent = score;

        feedback.textContent = "✓ CORRETTO! +10 PUNTI";
        feedback.className = "feedback success";

    } else {

        selectedButton.classList.add("wrong");

        feedback.textContent =
            `✕ SBAGLIATO! La risposta corretta era ${correct.name}`;

        feedback.className = "feedback error";

    }

    nextBtn.classList.remove("hidden");

}

// =====================================
// DOMANDA SUCCESSIVA
// =====================================

nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResults();

    }

});

// =====================================
// RISULTATO FINALE
// =====================================

function showResults() {

    gameScreen.classList.remove("active");
    endScreen.classList.add("active");

    const total = questions.length;
    const correctAnswers = score / 10;

    const finalPercentage = Math.round(
        (correctAnswers / total) * 100
    );

    document.getElementById("final-score").textContent =
        `${correctAnswers}/${total}`;

    document.getElementById("final-percentage").textContent =
        `${finalPercentage}% di risposte corrette`;

    progressFill.style.width = "100%";
    percentageDisplay.textContent = "100%";

}

// =====================================
// PULSANTI
// =====================================

startBtn.addEventListener("click", startGame);

restartBtn.addEventListener("click", startGame);

