# Brew Haven Coffee Website

A responsive, single page coffee shop website made with HTML5, CSS3, and vanilla JavaScript. It follows the six-section structure of the referenced tutorial: hero, about, menu, testimonials, gallery, and contact.

## Preview

1. Open this `coffee-website` folder in Visual Studio Code (`File → Open Folder…`).
2. Open `index.html` in a browser, or install the **Live Server** extension in VS Code, right-click `index.html`, and choose **Open with Live Server**.

No build step or package installation is needed. Google Fonts and the coffee photos load from the internet; all layout and interactions are local.

## Connect Stripe Payment Links

1. With a parent or guardian's help, create a Stripe account if needed and create a Payment Link for each menu item in the Stripe Dashboard.
2. Open `script.js` and paste each product's Stripe link into the matching blank value in `stripePaymentLinks` (for example, `espresso: 'https://buy.stripe.com/…'`).
3. Save and refresh the site. The matching **Order this** button will appear under each menu item and open Stripe's hosted checkout in a new tab.

Keep secret API keys out of this front-end project. Payment Links are hosted by Stripe, so this static site does not need secret keys or a server for this simple setup.

## Other interactions

- Responsive mobile navigation with Escape key support
- Smooth in-page navigation and reveal-on-scroll animations
- Clickable testimonial slider
- Contact form demo confirmation
- Reduced-motion support

The contact form is front-end only. Connect it to a form service or server to receive submissions.
