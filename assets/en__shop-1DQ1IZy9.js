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
        <a href="/en/hosting-account/">Customer dashboard <span aria-hidden="true">↗</span></a>
      </div>
    </header>
    <div class="jx-shop-market">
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
    <details><summary>NAT VPS or Root VPS?</summary><dl><dt>NAT VPS</dt><dd>A Linux VM with root access, shared public IPv4 and assigned ports.</dd><dt>Root VPS</dt><dd>Also a separate Linux VM with root access. A dedicated public IPv4, dedicated CPU cores or a larger public port range are not promised. Choose the lower-priced NAT VPS if its network access meets your needs.</dd></dl><p>Both ranges use Debian 13 and have the same resources by size: S has 2 vCPUs, 2 GiB RAM and 24 GiB of storage; M has 4 vCPUs, 4 GiB RAM and 40 GiB of storage. Both use assigned ports on a shared IPv4 address. See the price on the live plan; the higher Root VPS price does not promise additional resources.</p></details>
    <details><summary>Access and backups</summary><p>Webspace is for publishing over HTTPS and uploading over SFTP. Minecraft Java uses a game address; apps, bots and VPS are managed using the access method for the plan. With self-service hosting, you manage your own content and applications. Automatic backups of your content, files or server data are not included in self-service plans. Keep a copy of important data outside your hosting plan. Backup or recovery is available only by separate agreement.</p></details>
    <details><summary>Billing, cancellation and support</summary><p>The live plan shows the first month and the recurring monthly price. Check the applicable terms before completing your order. Existing contracts: <a href="https://jarvisserver.org/en/hosting-cancellation/">Submit cancellation</a> · <a href="https://jarvisserver.org/en/hosting-withdrawal/">Submit withdrawal</a> · <a href="/en/customer-help/">Customer help and status</a>.</p></details>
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
    <a href="/en/customer-help/">Hosting customer help</a>
    <a href="/en/legal/#hosting-vertraege">Provider and contract information</a>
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