<div align="center">

<img src="../assets/qorvex-logo.png" alt="Logo van QORVEX: Reverse Engineer Anything" width="200">

# QORVEX: Reverse Engineer Anything

**Zie je een functie die je goed vindt? Begrijp hoe die werkt, tot op binair niveau.**

Vraag je codeeragent naar een app, een game of een website. Met QORVEX kan hij erin kijken,<br />
uitleggen hoe een functie werkt, het bewijs laten zien en een versie voor jouw project bouwen.

[![GitHub-sterren](https://img.shields.io/github/stars/TOSTES-LAB/andre_009988?style=flat-square&logo=github)](https://github.com/TOSTES-LAB/andre_009988/stargazers)
[![Maandelijkse npm-downloads](https://img.shields.io/npm/dm/qorvex-agents?style=flat-square&label=npm%20downloads)](https://www.npmjs.com/package/qorvex-agents)
[![MIT-licentie](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](../../LICENSE)
[![skills.sh](https://skills.sh/b/TOSTES-LAB/andre_009988?style=flat-square)](https://skills.sh/TOSTES-LAB/andre_009988/reverse-engineer-anything)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · **Nederlands** · [বাংলা](README_bn.md)</sub>

<a href="https://qorvex.tools/nl/get-started/"><img alt="Aan de slag" src="https://img.shields.io/badge/Get%20started-4493F8?style=for-the-badge" height="40"></a> <a href="https://discord.gg/GkcryMnJDM"><img alt="Doe mee op Discord" src="https://img.shields.io/badge/Join%20us%20on%20Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white" height="40"></a> <a href="https://x.com/intent/follow?screen_name=reatools"><img alt="Volg QORVEX op X" src="https://img.shields.io/badge/Follow%20us%20on%20X-000000?style=for-the-badge&logo=x&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Je codeeragent vraagt QORVEX wat /usr/bin/true doet. QORVEX opent het in Hopper, vindt het startpunt op 0x100000368 en laat de twee instructies zien: mov w0, #0x0 en ret. Het programma meldt succes en stopt." width="1000" />

<sub>QORVEX opent een echt programma in Hopper voor een agent. Bij het antwoord horen de instructies waarop het gebaseerd is.</sub>

</div>

## Wat QORVEX doet

Zie je in een app een functie die je in je eigen product wilt hebben? Vraag je
agent om die met QORVEX te onderzoeken. Hij kan de app bekijken zonder de
broncode, uitleggen hoe de functie werkt, het bewijs laten zien en een versie
voor jouw project bouwen.

QORVEX verbindt je agent met tools om native binaries, JavaScript- en
Electron-apps, .NET-assemblies en websites te onderzoeken. Je kunt dezelfde
tools ook vanuit je terminal gebruiken. De analyse draait op je eigen computer,
en de resultaten bevatten het bewijs en de beperkingen achter elke conclusie.

## Aan de slag

**[Volg de installatiehandleiding op qorvex.tools](https://qorvex.tools/nl/get-started/)**.
Die neemt je stap voor stap mee voor jouw computer en agent, en geeft je een
prompt die je kunt plakken zodat je agent QORVEX voor je installeert.

Nog nooit een AI-agent gebruikt? Begin met de [beginnersgids](https://qorvex.tools/nl/guides/new-to-ai-agents/). Is de term nieuw voor je? Lees [wat reverse engineering is](https://qorvex.tools/nl/guides/what-is-reverse-engineering/).

Heb je [Node.js](https://qorvex.tools/nl/get-started/#install-node) geïnstalleerd,
voer dit dan uit vanuit een vertrouwde map buiten het project dat je wilt
analyseren:

```bash
npx qorvex-agents setup
```

Kies je agent, keur het installatieplan goed en start daarna je agent opnieuw.
De setup maakt eerst een back-up van je bestaande configuratie. Native analyse
kan Hopper, Ghidra, IDA of Kuna gebruiken als je er een hebt; de setup kan na
jouw toestemming Hopper voor je installeren. Probeer daarna
[je eerste onderzoek](https://qorvex.tools/nl/first-investigation/).

Om later bij te werken voer je `npx qorvex-agents@latest setup` opnieuw uit, of
vraag je je agent om QORVEX bij te werken. Download QORVEX alleen via deze
repository, [qorvex.tools](https://qorvex.tools/nl/) of het
[npm-pakket qorvex-agents](https://www.npmjs.com/package/qorvex-agents).

De setup werkt met de [ondersteunde agents](../getting-started/installation.md#supported-agents);
andere agents die lokale MCP-servers ondersteunen, kunnen
[handmatige registratie](../getting-started/installation.md#mcp-registry) gebruiken.
De [installatiehandleiding](../getting-started/installation.md) behandelt ook
bijwerken en het oplossen van problemen.

## Casestudy's

Elk voorbeeld begint met één vraag aan een agent. Lees de casestudy om te zien
welk bewijs QORVEX teruggaf en hoe het resultaat is gecontroleerd.

### Dinosaurusgame: verander hoe snel hij loopt

<a href="https://qorvex.tools/nl/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="De nagebouwde dinosaurusgame midden in een sprong met een snelheidsschuif, naast het antwoord van de agent: de snelheid begint bij 6 en groeit elke update met 0,001, zolang die onder 13 ligt." width="800" /></a>

Vind de regel die de game sneller maakt en bouw hem daarna na met een
snelheidsschuif. [Speel de nagebouwde game](https://qorvex.tools/nl/examples/dino-lab/)

### Notion: volg kopiëren van de pagina tot het klembord

<a href="https://qorvex.tools/nl/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Het pad van de kopieeractie van Notion, van de pagina via de preload en het hoofdproces naar het klembord van Electron, verbonden door het kanaal notion:clipboard:write." width="800" /></a>

Volg stap voor stap hoe de desktopapp van Notion tekst en HTML kopieert, met de
code bij elke stap. [Lees de casestudy](https://qorvex.tools/nl/showcase/notion/)

### Aegis: bouw de inlogcodes van een Android-app na

<a href="https://qorvex.tools/nl/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="Een demo die een kloktijd omzet in een blok van 30 seconden en een code van zes cijfers, naast het antwoord van de agent: de app combineert het bloknummer met de sleutel van het account." width="800" /></a>

Ontdek hoe de authenticator Aegis zijn inlogcodes van zes cijfers maakt en bouw
de berekening daarna na met een klok die je kunt verzetten.
[Lees de casestudy](https://qorvex.tools/nl/showcase/aegis/)

### DX-Ball: achterhaal de geluidspanning van een game

<a href="https://qorvex.tools/nl/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="De berekening van de geluidspanning in DX-Ball, van de functie op 0x00406400 tot onderhouden C-code die is gecontroleerd tegen 3.205 originele gevallen." width="800" /></a>

Achterhaal hoe de positie van een steen bepaalt waar je de klap hoort, en
controleer de nagebouwde C tegen het origineel in 3.205 gevallen.
[Lees de casestudy](https://qorvex.tools/nl/showcase/dx-ball/) ·
[Repository van de reconstructie](https://github.com/N0zoM1z0/dx-ball)

### CTF: los een flag-checker op

<a href="https://qorvex.tools/nl/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="Een van de maskers van de flag-checker die één positie selecteert, naast het antwoord van de agent: 26 maskers geven 26 vergelijkingen, en die oplossen geeft de flag." width="800" /></a>

Vind de controles in de masked squares-uitdaging van DownUnderCTF, zet ze om in
vergelijkingen en bevestig de flag met het originele programma.
[Lees de casestudy](https://qorvex.tools/nl/showcase/ctf/)

### TH04: achterhaal de kogelringen van een DOS-game

<a href="https://qorvex.tools/nl/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="Twee ringen van 16 kogels, een vaste en een die op de speler is gericht, met 16 hoekeenheden tussen elke kogel." width="800" /></a>

Ontdek hoe de PC-98-game een ring van kogels verdeelt en op de speler richt.
[Lees de casestudy](https://qorvex.tools/nl/showcase/th04/) ·
[Repository van de reconstructie](https://github.com/N0zoM1z0/th04)

[Bekijk alle casestudy's](https://qorvex.tools/nl/showcase/)

Heb je QORVEX voor iets interessants gebruikt? Deel het in een
[issue](https://github.com/TOSTES-LAB/andre_009988/issues) of een
[pull request](https://github.com/TOSTES-LAB/andre_009988/pulls), met het doel, je vraag
en wat je hebt gevonden.

## Hoe QORVEX werkt

1. **Jij stelt een vraag** aan je agent over een app, een game of een website op je computer.
2. **QORVEX kijkt erin** voor je agent, met tools zoals Hopper, Ghidra of IDA, en
   vindt de code achter de functie.
3. **Je agent leest het bewijs**: de code, waar die wordt gebruikt en wat nog
   onbekend is. Hij kan QORVEX vervolgvragen stellen.
4. **Je agent gebruikt wat hij heeft geleerd** om de functie uit te leggen, of
   om een versie voor jouw project te bouwen en te testen.

Agents maken verbinding met QORVEX via MCP, en het commandoregelprogramma voert dezelfde stappen uit.

<a id="current-status"></a>

## Wat je kunt analyseren

QORVEX dekt native binaries, JavaScript- en Electron-apps, websites,
.NET-assemblies, Android-apps, firmware en opgenomen runtime- en
netwerkactiviteit. Zie [ondersteunde doelen en vereisten](../reference/supported-targets.md)
en de [handleidingen](https://qorvex.tools/nl/guides/).

<a id="choosing-a-deep-analysis-provider"></a>

Kies voor native decompilatie een analysetool die het formaat van je doel en je
besturingssysteem ondersteunt. Zie [een analysetool voor diepgaande analyse kiezen](../reference/supported-targets.md#choosing-a-deep-analysis-provider). Gebruik je al Ghidra of IDA? Zie [Ghidra of IDA gebruiken met een AI-agent](https://qorvex.tools/nl/guides/ghidra-ida-ai-agent/).

## Ook inbegrepen

- **Een commandoregelprogramma.** Voer dezelfde analyse uit vanuit je terminal,
  bijvoorbeeld `npx -y qorvex-agents@latest analyze-javascript-application /path/to/app --json`.
  Zie de [handleiding CLI en Evidence](../getting-started/cli.md).
- **Oefenomgevingen voor agents.** Bouw een lokale kopie van een opgenomen
  websessie of een Linux-desktopapp, zodat een agent een taak kan oefenen en
  het resultaat kan controleren. Zie [Een RL-omgeving bouwen](https://qorvex.tools/nl/guides/rl-environments/).

## Vragen

Vraag je je af of je Hopper nodig hebt, of je app wordt geüpload, of wat je
moet doen als er iets misgaat? De [veelgestelde vragen](https://qorvex.tools/nl/faq/)
geven antwoord, en je bent altijd welkom om het te vragen op
[Discord](https://discord.gg/GkcryMnJDM).

## Documentatie

Begin met de [uitgewerkte handleidingen](https://qorvex.tools/nl/guides/) op de website.
Voor exacte opties, vereisten en resultaatcontracten:

- [Installatie en setup](../getting-started/installation.md): agents registreren, analysetools configureren, bijwerken en verwijderen.
- [Gereedheid en probleemoplossing](../getting-started/installation.md#check-readiness-for-your-task): diagnose van één agent of analyse-engine.
- [CLI en Evidence](../getting-started/cli.md): commando's, keuze van een analysetool, snapshots, importeren/exporteren en exitstatussen.
- [MCP-contracten](../reference/mcp-contracts.md) en [prompts voor agents](../getting-started/mcp-prompts.md): resultaten van tools, sessies en begeleide onderzoeken.
- [Toolcatalogus](../reference/mcp-contracts.md#generated-catalog): gegenereerd overzicht van tools, analysetools en CLI-commando's.

Meld kwetsbaarheden via [SECURITY.md](../../SECURITY.md).

## Community

- **[Discord](https://discord.gg/GkcryMnJDM)**: stel vragen en deel wat je onderzoekt.
- **[X (@reatools)](https://x.com/reatools)**: releases en nieuwe casestudy's.
- **[GitHub-issues](https://github.com/TOSTES-LAB/andre_009988/issues)**: meld een bug of vraag om een functie of bestandsformaat.

## Bijdragen

We stellen je hulp bij QORVEX erg op prijs! [Open een issue](https://github.com/TOSTES-LAB/andre_009988/issues)
om een bug te melden of een functie voor te stellen, of
[stuur een pull request](https://github.com/TOSTES-LAB/andre_009988/pulls) om de code of
documentatie te verbeteren. Zie [CONTRIBUTING.md](../../CONTRIBUTING.md) voor
het opzetten van je ontwikkelomgeving en de controles, en de
[testhandleiding](../development/testing.md) voor de soorten verificatie.

Dank aan iedereen die QORVEX gebruikt, bugs meldt, builds test en fixes bijdraagt.

<a href="https://qorvex.tools/nl/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="Bijdragers aan QORVEX" />
</a>

<a href="https://www.star-history.com/?repos=TOSTES-LAB%2Frea&amp;type=date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=TOSTES-LAB/andre_009988&amp;type=date&amp;theme=dark&amp;legend=top-left" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=TOSTES-LAB/andre_009988&amp;type=date" />
    <img alt="Sterrengeschiedenis van QORVEX op GitHub" src="https://api.star-history.com/chart?repos=TOSTES-LAB/andre_009988&amp;type=date" />
  </picture>
</a>

## Disclaimer

Zie [DISCLAIMER.md](../../DISCLAIMER.md) voor richtlijnen voor verantwoord gebruik.

Het standpunt van het project over illegaal of ongeautoriseerd gebruik geldt voor alle
versies van QORVEX, distributiekanalen en platforms; elke kopie behoudt
de toepasselijke licenties.

QORVEX is bedoeld voor legaal onderzoek, onderwijs, interoperabiliteit, het behoud
van software en de analyse van software die je bezit of mag
onderzoeken.

## Licentie

[MIT](../../LICENSE)

Code die voor QORVEX is geschreven, valt onder de MIT-licentie. Materiaal van derden behoudt
de eigen licenties en copyrightvermeldingen; zie
[vermeldingen van derden](../../THIRD_PARTY_NOTICES.md) voor het overzicht van
afhankelijkheden, bewaarde licentieteksten en de voorwaarden voor externe tools.

**Je moet commerciële tools legaal verkrijgen en gemachtigd zijn om ze te gebruiken**,
waaronder de decompilers van IDA Pro / Hex-Rays, Hopper en JEB, volgens hun
toepasselijke licenties. QORVEX verleent geen licentie, sleutel of activeringsrecht
voor deze tools. Proef- en demoversies blijven onderworpen aan de voorwaarden van de
leverancier, inclusief beperkingen voor gebruikers, functies, automatisering en het
delen van uitvoer. Gekraakte kopieën, gestolen sleutels, het ongeautoriseerd delen van
sleutels en het omzeilen van licentiebeperkingen zijn niet toegestaan. Deze richtlijnen
wijzigen de MIT-licentie of licenties van derden niet.
