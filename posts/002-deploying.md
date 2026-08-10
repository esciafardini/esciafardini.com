On the process of getting this page live on internet!

## Specifications

```
"What is your website and what does it do?"
-A. Schwarzenegger
```
- A static webpage (no database)
- All javascript dependencies load from external URLs (no npm needed)
- Vanilla Javascript when possible (no React.js)
- Github pages for deployment (free, simple)
- Domain name: `esciafardini.com` (via Cloudflare)
- Renders markdown files via fetch()

## Buying The Domain Name
I use Cloudflare for purchasing domain names because they don't bait & switch you with a higher price after one year of use (for *now*).

## Steps To Getting This Page Live
```
"If I did it..."
-O.J. Sampson
```

Perhaps it is a futile exercise to document the steps to getting this website deployed - but this *really* happened!!!!

1. Create a Github repository & push my work to it
2. From Github project settings → `Pages`
3. Set `main` branch for deployment

Behold! The page just works at `esciafardini.github.io/esciafardini.com` 

Wow. Simple. Okay.

Next step: point my `esciafardini.com` domain to `esciafardini.github.io/esciafardini.com`

At this stage, I saw a warning on github:
```markdown
Make sure you add your custom domain to your GitHub Pages site BEFORE configuring your custom domain with your DNS provider.
```

Okay...

4. Add my custom domain name `esciafardini.com` to Github Pages

![ERROR](posts/images/002-github-error.png)

Oh, what is this?

GitHub ran a DNS check on `esciafardini.com` and said "No!!! This domain does not resolve to one of our servers. Fix it or continue to FAIL."

Adding the domain name did have a side effect - there is now a CNAME file in the GitHub repo. Interesting...

5. Consult these docs: [Managing A Custom Domain for Github Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

Okay, it looks like I have to configure A and CNAME records in Cloudflare. GitHub's `A` addresses are provided in the documentation linked above. Also need a www CNAME for the website. These can be added to my Cloudflare account.

6. Configure `A` and `CNAME` records in Cloudflare

![Cloudflare DNS](posts/images/002-cloudflare-dns-settings.png)

Each DNS record is set to "DNS Only" (not Proxy). This means our domain URL points to Github's server (this should address the error we ran into earlier).

And it's alive!

![SUCCESS](posts/images/002-github-success.png)

DNS is configured such that `esciafardini.com` maps to GitHub Pages servers. It works!!!!

After about 5 minutes, the TLS certificate was provisioned. I was able to "Enforce HTTPS" and so this webpage will only be served via HTTPS.

## In Summary

I added the domain `esciafardini.com` to GitHub first (just like they told me to) but the DNS check failed. The CNAME was claimed on Github's end, but no records were configured yet in Cloudflare. Next, I added the `A` and the `CNAME` records in Cloudflare and everything fell into place.

## Questions, Answers

1. What is a DNS record?
```markdown
DNS records are instructions on DNS servers. They specify how a domain will work. IP Address information is part of the record.
```
2. What does @ mean when setting a DNS record?
```markdown
@ refers to the domain: esciafardini.com
```
3. What are `A` and `CNAME` records?
```markdown
A record specifies "This domain name maps to this IP Address".
We are mapping esciafardini.com to GitHub's server IP addresses.

CNAME (www) record specifies esciafardini.com is another name for esciafardini.github.io - so look that up instead.
```
4. Why are we using DNS-only instead of Proxy in Cloudflare?
```markdown
This way, Cloudflare answers the DNS lookup with GitHub IP addresses. We are using GitHub's servers. We do not want to use Cloudflare's servers.
```
5. What is TLS certificate provisioning?
```markdown
GitHub automatically requests and installs a TLS certificate (required for HTTPS).
```
6. What is Github doing when it does its DNS check?
```markdown
This step ensures that the domain has A addresses pointing to GitHub's servers.
```
7. Why does serving markdown files "just work" via Github Pages?
```markdown
GitHub Pages provides a static server so it's able to handle the fetch requests for the MD files without issue.
```
