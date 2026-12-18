"use strict";

const element = id => document.getElementById(id);
const stene = document.querySelectorAll("#walls line");
const sled = element("trail");
const velikost = 30;
const vhod = 14;
const izhod = 29 * velikost + 15;
const sosedi = Array.from({ length: 900 }, () => []);
const desno = new Set();
const dol = new Set();

function vMrezo(koordinata) {
    return (koordinata - 2) / 16;
}

for (const stena of stene) {
    const x = vMrezo(stena.x1.baseVal.value);
    const y = vMrezo(stena.y1.baseVal.value);
    const a = vMrezo(stena.x2.baseVal.value);
    const b = vMrezo(stena.y2.baseVal.value);

    if (x === a && x > 0) {
        for (let j = y; j < b; j++) {
            desno.add(j * velikost + x - 1);
        }
    } else if (y === b && y > 0) {
        for (let i = x; i < a; i++) {
            dol.add((y - 1) * velikost + i);
        }
    }
}

function povezi(i, j) {
    sosedi[i].push(j);
    sosedi[j].push(i);
}

for (let i = 0; i < 900; i++) {
    if (i % 30 < 29 && !desno.has(i)) {
        povezi(i, i + 1);
    }

    if (i < 870 && !dol.has(i)) {
        povezi(i, i + 30);
    }
}

const resitev = sled.getAttribute("points");
sled.setAttribute("points", "234,-10 " + resitev + " 250,494");
const dolzina = sled.getTotalLength();
sled.style.strokeDasharray = dolzina + " " + dolzina;
for (let i = 0; i < 6; i++) {
    const kot = i * Math.PI / 3;
    const x = .4 * Math.cos(kot), y = .4 * Math.sin(kot);
    const cvet = element("petals");
    cvet.setAttribute("d", (cvet.getAttribute("d") || "") + "M" + x + " " + y + "m-.27 0a.27 .27 0 1 0 .54 0a.27 .27 0 1 0 -.54 0");
}

let razdalja = 0, leti = false, zadnji = 0, okvir;
const hitrost = element("speed");

function narisi() {
    const p = sled.getPointAtLength(razdalja);
    const q = sled.getPointAtLength(razdalja + .01);
    const kot = razdalja === dolzina ? 90 : Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
    element("bee").setAttribute("transform", "translate(" + vMrezo(p.x) + " " + vMrezo(p.y) + ") rotate(" + kot + ")");
    sled.style.strokeDashoffset = dolzina - razdalja;
    sled.style.visibility = razdalja ? "visible" : "hidden";
    element("percent").textContent = Math.floor(100 * (razdalja / dolzina)) + " %";
}

function gumbi() {
    const konec = razdalja === dolzina;
    element("action").textContent = leti ? "Premor" : konec ? "Ponovi" : razdalja ? "Nadaljuj" : "Začni";
    element("status").textContent = leti ? "Na poti" : konec ? "Na cilju!" : razdalja ? "Premor" : "Na začetku";
    element("icon").setAttribute("d", leti ? "M3 2h4v14H3zM11 2h4v14h-4z" : "M4 1L17 9L4 17Z");
    element("map").classList.toggle("flying", leti);
}

function animacija(cas) {
    const sekunde = Math.min(.1, Math.max(0, (cas - zadnji) / 1000));
    zadnji = cas;
    razdalja = Math.min(dolzina, razdalja + sekunde * 64 * hitrost.value);
    narisi();
    if (razdalja === dolzina) {
        leti = false;
        gumbi();
    } else {
        okvir = requestAnimationFrame(animacija);
    }
}

element("play").onclick = () => {
    if (razdalja === dolzina) {
        razdalja = 0;
    }
    leti = !leti;
    if (leti) {
        zadnji = performance.now();
        okvir = requestAnimationFrame(animacija);
    } else {
        cancelAnimationFrame(okvir);
    }
    gumbi();
};

function ponastavi() {
    vLetu = false;
    naslednjaSmer = null;
    cancelAnimationFrame(okvir);
    leti = false;
    razdalja = 0;
    if (rocno) {
        return zacniIgro();
    }
    narisi();
    gumbi();
}

hitrost.oninput = () => element("rate").textContent = (hitrost.value / 2).toLocaleString("sl-SI") + "×";
narisi();
gumbi();

let rocno = false, polje, koraki, sledIgre, zmaga;
const opis = document.querySelector("header p");
const opisAnimacije = opis.textContent;
const smeri = {
    arrowup: -30,
    arrowdown: 30,
    arrowleft: -1,
    arrowright: 1,
    w: -30,
    s: 30,
    a: -1,
    d: 1
};

function nacin(igra) {
    if (rocno === igra) {
        return;
    }
    rocno = igra;
    element("manual").setAttribute("aria-pressed", igra);
    element("auto").setAttribute("aria-pressed", !igra);
    element("controls").hidden = element("play").hidden = igra;
    element("pad").hidden = !igra;
    element("mojaPot").setAttribute("d", "");
    opis.textContent = igra ? "S puščicami ali WASD poleti do naslednjega ovinka ali križišča." : opisAnimacije;
    ponastavi();
}

let vLetu = false, naslednjaSmer = null;

function zacniIgro() {
    polje = vhod;
    koraki = 0;
    zmaga = false;
    sledIgre = [vhod];
    sled.style.visibility = "hidden";
    prikazi(30, 0, false);
    stanje("Puščice ali WASD");
}

function stanje(besedilo) {
    element("status").textContent = besedilo;
    element("percent").textContent = "Koraki: " + koraki;
}

function sredina(i) {
    return [i % 30 + .5, Math.floor(i / 30) + .5];
}

function prikazi(smer, odmik, nazaj) {
    const [a, b] = sredina(polje);
    const x = a + (Math.abs(smer) === 1 ? smer * odmik : 0);
    const y = b + (Math.abs(smer) === 30 ? smer * odmik / 30 : 0);
    const tocke = nazaj ? sledIgre.slice(0,  - 1) : sledIgre.slice();
    const potDoSem = tocke.map(sredina);
    potDoSem.push([x, y]);
    element("mojaPot").setAttribute("d", "M14.5 -.75L" + potDoSem.join("L"));
    const kot = smer === 30 ? 90 : smer ===  - 30 ?  - 90 : smer === 1 ? 0 : 180;
    element("bee").setAttribute("transform", "translate(" + x + " " + y + ") rotate(" + kot + ")");
}

function premik(smer) {
    if (!rocno || zmaga) {
        return;
    }
    if (vLetu) {
        naslednjaSmer = smer;
        return;
    }
    if (!sosedi[polje].includes(polje + smer)) {
        stanje("Tu je stena");
        return;
    }
    vLetu = true;
    element("map").classList.add("flying");
    stanje("Na poti");
    let cilj = polje + smer;
    while (cilj !== izhod && cilj !== vhod && sosedi[cilj].length === 2 && sosedi[cilj].includes(cilj + smer)) {
        cilj += smer;
    }
    let prejsnjiCas = performance.now(), odmik = 0;

    function letDoCilja(cas) {
        odmik += Math.max(0, Math.min(60, cas - prejsnjiCas)) / 115;
        prejsnjiCas = cas;
        if (polje !== cilj && odmik >= 1) {
            odmik -= 1;
            polje += smer;
            koraki++;
            if (sledIgre.at(-2) === polje) {
                sledIgre.pop();
            } else {
                sledIgre.push(polje);
            }
            element("percent").textContent = "Koraki: " + koraki;
        }
        if (polje === cilj) {
            if (polje === izhod) {
                prikazi(30, Math.min(1.25, odmik), false);
                if (odmik < 1.25) {
                    okvir = requestAnimationFrame(letDoCilja);
                    return;
                }
                zmaga = true;
                stanje("Bravo, na cilju si!");
            } else {
                prikazi(smer, 0, false);
            }
            vLetu = false;
            element("map").classList.remove("flying");
            const ukaz = naslednjaSmer;
            naslednjaSmer = null;
            if (ukaz !== null && sosedi[polje].includes(polje + ukaz)) {
                premik(ukaz);
            }
            return;
        }
        prikazi(smer, odmik, sledIgre.at(-2) === polje + smer);
        okvir = requestAnimationFrame(letDoCilja);
    }
    okvir = requestAnimationFrame(letDoCilja);
}

element("reset").onclick = ponastavi;
element("manual").onclick = () => nacin(true);
element("auto").onclick = () => nacin(false);

document.addEventListener("keydown", e => {
    if (!rocno || e.ctrlKey || e.metaKey || e.altKey) {
        return;
    }
    const smer = smeri[e.key.toLowerCase()];
    if (typeof smer === "number") {
        e.preventDefault();
        if (!e.repeat) {
            premik(smer);
        }
    }
});

for (const gumb of document.querySelectorAll("[data-step]")) {
    gumb.onclick = () => premik(Number(gumb.dataset.step));
}
