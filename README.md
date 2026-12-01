# Natural Foods ordering site: review copy

A clickable, offline copy of the customer ordering site (naturalfoods.archarina.com/ecomm) for the owner to review.

**How to use**
1. Unzip, then double-click `index.html` (Chrome, Edge or Safari). No internet is needed, except for product photos.
2. Sign in with anything. Any email and password work.
3. Click through the pages. On each page, open the orange **Feedback** tab on the right and mark each item **Keep**, **Change** or **Fix**, with notes. Add your own items at the bottom.
4. Open `review.html` to see every page's items at once. Then click **Export change list** (.md or .csv) and send the file to Athena.

**Comment on any part of a page**
1. Open the **Feedback** tab and switch on **Comment on page**. An orange border shows that clicks are being captured; the page's own buttons and links won't do anything while it's on.
2. Click the thing you want changed (a button, a product card, a heading...). It gets circled and a comment box opens. Type the change and click **Save**. Use **Wider** to pick the surrounding box instead.
3. Saved comments show as numbered orange pins. Click a pin to edit or delete it. Press **Esc** or **Done** to stop capturing.
4. All comments are listed in the Feedback tab, grouped by page, and are included in every export (.md, .csv, .json).

**What matches the real site**
- It's built from the real signed-in pages (their HTML as the browser shows it, including hidden windows, menus and tooltips) and their own style sheets, so the layout, icons, fonts, colors, hover effects and dark mode are the same.
- The header works like the real one: bar code scanner window, bell with Notification panel, cart panel with CHECKOUT, account menu with Logout, moon/sun dark mode (remembered across pages), and the ☰ menu sliding in from the right (My Profile, Orders, Wishlist, Shop, Sign Out).
- Products: grid and table views (remembered), Sort By, Show 10/25/50/100, paging, search, special categories and categories, hearts, Add to Cart turning into a −/+ stepper. Product detail, Product Guide (wishlist), checkout, Orders with View and Track windows and Reorder, My Account and Contact Us all work.

**Good to know**
- Product names, numbers and photos are the real catalog's. The store, orders, prices and stock are made-up sample data. Nothing you click orders, saves or sends anything. Your cart and answers stay in this browser only.
- Home and 'view online store' send you to the login page, as on the real site. Problems on the real site are copied on purpose (for example the '##' product numbers, the mobile-menu Discount error page, Manage Profile, footer links) so you can mark them.
- The copy shows only what the real site has. Our suggested changes (for example a cutoff countdown) are items in each page's Feedback tab and in `CHANGE-LIST.md`, not on the pages.
- Product photos load straight from the live image server (naturalfoodsapi.archarina.com:8444). If a photo can't load, a drawn carton shows instead. Some products' categories are our guess.
- The Contact Us map is the same Google Maps embed as the real page (needs internet).
- Not copied: the checkout step after Proceed To Buy and the Manage Profile page (they weren't part of the capture). Proceed To Buy places a sample order instead.
- `CHANGE-LIST.md` / `CHANGE-LIST.docx` is our starter list for bMobile. The owner's export adds to it.
