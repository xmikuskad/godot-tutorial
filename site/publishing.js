function words(en, sk) {
  return { en, sk };
}

function reference(url, en, sk) {
  return { url, label: words(en, sk) };
}

const godotWindows = reference("https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_windows.html",
  "Godot: Windows export and code signing", "Godot: Export pre Windows a podpisovanie kódu");
const itchPage = reference("https://itch.io/docs/creators/getting-started",
  "itch.io: Create and publish a project page", "itch.io: Vytvorenie a zverejnenie stránky projektu");
const godotAndroid = reference("https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_android.html",
  "Godot: Android export setup", "Godot: Nastavenie exportu pre Android");

function step(title, text, references = []) {
  return { title, text, references };
}

const guides = [
  {
    id: "windows-itchio",
    title: words("Optional Windows release on itch.io", "Voliteľné vydanie pre Windows na itch.io"),
    steps: [
      step(words("Export a Windows build", "Vytvor export pre Windows"), words(
        "Install the matching Godot export templates and use a Windows Desktop preset to make a release export. Label the supported architecture. Put the .exe and its .pck if it is separate, plus required companion files and credits, in a ZIP. Keep the executable and its data together when unpacked.",
        "Nainštaluj exportné šablóny pre svoju verziu Godotu a vytvor export na vydanie cez profil Windows Desktop. Uveď podporovanú architektúru. Súbor .exe, prípadný samostatný .pck, potrebné sprievodné súbory a údaje o autoroch zabaľ do ZIP archívu. Po rozbalení musí spustiteľný súbor ostať spolu s dátami."), [godotWindows]),
      step(words("Test the exact ZIP", "Otestuj presne ten ZIP archív"), words(
        "Extract the ZIP outside your project folder. On a clean Windows account or another Windows PC, check launch, controls, sound, saves, and a complete run. Code signing is optional for this itch.io guide. If you choose to sign the executable, use a signing certificate and the tools documented by Godot. Mention any trust prompts you observed and keep signing credentials out of Git.",
        "Rozbaľ ZIP mimo priečinka projektu. Na čistom konte vo Windows alebo na inom počítači skontroluj štart, ovládanie, zvuk, ukladanie a jedno kompletné prejdenie. Podpisovanie kódu je pri tomto postupe voliteľné. Ak chceš súbor podpísať, použi certifikát a nástroje uvedené v dokumentácii Godotu. Uveď zobrazené upozornenia na dôveryhodnosť a prihlasovacie údaje na podpisovanie nedávaj do Gitu."), [
        reference(`${godotWindows.url}#code-signing`, "Godot: Code signing setup", "Godot: Nastavenie podpisovania kódu"),
      ]),
      step(words("Set up the itch.io page", "Priprav stránku na itch.io"), words(
        "Create a downloadable project as a draft. Add a description, cover image, gameplay screenshots, controls, download and run instructions, version, and supported Windows architecture. Upload the ZIP, mark it as Windows, and check the upload limit shown for your account. Verify distribution rights for the included assets and add the required credits.",
        "Vytvor koncept stránky projektu na stiahnutie. Pridaj popis, titulný obrázok, zábery z hry, ovládanie, návod na stiahnutie a spustenie, verziu a podporovanú architektúru Windows. Nahraj ZIP, označ ho pre Windows a skontroluj limit nahrávania pre svoje konto. Over práva na šírenie použitých assetov a pridaj požadované údaje o autoroch."), [
        itchPage,
        reference("https://itch.io/docs/creators/faq#what-limits-apply-to-projects-and-accounts",
          "itch.io: Upload limits", "itch.io: Limity nahrávania"),
        reference("https://itch.io/docs/creators/quality-guidelines",
          "itch.io: Project page guidelines", "itch.io: Pokyny pre stránku projektu"),
      ]),
      step(words("Publish and verify the download", "Zverejni stránku a over stiahnutie"), words(
        "Preview the draft and review its access, pricing, and file labels. When ready, switch the page to Public. Open it signed out and verify that a visitor can find and download the right ZIP under the terms you chose. Extract and launch the downloaded copy once more.",
        "V náhľade skontroluj prístup, cenu a označenie súborov. Keď bude stránka pripravená, prepni jej viditeľnosť na Public. Otvor ju bez prihlásenia a over, že návštevník nájde a stiahne správny ZIP podľa zvolených podmienok. Stiahnutú kópiu ešte raz rozbaľ a spusti.")),
    ],
  },
  {
    id: "android-google-play",
    title: words("Optional Android release on Google Play", "Voliteľné vydanie pre Android na Google Play"),
    steps: [
      step(words("Test an APK locally", "Otestuj APK lokálne"), words(
        "Set up the Android tools and export templates documented for your Godot version. Test an APK on both the Android emulator and a physical device. Check touch, screen fit, interruption and resume, saving, and a complete playthrough.",
        "Nastav Android nástroje a exportné šablóny podľa dokumentácie pre svoju verziu Godotu. APK otestuj v emulátore Androidu aj na fyzickom zariadení. Over dotykové ovládanie, zobrazenie, prerušenie a návrat do hry, ukladanie a kompletné prejdenie."), [
        godotAndroid,
        reference("https://developer.android.com/studio/run/managing-avds",
          "Android Developers: Virtual devices", "Android Developers: Virtuálne zariadenia"),
      ]),
      step(words("Prepare and sign the AAB", "Priprav a podpíš AAB"), words(
        "Set a stable Android app ID and increase the version code for each upload that replaces an earlier build. Export a release Android App Bundle (.aab) with Godot’s Gradle build and sign it with your non-debug upload key. With Play App Signing, Google signs the APKs delivered to players using the app signing key. Back up the upload keystore and its password securely outside Git.",
        "Nastav stabilné ID aplikácie pre Android a pri nahrávaní novej verzie zvyšuj kód verzie. Cez export Godotu s Gradlom vytvor Android App Bundle (.aab) na vydanie a podpíš ho kľúčom na nahrávanie, ktorý nie je určený na ladenie. Pri Play App Signing podpisuje APK doručené hráčom Google kľúčom na podpisovanie aplikácie. Úložisko kľúča na nahrávanie aj heslo bezpečne zálohuj mimo Gitu."), [
        reference("https://developer.android.com/studio/publish/app-signing",
          "Android Developers: Play App Signing and keys", "Android Developers: Play App Signing a kľúče"),
      ]),
      step(words("Prepare the store listing and declarations", "Priprav stránku v obchode a vyhlásenia"), words(
        "Set up and verify the Play Console account, including any device verification shown for it. Prepare the game title and descriptions, app icon, feature graphic, screenshots, support contact, and release notes. Link the game's privacy policy from the listing and the app. In App content, complete the applicable content rating, ads, target audience, and other declarations. Make Data safety reflect the game and any SDKs it includes.",
        "Založ a over konto v Play Console vrátane overenia zariadenia, ak ho konzola vyžaduje. Priprav názov a popisy hry, ikonu, hlavný propagačný obrázok, zábery z hry, kontakt na podporu a poznámky k vydaniu. Zásady ochrany súkromia pre hru prepoj z jej stránky v obchode aj zo samotnej aplikácie. V časti App content vyplň príslušné vyhlásenia vrátane vekového hodnotenia, reklám a cieľového publika. V časti Data safety uveď údaje za hru aj všetky použité SDK."), [
        reference("https://support.google.com/googleplay/android-developer/answer/6112435",
          "Google Play: Create and verify a developer account", "Google Play: Založenie a overenie účtu vývojára"),
        reference("https://support.google.com/googleplay/android-developer/answer/9866151",
          "Google Play: Listing graphics and screenshots", "Google Play: Grafika a snímky pre stránku v obchode"),
        reference("https://support.google.com/googleplay/android-developer/answer/9859455",
          "Google Play: Prepare your app for review", "Google Play: Príprava aplikácie na kontrolu"),
        reference("https://support.google.com/googleplay/android-developer/answer/10787469",
          "Google Play: Data safety", "Google Play: Údaje v sekcii Data safety"),
      ]),
      step(words("Check current release policies", "Skontroluj aktuálne pravidlá vydania"), words(
        "Check the target API for new apps and updates just before uploading. The current requirement for a phone game is Android 16 (API 36) or higher. Check Play Console for warnings about native code, including 64-bit compatibility and 16 KB memory page sizes. Use export templates and plugins that meet the requirements for your build.",
        "Tesne pred nahratím over požadovanú cieľovú úroveň API pre nové aplikácie a aktualizácie. Aktuálne sa pri hre pre telefón vyžaduje Android 16 (API 36) alebo vyššia verzia. V Play Console skontroluj upozornenia pre natívny kód vrátane kompatibility so 64-bitovými zariadeniami a so 16 KB stránkami pamäte. Použi exportné šablóny a doplnky, ktoré spĺňajú požiadavky pre tvoje vydanie."), [
        reference("https://support.google.com/googleplay/android-developer/answer/11926878",
          "Google Play: Target API requirements", "Google Play: Požadovaná cieľová úroveň API"),
        reference("https://developer.android.com/google/play/requirements/64-bit",
          "Android Developers: 64-bit support", "Android Developers: Podpora 64-bitových zariadení"),
        reference("https://developer.android.com/guide/practices/page-sizes",
          "Android Developers: 16 KB page sizes", "Android Developers: 16 KB stránky pamäte"),
      ]),
      step(words("Test through Google Play, then submit", "Otestuj cez Google Play a pošli na kontrolu"), words(
        "Upload the AAB to a testing track and install the build delivered by Play on a device. Use internal testing for early checks and follow any closed testing requirement for your account. For personal accounts created after 13 November 2023, Google Play currently requires at least 12 testers to stay opted in continuously for 14 days before you can apply for production access. Fix issues and submit the production release for review once you have access and the listing and policy checks are complete.",
        "Nahraj AAB do testovacieho kanála a na zariadenie nainštaluj zostavu doručenú cez Google Play. Na prvé kontroly použi interné testovanie a dodrž prípadné požiadavky na uzavretý test pre svoj účet. Pri osobných účtoch vytvorených po 13. novembri 2023 Google Play aktuálne vyžaduje aspoň 12 testerov prihlásených do uzavretého testu nepretržite 14 dní, až potom môžeš požiadať o prístup k produkcii. Odstráň zistené chyby a po získaní prístupu a dokončení stránky a vyhlásení odošli produkčné vydanie na kontrolu."), [
        reference("https://support.google.com/googleplay/android-developer/answer/14151465",
          "Google Play: Testing requirements for personal accounts", "Google Play: Testovanie pri osobných účtoch"),
        reference("https://support.google.com/googleplay/android-developer/answer/9859348",
          "Google Play: Prepare and roll out a release", "Google Play: Príprava a sprístupnenie vydania"),
      ]),
    ],
  },
];

export function mountPublishingGuides() {
  const list = document.querySelector("#publishing-guides");
  const template = document.querySelector("#publishing-guide-template");
  const localized = [];

  for (const guide of guides) {
    const details = template.content.firstElementChild.cloneNode(true);
    details.id = guide.id;
    localized.push([details.querySelector("summary"), guide.title]);
    const steps = details.querySelector("ol");
    for (const entry of guide.steps) {
      const item = document.createElement("li");
      const title = document.createElement("h3");
      const text = document.createElement("p");
      localized.push([title, entry.title], [text, entry.text]);
      item.append(title, text);

      if (entry.references.length) {
        const links = document.createElement("ul");
        links.className = "publishing-references";
        for (const reference of entry.references) {
          const row = document.createElement("li");
          const link = document.createElement("a");
          link.href = reference.url;
          localized.push([link, reference.label]);
          row.append(link);
          links.append(row);
        }
        item.append(links);
      }
      steps.append(item);
    }
    list.append(details);
  }

  return (language) => {
    for (const [element, copy] of localized) element.textContent = copy[language];
  };
}
