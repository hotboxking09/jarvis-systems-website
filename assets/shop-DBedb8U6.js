var e=`<a class="skip-link" href="#main">Zum Inhalt springen</a>
<main id="main" class="section-shell jx-service-shop" data-shop-service-overview>
  <section id="pakete" class="jx-shop-band jx-booking-first" aria-labelledby="package-heading">
    <header class="jx-shop-hero">
      <div class="jx-shop-intro">
        <p class="jx-shop-kicker">JARVIS SYSTEM / SHOP</p>
        <h1 id="package-heading">Hosting &amp; Self-Service</h1>
        <p>Paket buchen und im Kundenkonto verwalten.</p>
      </div>
      <div class="jx-shop-hero-links">
        <span class="jx-availability jx-booking-preview">Buchung in Vorbereitung</span>
        <span class="jx-availability jx-booking-paused">Buchung vorübergehend pausiert</span>
        <span class="jx-availability jx-booking-live">Direkt buchbar</span>
        <a href="/kundenkonto/">Kundendashboard <span aria-hidden="true">↗</span></a>
      </div>
    </header>
    <div class="jx-shop-market">
      <p class="jx-shop-deal jx-booking-live">50 % auf den ersten Hosting-Monat. Danach gilt der Monatspreis, den du am Paket siehst.</p>
      <p class="jx-section-copy jx-booking-preview">Pakete zur Übersicht. Die Buchung ist noch nicht verfügbar. <a href="/kontakt/">Verfügbarkeit anfragen</a>.</p>
      <div class="jx-hosting-grid jx-booking-preview" data-launch-preview>
        <!-- launch-hosting -->
      </div>
      <div id="konto" class="jx-booking-account-anchor">
        <div data-hosting-slot="de"><p class="jhc-market-state" data-hosting-fallback role="status">Live-Angebote werden geladen …</p><noscript>Aktiviere JavaScript für Live-Pakete und Buchung.</noscript></div>
      </div>
    </div>
  </section>

  <section class="jx-shop-band jx-customer-hosting-info" aria-labelledby="hosting-details">
    <h2 id="hosting-details">Welches Hosting passt zu mir?</h2>
    <nav class="jx-shop-index" aria-label="Hosting-Anwendungsfälle">
      <a href="#hosting">Website veröffentlichen</a><a href="#games">Minecraft spielen</a><a href="#bot-hosting">Bot betreiben</a><a href="#container">App betreiben</a><a href="#vps">Linux selbst verwalten</a>
    </nav>
    <details><summary>NAT-VPS oder Root-VPS?</summary><p>Beide Kategorien bieten Linux mit Root-Zugriff. Der NAT-VPS wird als Einstieg mit geteilter IPv4 und zugewiesenen Ports angeboten. Auch beim Root-VPS ist keine eigene öffentliche IPv4 zugesagt. Entscheide anhand der Einstellungen und Netzwerkangaben des konkreten Tarifs – nicht anhand des Namens allein.</p></details>
    <details><summary>Betrieb, Zugang und Datensicherung</summary><p>JARVIS stellt den gebuchten Dienst bereit. Eigene Anwendungen und Inhalte betreust du beim Self-Service selbst. Prüfe vor der Buchung Zugang, Ports und Ressourcen für dein Vorhaben. Kläre benötigte Sicherungen, Wiederherstellung und Betreuung vor dem Kauf über die <a href="/kundenhilfe/">Kundenhilfe</a>. Eine nicht ausdrücklich vereinbarte Sicherung solltest du nicht voraussetzen.</p></details>
    <details><summary>Start, Laufzeit und Hilfe</summary><p>Der Shop zeigt die aktuelle Buchbarkeit, den Preis für den ersten Monat und den Folgepreis. Wenn du vorab klären willst, wie die Einrichtung für dein Vorhaben läuft, <a href="/kontakt/">schreib uns</a>. Kunden finden Hilfe unter <a href="/kundenhilfe/">Kundenhilfe</a>.</p></details>
  </section>

  <details id="ssh-guide" class="jx-ssh-guide jx-shop-band" tabindex="-1" aria-labelledby="ssh-guide-title">
    <p class="jx-shop-kicker">Hilfe zur Buchung</p>
    <summary id="ssh-guide-title">SSH-Schlüssel in 1 Minute erstellen</summary>
    <p class="jx-section-copy">Mit einem öffentlichen SSH-Schlüssel (.pub) kannst du dich auf deinem Bot oder Server anmelden, ohne ein Serverpasswort einzugeben.</p>
    <p class="jx-ssh-warning"><strong>Nur den Inhalt der .pub-Datei einfügen. Die Datei ohne .pub ist dein privater Schlüssel. Teile sie niemals.</strong></p>
    <p>Öffne das Terminal oder PowerShell. Wenn du schon einen passenden Schlüssel hast, verwende seine .pub-Datei. Sonst starte den ersten Befehl, bestätige den Speicherort mit Enter und wähle eine Passphrase. Eine vorhandene Datei nicht überschreiben. Kopiere danach die Ausgabe des zweiten Befehls in den Shop.</p>
    <div class="jx-ssh-platforms">
      <div class="jx-ssh-platform">
        <h3>Linux / macOS</h3>
        <pre><code>ssh-keygen -t ed25519
cat ~/.ssh/id_ed25519.pub</code></pre>
      </div>
      <div class="jx-ssh-platform">
        <h3>Windows PowerShell</h3>
        <pre><code>ssh-keygen -t ed25519
type $env:USERPROFILE\\.ssh\\id_ed25519.pub</code></pre>
      </div>
    </div>
    <p class="jx-ssh-mobile">Nur am Handy? Erstelle dein Konto jetzt und setze die Buchung später am Computer fort. Der öffentliche Schlüssel ist vor der Zahlung erforderlich.</p>
  </details>

  <section id="leistungen" class="jx-shop-band" aria-labelledby="work-heading">
    <div class="jx-section-head">
      <div><p class="jx-shop-kicker">Auf Anfrage</p><h2 id="work-heading">Projekte &amp; persönliche Hilfe</h2></div>
    </div>
    <p class="jx-section-copy">Von Website und Bot bis zur lokalen IT-Hilfe: Du bekommst Umfang und Preis vor dem Auftrag schriftlich. Zum Start gibt es 50 % auf eigene Leistungen wie unten gezeigt. Material, Anfahrt und externe Gebühren sind ausgenommen.</p>
    <nav class="jx-shop-index" aria-label="Dienstleistungen">
      <a href="#web">Websites</a>
      <a href="#pflege">Pflege &amp; Umzug</a>
      <a href="#bot-dev">Bots</a>
      <a href="#local-it">IT-Hilfe</a>
      <a href="#linux">Skripte &amp; Automation</a>
      <a href="#smart">Smart Home</a>
    </nav>
    <div class="jx-offer-grid">
      <!-- launch-services -->
    </div>
  </section>

  <aside class="jx-shop-merch">
    <div><p class="jx-shop-kicker">Merch</p><h2>CORE SERIES 01</h2><p>T-Shirts und Hoodies findest du im separaten Merch-Shop.</p></div>
    <a class="button button-ghost" href="/merch/">Zum Merch-Shop</a>
  </aside>

  <nav class="jx-contract-links" aria-label="Hosting-Verträge">
    <a href="/hosting-kuendigen/">Verträge hier kündigen</a>
    <a href="/hosting-widerruf/">Vertrag widerrufen</a>
  </nav>
</main>
<footer class="site-footer section-shell">
  <div class="footer-brand"><b>JARVIS SYSTEM</b></div>
  <nav aria-label="Seitenlinks">
    <a href="/solutions/">Alle Leistungen</a> · <a href="/merch/">Merch</a> ·
    <a href="/en/shop/">English</a> · <a href="/legal/">Impressum &amp; Datenschutz</a>
  </nav>
</footer>
`;export{e as default};