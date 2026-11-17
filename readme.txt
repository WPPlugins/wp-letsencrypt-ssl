=== WP Encryption: One Click SSL / HTTPS, Free SSL certificate & HTTPS redirect ===
Contributors: gowebsmarty, gwsharsha
Tags: ssl, https, https redirect, ssl certificate, force https
Requires at least: 5.4
License: GPL3
Tested up to: 7.1
Requires PHP: 7.0
Stable tag: 8.0.0.1

Lifetime SSL solution - Free SSL certificate & HTTPS redirect, force HTTPS, fix insecure site / SSL errors, security headers.

== Description ==

HTTPS Secure your WordPress site with SSL certificate provided by [Let's Encrypt®](https://letsencrypt.com) and force HTTPS / SSL sitewide, check your SSL score, fix insecure content & mixed content issues easily. Enable HTTPS secure padlock on your site within minutes.

### 5M+ SSL certificates generated - Switch to HTTPS easily ###

[WP Encryption](https://wpencryption.com/?utm_source=wordpress&utm_medium=description&utm_campaign=wpencryption) plugin registers your site, verifies your domain, generates SSL certificate for your site in simple mouse clicks without the need of any technical knowledge. A typical SSL installation without WP Encryption would require you to generate CSR, prove domain ownership, provide your bussiness data and deal with many more technical tasks!.

== PRO FEATURES WORTH UPGRADING ==

https://youtu.be/jrkFwFH7r6o

* Automatic domain verification
* Automatic SSL certificate installation
* Automatic SSL renewal (Auto renews SSL certificate 30 days prior to expiry date)
* Wildcard SSL support - Install Wildcard SSL certificate for your primary domain that covers ALL sub-domains. Automatic DNS based domain verification for Wildcard SSL installation (DNS should be managed by cPanel or Godaddy)
* Multisite + Mapped domains support - Supports SSL installation for mapped domains
* Advanced security headers & SSL monitoring
* Top notch one to one priority support - Live Chat, Email, Premium Support Forum
* SSL installation help for non-cPanel sites
* Login security via passkeys (powered by WebAuthn) - No passwords. No brute force. Log in with passkeys protected by your browser or password manager — fast, secure, and frictionless.
* Automated daily vulnerability scanning & reporting.
* Automated daily malware & integrity scan
* Instant notification for threats & security issues

[BUY PREMIUM VERSION](https://wpencryption.com/?utm_source=wordpress&utm_medium=premiumfeatures&utm_campaign=wpencryption)

== FREE SSL PLUGIN FEATURES ==

https://youtu.be/aKvvVlAlZ14

* Unlock every premium feature other plugins charge for — absolutely Free.
* Verify domain ownership and generate free SSL certificate
* Secure webmail and email with HTTPS
* Download generated SSL certificate, key and Intermediate certificate files
* Force HTTPS / Enable HTTPS with 301 htaccess redirection sitewide in one click
* HTTPS redirection includes redirect loop fix for Cloudflare, StackPath, Load balancers and reverse proxies.
* SSL Health page - Track your SSL score and control various SSL & Security features like HSTS strict transport security Header, HttpOnly secure cookies, etc,.
* Enable important security headers including X-XSS-Protection, X-Content-Type-Options, Referrer-Policy
* Enable mixed content / insecure content fixer
* SSL monitoring & Automatic email notification prior to SSL certificate expiration
* Advanced security features - stop user enumeration, disable file editing, hide login error, hide wp version and much more
* Security score & security scanners including malware & integrity scanner, vulnerability scanner.

(Optional) Running WordPress on a specialized VPS/Dedicated server without cPanel? You can download the generated SSL certificate files easily via "Download SSL Certificates" page and install it on your server by modifying server config file via SSH access as explained in our [DOCS](https://wpencryption.com/docs/). 

== (7.8.6.0) PASSKEY LOGIN SECURITY ==

Introducing 'Login Security - Passkeys' page - Enable passwordless biometric login powered by WebAuthn. Register secure passkey via profile page and enjoy seamless login experience without the need of remembering any password.

== (7.8.0) NEW ADVANCED SECURITY PAGE WITH INTEGRITY SCAN & MALWARE SCAN ==

Discover the brand-new 'Advanced Security & Scanner' page — your command center for the most powerful protection your WordPress site has ever seen. Run malware and integrity scans to detect modified, additional, or suspicious files in your installation. Stay ahead of threats and keep your security score at its peak.

== ADVANCED HTTPS SECURITY HEADERS ==

Safeguard your site from cross-site scripting attacks, clickjacking, MIME sniffing attacks.

* Enable HTTPS Strict Transport Security Header to avoid request protocol downgrading
* Disable directory listing to avoid directory traversing
* Enable X-XSS protection, secure cookies, X-Content-Type-Options to avoid cross site scripting and MIME sniffing

== Force HTTPS with 301 redirect ==

One click enable HTTP to HTTPS redirection via FORCE HTTPS page if you already have valid SSL certificate installed on site. We highly recommend using Force HTTPS via htaccess method to enable server level faster redirection, use Force HTTPS via WordPress method only if you are using Cloudflare or other reverse proxies. Also, make sure to enable important security headers and implement advanced SSL features from the SSL Health page.

== Switch to HTTPS in seconds ==

* Secure HTTPS browser padlock in minutes.

* Free domain validated (DV) SSL certificates are provided by Let's Encrypt (A non profit Global certificate Authority).

* SSL encryption ensures protection against man-in-middle attacks by securely encrypting the data transfer between client and your server.

== Optimized for Cloudflare and Reverse Proxies ==
* Forcing HTTPS using the .htaccess method prevents redirect loops when your site is behind Cloudflare.

* Compatible with reverse proxies and load balancers — avoids redirection conflicts.

== Top Reasons Your WordPress Site Needs an SSL Certificate ==
1. SEO Benefit: Major search engines like Google ranks SSL enabled sites higher compared to non SSL sites. Thus bringing more organic traffic for your site.

2. Data Encryption: Data transmission between server and visitor are securely encrypted on a SSL site thus avoiding any data hijacks in-between the transmission(Ex: personal information, credit card information).

3. Trust: Google chrome shows non-SSL sites as 'insecure', bringing a feel of insecurity in website visitors.

4. Authentic: HTTPS green padlock represents symbol of trust, authenticity and security.

= REQUIREMENTS =
Linux hosting, OpenSSL, CURL, allow_url_fopen should be enabled.

= Translations =

Many thanks to the generous efforts of our translators.

If you would like to translate plugin to your language, [Feel free to sign up and start translating!](https://translate.wordpress.org/projects/wp-plugins/wp-letsencrypt-ssl/)

== LOVE WP ENCRYPTION SSL PLUGIN? =

If you find this plugin useful, please leave a [positive review](https://wordpress.org/support/plugin/wp-letsencrypt-ssl/reviews/). Your reviews are our biggest motivation for further development of plugin.

== Installation ==	
1. Make a backup of your website and database
2. Download the plugin
3. Upload the plugin to the wp-content/plugins directory,
4. Go to “plugins” in your WordPress admin, then click activate.
5. You will now see WP Encryption option on your left navigation bar. Click on it and follow the step by step guide.

== Frequently Asked Questions ==

= Does installing the plugin will instantly turn my site https? =
Installing SSL certificate is a server side process and not as straight forward as installing a ready widget and using it instantly. You will have to follow some simple steps to install SSL for your WordPress site. Our plugin acts like a tool to generate and install SSL for your WordPress site. On FREE version of plugin - You should manually go through the SSL certificate installation process following the simple video tutorial. Whereas, the SSL certificates are easily generated by our plugin by running a simple SSL generation form.

= How to temporarily disable HTTPS redirect =
By adding below line of code to your wp-config.php file, All SSL enforcements like HSTS, Upgrade insecure requests, redirect to HTTPS, mixed content fixer will be disabled. Please check your .htaccess file for any other HTTPS enforcement related codes and remove it.

define("WPLE_DISABLE_HTTPS");

= I already have SSL certificate installed, how to activate HTTPS? =
If you already have SSL certificate installed, You can use WP Encryption plugin purely for HTTPS redirection & SSL enforcing purpose. All you need to do is enable "Force HTTPS" feature in this plugin.

= Secure webmail & email server with an SSL/TLS Certificate =
Starting from WP Encryption v5.4.8, you can now secure your webmail & incoming/outgoing email server [following this guide](https://wpencryption.com/secure-webmail-with-https/)

= How to install SSL for both www & non-www version of my domain? =
First of all, Please make sure you can access your site with and without www. Otherwise you will be not able to complete domain verification for both www & non-www together. If both are accessible, You will see **"Generate SSL for both www & non-www"** option on SSL install form. Otherwise, this option will be hidden.

= Unable to check "Generate SSL for both www & non-www domain"? =
Please make sure you can access your site with and without www. Otherwise you will be not able to complete domain verification for both www & non-www together. You can also force enable this checkbox by appending **includewww=1** to page url i.e., **/wp-admin/admin.php?page=wp_encryption&includewww=1**

= Images/Fonts not loading on HTTPS site after SSL certificate installation - Insecure Content / Mixed Content issue? =
Images on your site might be loading over http:// protocol, please enable "Force HTTPS via WordPress" feature of WP Encryption. If you have Elementor page builder installed, please go to Elementor > Tools > Replace URL and replace your http:// site url with https://. Make sure you have SSL certificates installed and browser padlock shows certificate as valid before forcing these https measures. If you have too many mixed content errors because of http:// resources loaded in your css, js or external links, We recommend using "Really Simple SSL" plugin along with WP Encryption.

= How do I renew SSL certificate =
You can click on STEP 1 in progress bar or Renew SSL button (which will be enabled during last 30 days of SSL expiry date) and follow the same initial process of SSL certificate generation to renew the certificates.

= Do you support Wildcard SSL? =
Wildcard SSL support is included with PRO version

= SSL Certificates renewed but new certs not showing in frontend =
This might happen for non cPanel sites, all you need to do is reboot the server instance once.

= How to revert back to HTTP in case of force HTTPS failure? =
Please follow the revert back instructions given in [support thread - Forced SSL via Htaccess](https://wordpress.org/support/topic/locked-out-after-force-ssl-via-htaccess-method/) and [support thread - Forced SSL via WordPress](https://wordpress.org/support/topic/locked-out-unable-to-access-site-after-forcing-https-2/) accordingly.

= I am getting some errors during SSL installation =
Feel free to open a ticket in this plugin support form and we will try our best to resolve your issue.

= Should I configure anything for auto renewal of SSL certificates to work after upgrading to PRO version? =
You don't need to configure anything. Once after you upgrade to PRO version and activate PRO plugin on your site, the auto renewal of SSL certificates will start working in background according to 60 days schedule i.e., 30 days prior to SSL certificate expiry date.

= Site with Elementor is showing insecure https padlock even if SSL certificate is installed = 
If your site built with Elementor is showing insecure https padlock even if SSL certificate is properly installed & valid, it could be due to insecure http:// assets being loaded in page builder blocks like image block. Please go to Elementor > Tools > Replace URL and replace http://yoursite.com with https://yoursite.com


== Disclaimer ==

Let’s Encrypt™ is a trademark of the Internet Security Research Group. All rights reserved.

WP Encryption uses SSLLabs API for SSL scan & detection. By using the plugin, you agree to terms & conditions of [SSLLabs](https://www.ssllabs.com/downloads/Qualys_SSL_Labs_Terms_of_Use.pdf)

By enabling the Vulnerability Scan feature, you agree to terms & conditions of [WPVulnerability Database API](https://vulnerability.wpsysadmin.com). The information provided by the information database comes from different sources that have been reviewed by third parties. There is no liability of any kind for the information.

Security is an important subject regarding SSL/TLS certificates, of course. It is obvious that your private key, stored on your web server, should never be accessible from the web. When the plugin created the keys directory for the first time, it will store a .htaccess file in this directory, denying all visitors. Always make sure yourself your keys aren't accessible from the web! We are in no way responsible if your private keys go public. If this does happen, the easiest solution is to check folder permissions on your server and make sure public access is forbidden for root folders. Next, create a new certificate.

== Screenshots ==
1. SSL Health and Security Headers
2. Generate and Install free SSL certificate while Agreeing to TOS
3. SSL certificate generation successful message
4. Malware scanner & Vulnerability scanner
5. Download/Copy generated SSL certificate & key
6. Force HTTPS via htaccess or WordPress method
7. Mixed Content Scanner to identify insecure contents on HTTPS site

== Changelog ==

= 8.0.0.1 =
* Fixed issue with case sensitive class name
* uninstall reasons updated
* composer updated

= 8.0.0.0 =
* In-Depth security analysis & several security improvements have been made
* Improved PHP8+ support and errors/warnings resolved along with TypeErrors
* Time sensitive code improvements with performance enhancements
* Passkeys improved and challenge expired issue resolved
* More concious download handling of cert, key and cabundle
* PRO: Much better cryptographic storage of credentials
* PRO: Kindly re-input your panel info and save if you are using any of login methods for automatic SSL installation or DNS verification
* Force HTTPS via WordPress improved for better handling of Cloudflare & Rever proxies.
* Improved variable check to avoid wsod
* Mixed content scanner improvements
* Removed unused psrlogging code
* PHP intelephense issues resolved
* Resolved an issue with HTTPS validation for non-cpanel sites

= 7.8.8.2 =
* Mixed content fixer desc & improvements
* 301 htacces redirect for Enable HTTPS Now button
* Security: added Capability check for domain verification continuation. Thanks to Louis Deconinck.
* Freemius SDK updated

= 7.8.8.1 =
* Fixed a php warning
* Fixed: Vulnerability results not retaining after reload
* Added header to SSL Health, Advanced Security pages

= 7.8.8.0 =
* Guided Tour
* PRO - dynamic notice

= 7.8.7.5 =
* Other plugins popup
* Certpanel

= 7.8.7.4 =
* Removed a section on SSL health
* Fixed issue when trying to disable last option in security settings
* Cron HTTP verification path fix for sub-directory sites

= 7.8.7.2 =
* Severity expansions & url correction for Site Health
* Daily Vulnerability scan - free
* Daily Malware scan - free
* re-thought security scoring
* Improved malware scanning
* SSL & Security summary dashboard widget can be enabled via SSL health
* Much improved plugin activation, ssl install performance

= 7.8.7.0 =
* php 8.4 support
* Moved freemius init to top
* removed an admin notice
* undefined variable fix

= 7.8.6.8 =
* Pki validation security improved - Applicable for PRO only

= 7.8.6.7 =
* Composer autoload update

= 7.8.6.6 =
* Freemius SDK update

= 7.8.6.5 =
* Removed admin notice

= 7.8.6.4 =
* WP Encryption Monitor
* Removed temporary cert logging 

= 7.8.6.3 =
* Full chain certificate generation
* Use full chain as default CA
* PRO - $host bug fix during renewal

= 7.8.6.2 =
* Composer improvements
* css improvements for wp 7.0
* composer minimum php 5.6

= 7.8.6.0 =
* Passkey registration and login
* Improved composer autoloading and class loadings
* Require files improved overall

= 7.8.5.16 =
* PRO - https file verification for re-located WP
* malware scanner checkboxes fixes
* tested upto 7.0

= 7.8.5.15 =
* show days left to expiry in SSL scan of SSL health page
* main nav updated

= 7.8.5.13 =
* PRO - SSL renewal improvements

= 7.8.5.11 =
* Composer autoload moved to main file
* Capability + nonce checks for restart & plan selection
* plugin check fixes

= 7.8.5.10 =
* Resolved issue with mixed content scanner
* removed checkout security page notice 

= 7.8.5.9 = 
* Freemius sdk updated
* Delete options upon plugin de-activation
* Next step after SSL installation success

= 7.8.5.8 =
* PRO - Intermediate CA support for Plesk SSL install
* Detect when Strict-Transport-Security header is already enabled
* Settings Saved animation
* CSS fixes

= 7.8.5.7 =
* PRO - license not active note in log during renewal
* PRO - DirectAdmin automatic SSL install
* Free - New security headers scanner
* cPanel, Plesk, DirectAdmin detection

= 7.8.5.6 =
* removed interests survey

= 7.8.5.5 =
* Cloudflare compatibility improvements

= 7.8.5.4 =
* Skipped ignored versions
* php warning fix
* security setting to disable X-Powered-By header
* login security page


= 7.8.5.1 =
* freemius hooks & custom css
* cherry picked commits

= 7.8.5.0 =
* React compatibility fix

= 7.8.4 =
* PRO - LicenseID missing issue fix for CERT PANEL
* PRO - Fixed SSL renewal issue for SSL installation via sub-directory site
* Include www checkbox issue resolved

= 7.8.2 =
* HTTPS setup wizard for free

= 7.8.1 =
* Free - admin notice to show new advanced security page
* Freemius sdk updated to 2.12.1

= 7.8.0 =
* New Advanced Security & Scanner page
* resolved issue with JS redirection
* security score
* htaccess based redirection for all servers
* re-organized SSL health & security headers v/s Advanced security features
* PRO - daily SSL scan if not exists

= 7.7.9 =
* resolved issue with .well-known htaccess
* readme updated
* various links corrected

= 7.7.5 =
* PRO - Improved DNS verification
* Added recommended drawer

= 7.7.2 =
* Premium only - WPLE_Security class fix

= 7.7.1 =
* le-security file path correction

= 7.7.0 =
* Freemius sdk update 2.9.0

= 7.6.1 =
* fixed php conflict btw free & pro version
* improved http challenge check
* PRO - plesk api error handling
* PRO - CA bundle fix for multisite mapped domain

= 7.6.0 =
* Improved daily SSL scan
* Improved SSL monitoring
* New Add-on

= 7.5.0 =
* Freemius sdk update to 2.7.4
* Legacy checkout

= 7.4.0 =
* Important - Leaf signature issue fix with dynamic CA bundle. Update immediately.

= 7.3.0 =
* Important - New R11 Intermediate CA added.

= 7.2.0 =
* ajax plugin activation error fix
* fixed issue with vulnerability scan setting not saving
* store last csr for premium install process
* re-check active ssl before showing short expiry & RF notice
* mixed content scanner result improved
* PRO - automatic SSL install for Plesk

= 7.1.0 =
* Free Version - Store SSL certificate & key in ssl/domain.com/ directory above web root to avoid public access in case htaccess is not supported
* Store keys as option if root dir access is restricted

= 7.0.0 =
* PRO - CERT PANEL improvements
* Free - New Vulnerability scanner & security page
* Security Headers enforcing via WP hook