# Natural Foods ordering site: review copy

A clickable, offline copy of the customer ordering site (naturalfoods.archarina.com/ecomm) for the owner to review.

**How to use**
1. Unzip, then double-click `index.html` (Chrome, Edge or Safari). No internet is needed, except for product photos.
2. Sign in with anything. Any email and password work.
3. Click through the pages. Open the orange **Feedback** tab on the right to comment on any part of a page (below), or type a note about the page.
4. When you're done, click **Submit feedback** in the Feedback tab (or on `review.html`, which shows every page's comments at once). See "Sending your feedback" below.

**Comment on any part of a page**
1. Open the **Feedback** tab and switch on **Comment on page**. An orange border shows that clicks are being captured; the page's own buttons and links won't do anything while it's on.
2. Click the thing you want changed (a button, a product card, a heading...). It gets circled and a comment box opens. Type the change and click **Save**. Use **Wider** to pick the surrounding box instead.
3. Saved comments show as numbered orange pins. Click a pin to edit or delete it. Press **Esc** or **Done** to stop capturing.
4. The Feedback tab lists only your own comments and notes, grouped by page. Hover one to outline its element on the page (comments from another page have an **Open page** link that takes you there and shows it).

**Our suggestions (preview, keep or delete)**
- Under **Suggestions** in the Feedback tab are changes we'd suggest that you can see on the page. They're all off at first, so the pages look exactly like the real site.
- Switch on **Preview** to try one (it stays on as you move between pages, until you switch it off). Hover a suggestion that's on to outline what it changes.
- Click **Delete** on any you don't want. **Restore deleted suggestions** brings them back.
**Errors found**
- Below Suggestions is the list of problems we found on the live site (broken links, inconsistencies, typos, and security and privacy issues, described without any secret details). Hover one to outline it on the page where there is something to see.
- **Delete** any you don't want sent to bMobile; **Restore deleted errors** brings them back. The errors you keep go into Submit and the exports.

- Suggestions that can't be shown on a page (security fixes, invoices, questions about the order cutoff) are only in `CHANGE-LIST.md`.

**Sending your feedback**
- **Submit feedback** opens a new GitHub issue in the review project with your comments, notes and kept suggestions already filled in. Press **Submit new issue** there. It's free but needs a GitHub account, and the issue is public, so don't put passwords or private details in comments.
- It also downloads the full list for bMobile: `nfi-feedback-<date>.html` (each comment with its page, the element, a small screenshot of it, and your words, plus the suggestions you kept; it opens in Word or prints to PDF) and the same list as `.md`. Drag the `.md` into the GitHub issue, or email the files to Athena if you'd rather not use GitHub.
- If there's a lot of feedback, the issue text is shortened and points to the attached file.
- Screenshots are taken in your browser when you save a comment. Nothing is uploaded until you press Submit on GitHub.

**What matches the real site**
- It's built from the real signed-in pages (their HTML as the browser shows it, including hidden windows, menus and tooltips) and their own style sheets, so the layout, icons, fonts, colors, hover effects and dark mode are the same.
- The header works like the real one: bar code scanner window, bell with Notification panel, cart panel with CHECKOUT, account menu with Logout, moon/sun dark mode (remembered across pages), and the ☰ menu sliding in from the right (My Profile, Orders, Wishlist, Shop, Sign Out).
- Products: grid and table views (remembered), Sort By, Show 10/25/50/100, paging, search, special categories and categories, hearts, and one cart control per product that works like Amazon's: Add to Cart, then an inline stepper in its place (trash at 1, − above 1, the quantity, +). Product detail, Product Guide (wishlist), checkout, Orders with View and Track windows and Reorder, My Account and Contact Us all work.

**Good to know**
- The data is the live site's, as captured on 11/30/2026 signed in as NJ NEW ERA: the 68 products with their prices (59 after the owner's 12/30/2026 removals: Land O'Lakes, Nellie's, Eggland's Best Organic / Cage Free / Hard Cook, Pete & Gerry's Organic LG 6pk, Sunshine Farms Hard Boiled 2pk), stock, photos and categories, the 3-item wishlist, the empty cart, and order 156642 (View and Track windows). Nothing you click orders, saves or sends anything. Your cart and comments stay in this browser only.
- Not in the capture, so left empty rather than made up: which products are New / Best Sellers / On Special / Seasonal (those lists show nothing), the item number and short code of products other than the three wishlisted ones (blank if you add another to the wishlist), any order lines past the four the View window showed (it lists Sub Total $302.10; the four visible lines add to $242.25), and the pages of products that aren't in a category.
- Home and 'view online store' send you to the login page, as on the real site. Problems on the real site are copied on purpose (for example the '##' product numbers, the mobile-menu Discount error page, Manage Profile, footer links) so you can mark them.
- The copy shows only what the real site has, word for word, including the order cutoff text. Our suggestions only appear when you preview them.
- Product photos load straight from the live image server (naturalfoodsapi.archarina.com:8444). The owner confirmed they show on her side. If a photo can't load, a drawn carton shows instead.
- The Contact Us map is the same Google Maps embed as the real page (needs internet).
- Not copied: the checkout step after Proceed To Buy and the Manage Profile page (they weren't part of the capture). Proceed To Buy says the next step wasn't captured and places nothing.
- `CHANGE-LIST.md` / `CHANGE-LIST.docx` is our starter list for bMobile. The owner's export adds to it.
