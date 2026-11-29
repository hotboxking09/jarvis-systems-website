var e=`<a class="skip-link" href="#main">Skip to content</a>
<main id="main" class="section-shell jx-service-shop" data-shop-service-overview>
  <section id="pakete" class="jx-shop-band jx-booking-first" aria-labelledby="package-heading">
    <header class="jx-shop-hero">
      <div class="jx-shop-intro">
        <p class="jx-shop-kicker">JARVIS SYSTEM / SHOP</p>
        <h1 id="package-heading">Hosting &amp; self-service</h1>
        <p>Book a plan and manage it in your customer account.</p>
      </div>
      <div class="jx-shop-hero-links">
        <span class="jx-availability jx-booking-preview">Bookings not open yet</span>
        <span class="jx-availability jx-booking-paused">Booking temporarily paused</span>
        <span class="jx-availability jx-booking-live">Available to book</span>
        <a href="/en/hosting-account/">Customer dashboard <span aria-hidden="true">↗</span></a>
      </div>
    </header>
    <div class="jx-shop-market">
      <p class="jx-shop-deal jx-booking-live">50% off your first month of hosting. The regular monthly price is shown on each plan.</p>
      <p class="jx-section-copy jx-booking-preview">Browse our plans. You can create an account now, but bookings aren’t open yet.</p>
      <div class="jx-hosting-grid jx-booking-preview" data-launch-preview>
        <!-- launch-hosting -->
      </div>
      <div id="account" class="jx-booking-account-anchor">
        <div data-hosting-slot="en"><p class="jhc-market-state" data-hosting-fallback role="status">Loading live plans…</p><noscript>Enable JavaScript to see live plans and book.</noscript></div>
      </div>
    </div>
  </section>

  <section class="jx-shop-band jx-customer-hosting-info" aria-labelledby="hosting-details">
    <h2 id="hosting-details">Which plan fits my project?</h2>
    <nav class="jx-shop-index" aria-label="Hosting use cases">
      <a href="#hosting">Publish a website</a><a href="#games">Play Minecraft</a><a href="#bot-hosting">Run a bot</a><a href="#container">Run an app</a><a href="#vps">Manage Linux myself</a>
    </nav>
    <details><summary>NAT VPS or Root VPS?</summary><p>Both offer Linux with root access. NAT VPS is the entry option with shared IPv4 and assigned ports. Root VPS does not promise a dedicated public IPv4 address either. Check the selected plan’s OS and network details rather than relying on its name.</p></details>
    <details><summary>Operation, access and backups</summary><p>JARVIS provides the booked service. With self-service hosting, you manage your own applications and content. Check access, ports and resources for your project. If you need backups, recovery or managed support, ask <a href="/en/customer-help/">customer help</a> before buying. Don’t assume backups are included unless expressly agreed.</p></details>
    <details><summary>Getting started, billing and help</summary><p>The shop shows current availability, the first-month price and the renewal price. <a href="/en/contact/">Contact us</a> if you need to check setup requirements. Existing customers can use <a href="/en/customer-help/">customer help</a>.</p></details>
  </section>

  <details id="ssh-guide" class="jx-ssh-guide jx-shop-band" tabindex="-1" aria-labelledby="ssh-guide-title">
    <p class="jx-shop-kicker">Booking help</p>
    <summary id="ssh-guide-title">Set up your SSH key in one minute</summary>
    <p class="jx-section-copy">A public SSH key (.pub) lets you sign in to your bot or server without entering a server password.</p>
    <p class="jx-ssh-warning"><strong>Paste only the contents of the .pub file. The file without .pub is your private key. Never share it.</strong></p>
    <p>Open Terminal or PowerShell. If you already have a compatible key, use its .pub file. Otherwise, run the first command, press Enter to confirm the location, and choose a passphrase. Don’t overwrite an existing key. Copy the output of the second command into the shop.</p>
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
    <p class="jx-ssh-mobile">Only have your phone? Create an account now and finish booking later on a computer. You need the public key before you pay.</p>
  </details>

  <section id="leistungen" class="jx-shop-band" aria-labelledby="work-heading">
    <div class="jx-section-head">
      <div><p class="jx-shop-kicker">On request</p><h2 id="work-heading">Projects &amp; personal help</h2></div>
    </div>
    <p class="jx-section-copy">From websites and bots to local IT help, we’ll confirm scope and price in writing before you order. Our launch offer is 50% off our own services as shown below. Materials, travel and third-party fees are excluded.</p>
    <nav class="jx-shop-index" aria-label="Services">
      <a href="#web">Websites</a>
      <a href="#pflege">Care &amp; migration</a>
      <a href="#bot-dev">Bots</a>
      <a href="#local-it">IT help</a>
      <a href="#linux">Scripts &amp; automation</a>
      <a href="#smart">Smart home</a>
    </nav>
    <div class="jx-offer-grid">
      <!-- launch-services -->
    </div>
  </section>

  <aside class="jx-shop-merch">
    <div><p class="jx-shop-kicker">Merch</p><h2>CORE SERIES 01</h2><p>Find our T-shirts and hoodies in the separate merch store.</p></div>
    <a class="button button-ghost" href="/en/merch/">Explore merch</a>
  </aside>

  <nav class="jx-contract-links" aria-label="Hosting contracts">
    <a href="/en/hosting-cancellation/">Cancel contracts here</a>
    <a href="/en/hosting-withdrawal/">Withdraw from a contract</a>
  </nav>
</main>
<footer class="site-footer section-shell">
  <div class="footer-brand"><b>JARVIS SYSTEM</b></div>
  <nav aria-label="Page links">
    <a href="/en/solutions/">All services</a> · <a href="/en/merch/">Merch</a> ·
    <a href="/shop/">Deutsch</a> · <a href="/en/legal/">Legal &amp; privacy</a>
  </nav>
</footer>
`;export{e as default};