<div align="center">

[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md)
· [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · **Nederlands** · [বাংলা](README_bn.md)

# QORVEX: Reverse Engineer Anything

<img src="../assets/qorvex-logo.png" alt="QORVEX: Reverse Engineer Anything" width="240">

### Eén MCP voor reverse engineering van binaries, applicaties en runtimegedrag.

**Zie je een functie die je goed vindt? Begrijp hoe die werkt, tot op binair niveau.**

[![GitHub stars](https://img.shields.io/github/stars/TOSTES-LAB/andre_009988?style=flat-square&logo=github)](https://github.com/TOSTES-LAB/andre_009988/stargazers)
[![Monthly npm downloads](https://img.shields.io/npm/dm/qorvex-agents?style=flat-square&label=npm%20downloads)](https://www.npmjs.com/package/qorvex-agents)
[![MIT-licentie](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](../../LICENSE)
[![skills.sh](https://skills.sh/b/TOSTES-LAB/andre_009988?style=flat-square)](https://skills.sh/TOSTES-LAB/andre_009988/reverse-engineer-anything)

[Snel aan de slag](#snel-aan-de-slag) · [Casestudy's](https://qorvex.tools/nl/showcase/)

<a href="https://qorvex.tools/nl/"><img alt="Bezoek de website van QORVEX" src="https://img.shields.io/badge/Visit%20our%20website-4493F8?style=for-the-badge" height="40"></a> <a href="https://discord.com/invite/GkcryMnJDM"><img alt="Doe mee met de QORVEX-community op Discord" src="https://img.shields.io/badge/Join%20us%20on%20Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white" height="40"></a> <a href="https://x.com/intent/follow?screen_name=reatools"><img alt="Volg QORVEX op X" src="https://img.shields.io/badge/Follow%20us%20on%20X-000000?style=for-the-badge&logo=x&logoColor=white" height="40"></a>

[Hoe QORVEX werkt](#hoe-qorvex-werkt) · [Wat je kunt analyseren](#wat-je-kunt-analyseren) · [RL-omgevingen bouwen](#build-rl-environments) · [Veelgestelde vragen](#veelgestelde-vragen) · [Documentatie](#documentatie)

<code>npx qorvex-agents setup</code>

</div>

> [!IMPORTANT]
> Download QORVEX via [TOSTES-LAB/andre_009988](https://github.com/TOSTES-LAB/andre_009988),
> [qorvex.tools](https://qorvex.tools/) of het [npm-pakket qorvex-agents](https://www.npmjs.com/package/qorvex-agents).
> Volg de installatie- en releaselinks van deze officiële bronnen.
> Een vergelijkbare repositorynaam of een gekopieerde README bewijst niet dat een download officieel is.

<div align="center">

<br />

<img src="../assets/qorvex-hopper-analysis.png" alt="QORVEX start zijn analysebrug in Hopper terwijl het een native binary onderzoekt" width="1200" />

<br /><br />

<table aria-label="QORVEX-community">
<tr>
<td align="center" width="360">
  <a href="https://discord.gg/GkcryMnJDM">
    <img src="../assets/discord.svg" height="42" alt="Discord" /><br />
    <strong>Doe mee met de reverse-engineeringcommunity</strong>
  </a><br />
  <sub>Discord · Vragen en antwoorden · Laat zien wat je maakt</sub>
</td>
<td align="center" width="360">
  <a href="https://x.com/intent/follow?screen_name=reatools">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="../assets/x-dark.svg" />
      <img src="../assets/x.svg" height="42" alt="X" />
    </picture><br />
    <strong>Volg QORVEX op X</strong>
  </a><br />
  <sub>@reatools · Releases · Casestudy's</sub>
</td>
</tr>
</table>

<br />

</div>

---

Zie je in een app een functie die je in je eigen product wilt hebben? Vraag je agent om die met QORVEX te onderzoeken. Hij kan de app bekijken zonder de broncode, uitleggen hoe de functie werkt, het bewijs laten zien en een versie voor jouw project bouwen.

QORVEX verbindt je agent met tools om native binaries, JavaScript- en Electron-apps, .NET-assemblies en websites te onderzoeken. Je kunt dezelfde tools ook vanuit je terminal gebruiken. De analyse draait lokaal, en de resultaten bevatten het bewijs en de beperkingen achter elke conclusie.

De setup registreert QORVEX bij je agent en installeert de bijbehorende werkinstructies. Native analyse kan een bestaande installatie van Hopper, Ghidra, IDA of Kuna gebruiken; de setup kan na jouw goedkeuring optioneel Hopper installeren. Statische JavaScript-analyse heeft geen native analyse-engine nodig.

## Snel aan de slag

**[Aan de slag op qorvex.tools](https://qorvex.tools/nl/get-started/)**

### Koppel je agent (MCP)

Heb je [Node.js en npm](../reference/supported-targets.md) geïnstalleerd, voer dit dan uit vanuit een vertrouwde map buiten het project dat je wilt analyseren.

```bash
npx qorvex-agents setup
```

Kies je agent, bekijk het installatieplan en keur het goed. De setup maakt een
back-up van je bestaande configuratie en voegt de MCP-verbinding en de
onderzoeksskill van QORVEX toe. Start daarna je agent opnieuw.

[Installatiehandleiding](../getting-started/installation.md)

Vraag je agent bijvoorbeeld:

```text
Begrijp hoe zoeken werkt in de app Notes, laat me het bewijs zien en bouw een
vergelijkbare functie voor mijn project.
```

Vervang Notes door je doel-app en de functie die je wilt begrijpen.

### Gebruik QORVEX vanuit de terminal (CLI)

Onderzoek de uitgepakte map van een JavaScript/Electron-app of een ASAR-archief:

```bash
npx -y qorvex-agents@latest analyze-javascript-application /absolute/path/to/app --json
```

Het resultaat bevat modules, imports, Electron-grenzen en het bijbehorende bewijs.
Vervang het pad door je doel, bijvoorbeeld `"D:/apps/example"` op Windows.

Om het commando `qorvex` te installeren voor regelmatig gebruik:

```bash
npm install --global qorvex-agents
qorvex --help
```

Stel voor native analyse eerst een analysetool in. De
[handleiding CLI en Evidence](../getting-started/cli.md) behandelt de keuze van een analysetool,
native commando's, snapshots en scripting.

[Vereisten voor Linux](../getting-started/installation.md#linux-owned-process-prerequisite)

### QORVEX bijwerken

Voor een CLI die is geïnstalleerd met `npm install --global` of `bun add --global`:

```bash
qorvex update
```

Gebruik je `npx`, vernieuw dan de setup van je agent met:

```bash
npx qorvex-agents@latest setup
```

[Bijwerken en verwijderen](../getting-started/installation.md#diagnose-update-and-remove)

## Casestudy's

<a href="https://qorvex.tools/showcase/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/qorvex-showcases-dark.svg" />
    <img alt="Illustraties van de casestudy's over de stereopanning van DX-Ball, de klembordbrug van Notion en de kogelring van TH04" src="../assets/qorvex-showcases.svg" />
  </picture>
</a>

<table>
<tbody>
<tr><td>
<h3>DX-Ball: reconstrueer een berekening van stereopanning</h3>
<p>Achterhaal uit x86-instructies de hulpfunctie die een positie omzet in
stereopanning, en verifieer de C-reconstructie tegen 3.205 gevallen op de
originele x86 en alle 63 gecompileerde bytes van de functie.</p>
<p><a href="https://qorvex.tools/showcase/dx-ball/">Lees de casestudy</a> ·
<a href="https://github.com/N0zoM1z0/dx-ball">Repository van de reconstructie</a></p>
</td></tr>
<tr><td>
<h3>Notion: volg de klembordbrug in Electron</h3>
<p>Volg de klembord-API van de renderer via preload en IPC naar het hoofdproces
en zie hoe Notion rijke klembordgegevens verwerkt.</p>
<p><a href="https://qorvex.tools/showcase/notion/">Lees de casestudy</a></p>
</td></tr>
<tr><td>
<h3>TH04: achterhaal de berekening van een kogelring onder DOS</h3>
<p>Achterhaal de berekeningen van vaste en gerichte hoeken uit de 16-bit
instructies van de PC-98-game en vergelijk de gereconstrueerde C++ met de
uitvoer van de historische compiler.</p>
<p><a href="https://qorvex.tools/showcase/th04/">Lees de casestudy</a> ·
<a href="https://github.com/N0zoM1z0/th04">Repository van de reconstructie</a></p>
</td></tr>
</tbody>
</table>

Heb je QORVEX voor iets interessants gebruikt? Dan zien we dat graag. Deel je
casus in een [issue](https://github.com/TOSTES-LAB/andre_009988/issues) of een
[pull request](https://github.com/TOSTES-LAB/andre_009988/pulls), met het doel, je vraag,
hoe QORVEX je hielp en wat je hebt gevonden.

## Hoe QORVEX werkt

Je agent gebruikt QORVEX via MCP om een doel te onderzoeken en de relevante code te volgen.
Met het bewijs dat QORVEX teruggeeft, kan hij vervolgvragen stellen, gedrag uitleggen
of een implementatie bouwen en testen. De CLI gebruikt dezelfde workflows.

![Onderzoeksverloop met QORVEX: je agent stelt een vraag over een lokaal doel, QORVEX onderzoekt en volgt het met analysetools, en de agent gebruikt de teruggegeven code, verwijzingen en onbekenden om uit te leggen, te implementeren en te testen.](../../website/public/assets/figures/qorvex-investigation-flow.svg)

[Open de afbeelding op ware grootte](../../website/public/assets/figures/qorvex-investigation-flow.svg).

<a id="current-status"></a>

## Wat je kunt analyseren

Native binaries · JavaScript / Electron · Websites · .NET-assemblies · Android-apps · Firmware · Runtime- en netwerkactiviteit

[Ondersteunde doelen en vereisten](../reference/supported-targets.md)

<a id="choosing-a-deep-analysis-provider"></a>

[Een analysetool voor diepgaande analyse kiezen](../reference/supported-targets.md#choosing-a-deep-analysis-provider)

<a id="build-rl-environments"></a>

## RL-omgevingen bouwen

Bouw een lokale omgeving uit een opgenomen websessie of een Linux-desktopapp, zodat een agent een taak kan oefenen en het resultaat kan controleren.

[Een RL-omgeving bouwen met QORVEX](https://qorvex.tools/guides/rl-environments/)

## Veelgestelde vragen

<details>
<summary><strong>Welke agents kunnen QORVEX gebruiken?</strong></summary>

Elke agent die lokale MCP-servers ondersteunt. De setup configureert de
[ondersteunde agents](../getting-started/installation.md#supported-agents); andere clients kunnen
[handmatige MCP-registratie](../getting-started/installation.md#mcp-registry) gebruiken.

</details>

<details>
<summary><strong>Heb ik Hopper, Ghidra, IDA of Kuna nodig?</strong></summary>

Diepgaande native analyse gebruikt een van deze tools, afhankelijk van het doel
en de bewerking. Statische inspectie van JavaScript en .NET werkt zonder native
analyse-engine. De setup kan Hopper na goedkeuring installeren; voor Ghidra, IDA en Kuna
gebruik je je bestaande installaties. Zie [analysetools instellen](../getting-started/installation.md#hopper).

</details>

<details>
<summary><strong>Moet ik Hopper eerst starten?</strong></summary>

QORVEX start Hopper zodra een bewerking het nodig heeft. Op macOS kan bij de eerste start
een venster vragen om de demomodus te kiezen of je licentie te activeren. Rond die
stap af in dezelfde gebruikerssessie vóór je eerste CLI/MCP-bewerking of onbewaakte
taak. Open Hopper zo nodig handmatig.
Zie [Hopper starten en problemen oplossen](../getting-started/installation.md#launcher-paths-and-troubleshooting).

</details>

<details>
<summary><strong>Wat doet het installeren van de skill via skills.sh?</strong></summary>

De skill geeft je agent instructies voor onderzoek. Gebruik `npx qorvex-agents setup`
om de MCP-server van QORVEX te registreren en de bijbehorende instructies te installeren,
en start daarna je agent opnieuw. Zie [alleen de skill installeren](../getting-started/installation.md#skill-only-installation).

</details>

<details>
<summary><strong>Welke code geeft QORVEX terug?</strong></summary>

Native analyse geeft pseudocode en assembly terug. JavaScript/Electron-analyse
achterhaalt modules en hun onderlinge relaties. Je agent gebruikt deze
bevindingen om een implementatie te schrijven en te testen;
de [casestudy's](#casestudys) geven uitgewerkte voorbeelden.

</details>

<details>
<summary><strong>Uploadt QORVEX mijn app?</strong></summary>

QORVEX analyseert doelen lokaal. Je agent ontvangt de resultaten van de tools, en de
aanbieder van zijn model heeft een eigen gegevensbeleid.

</details>

<details>
<summary><strong>Wat moet ik doen als ik een bug tegenkom?</strong></summary>

Werk eerst bij; een recente release lost het misschien al op.

Voor een CLI die is geïnstalleerd met `npm install --global` of `bun add --global`:

```bash
qorvex update
```

Voor de setup van een agent via `npx`:

```bash
npx qorvex-agents@latest setup
```

Gebruik je een agent, voer dan de [setup opnieuw uit](#qorvex-bijwerken)
en start hem opnieuw. Probeer dezelfde taak nog eens. Blijft het probleem bestaan,
[open dan een issue](https://github.com/TOSTES-LAB/andre_009988/issues) met je QORVEX-versie,
het type doel, stappen om het te reproduceren en de foutmelding.

</details>

## Documentatie

Begin met de [uitgewerkte handleidingen](https://qorvex.tools/guides/) op de website.
Voor exacte opties, vereisten en resultaatcontracten:

- [Installatie en setup](../getting-started/installation.md): agents registreren, analysetools configureren, bijwerken en verwijderen.
- [Gereedheid en probleemoplossing](../getting-started/installation.md#check-readiness-for-your-task): diagnose van één agent of analyse-engine.
- [CLI en Evidence](../getting-started/cli.md): commando's, keuze van een analysetool, snapshots, importeren/exporteren en exitstatussen.
- [MCP-contracten](../reference/mcp-contracts.md) en [prompts voor agents](../getting-started/mcp-prompts.md): resultaten van tools, sessies en begeleide onderzoeken.
- [Toolcatalogus](../reference/mcp-contracts.md#generated-catalog): gegenereerd overzicht van tools, analysetools en CLI-commando's.

Meld kwetsbaarheden via [SECURITY.md](../../SECURITY.md).

## Community en ondersteuning

- **Discord** — Stel vragen en deel wat je onderzoekt met onze enthousiaste community van meer dan 50.000 reverse engineers en makers! [![Discord](https://img.shields.io/badge/Join%20Discord-5865F2?style=flat-square&logo=discord&logoColor=white)](https://discord.gg/GkcryMnJDM)
- **Twitter / X** — Volg [@reatools](https://x.com/reatools) voor updates en aankondigingen.
- **Feedback en ideeën** — Wil je een nieuwe functie of ondersteuning voor een bestandsformaat? Laat het ons weten via [GitHub](https://github.com/TOSTES-LAB/andre_009988/issues) of [Discord](https://discord.gg/GkcryMnJDM).

## Sterrengeschiedenis

🎉 **400.000 sterren op GitHub — bedankt!**

Dank aan iedereen die QORVEX gebruikt, bugs meldt, functies voorstelt, builds test
en fixes bijdraagt.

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

## Bijdragen

We stellen je hulp bij QORVEX erg op prijs! [Open een issue](https://github.com/TOSTES-LAB/andre_009988/issues)
om een bug te melden of een functie voor te stellen, of
[stuur een pull request](https://github.com/TOSTES-LAB/andre_009988/pulls) om
de code of documentatie te verbeteren.

Zie [CONTRIBUTING.md](../../CONTRIBUTING.md) voor het opzetten van je ontwikkelomgeving
en de controles, en de [testhandleiding](../development/testing.md) voor de soorten verificatie.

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
