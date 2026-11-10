(function () {
  if (
    !window.tourguide ||
    !window.tourguide.TourGuideClient ||
    !document.querySelector("#wple-sslgen")
  ) {
    return;
  }

  const steps = [
    {
      content:
        "Enabling HTTPS for your site will require a valid SSL certificate installed on your server.",
      title: "Welcome👋",
      target: "#wple-sslgen",
      order: 1,
      group: "wple-onboarding",
    },
    {
      content:
        "If you don't have a valid SSL certificate installed, you can generate a free SSL certificate using below SSL Install form and install it on your hosting panel / server.",
      title: "🛠️ Generate SSL Certificate",
      target: "#wple-sslgen",
      order: 2,
      group: "wple-onboarding",
    },
    {
      content:
        "If you already have a valid SSL certificate installed, please go ahead and enable HTTP to HTTPS redirection via htaccess method.",
      title: "🔁 Force HTTPS Redirection",
      target: "li.wp_encryption_force_https",
      order: 3,
      group: "wple-onboarding",
    },
    {
      content:
        "Is your site still showing insecure content warning after enabling HTTPS? You can resolve mixed content issues using this feature.",
      title: "🔍 Resolve Insecure Content",
      target: "li.wp_encryption_mixed_scanner",
      order: 4,
      group: "wple-onboarding",
    },
    {
      content:
        "Once after enabling HTTPS, you can run SSL scan to check SSL expiry and enable important security headers without any coding knowledge from this page.",
      title: "🩺 SSL Health & Security Headers",
      target: "li.wp_encryption_ssl_health",
      order: 5,
      group: "wple-onboarding",
    },
    {
      content:
        "Enforce most crucial security features to safeguard your WordPress site from hackers and bots. You can enable security features like disable XML-RPC, disable PHP execution in uploads folder, disable directory listing, disable file editing and many more.",
      title: "🛡️ Advanced Security",
      target: "li.wp_encryption_security",
      order: 6,
      group: "wple-onboarding",
    },
    {
      content:
        "Enjoy passwordless login with passkeys, secured with WebAuthn standard. You can use your device's biometric authentication or security keys to log in to your WordPress site without a password & say goodbye to brute force attacks.",
      title: "🔑 Passkey Login",
      target: "li.wp_encryption_login_security",
      order: 7,
      group: "wple-onboarding",
    },
    {
      content:
        'Check out other awesome plugins from WP Encryption team:<br><br>1. <a href="https://wordpress.org/plugins/abilizen-ai-abilities/" target="_blank" rel="noopener noreferrer">AbiliZen</a> - Connect AI clients like Claude, ChatGPT, Codex, etc., with WordPress MCP and control which abilities are exposed to AI clients.<br><br>2. <a href="https://wordpress.org/plugins/inboxauth-email-authenticity/" target="_blank" rel="noopener noreferrer">InboxAuth</a> - Check who is sending fake emails from your domain and safeguard against email spoofing and phishing attacks.<br><br>3. <a href="https://wordpress.org/plugins/backup-bolt/" target="_blank" rel="noopener noreferrer">Backup Bolt</a> - One click backup and download your site to your local computer as zip file.',
      title: "🎁 BONUS",
      target: "li.wp_encryption_login_security",
      order: 8,
      group: "wple-onboarding",
    },
  ];

  const tourGuide = new window.tourguide.TourGuideClient({ steps: steps });

  document.querySelector("#wple-starttour").addEventListener("click", () => {
    tourGuide.start("wple-onboarding");
  });
})();
