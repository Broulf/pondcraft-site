# Editing Pondcraft

Open `index.html` in a browser. Edit any page in your editor, save, and refresh. There is no build step. Keep the HTML files, `assets/`, `images/`, `style.css`, `site.js`, `wiki.css` and `wiki.js` together when uploading.

## Where to edit

| Change | File | Find |
| --- | --- | --- |
| Logo, homepage title and welcome illustration | images/ | pondcraft-minimal.png, Pondcraft_A.svg and pond.svg |
| Welcome text and screenshots | index.html | Welcome banner, Server features, Community |
| Discord invite | index.html and wiki.html | discord.gg/ (update the homepage and wiki support links, then run sync.py) |
| Server addresses and ports | index.html | BEGIN connection |
| Navigation and copyright | index.html | BEGIN header and BEGIN footer |
| News posts | news.html | BEGIN news |
| Rules | rules.html | section class="item" |
| Wiki guides and FAQs | wiki.html | guide-group and details |
| Voting links | vote.html | example.com/vote |
| Application form | apply.html | example.com/apply |
| Store link and products | store.html | example.com/store and BEGIN products |
| Colors, spacing and fonts | style.css | Theme colors and Typography |

## Add a link or image

Examples inside HTML comments are inactive. Remove the surrounding `<!--` and `-->`, replace the example address, and delete the old availability message. For voting, duplicate the entire link for each site.

Put photos in `images/`. Replace the image tag inside the appropriate `.art` block. Keep the outer div and describe the actual picture in the alt text.

```html
<div class="art">
  <img src="images/spawn.webp" alt="The bridge at Pondcraft spawn">
</div>
```

Other formats work too. Match the file name, capitalization and extension exactly. The cards crop photos to fit.

For server addresses, keep each address inside its own `<code>` tag. Omit the default Java port. Write the Bedrock port outside the tag. Copy buttons appear automatically.

## Repeated sections

Edit the source file listed above first. Keep the BEGIN and END comments. Run `python sync.py` in this folder to copy the header and footer (including Discord) to all pages, connection details to the wiki, and news and products to the homepage. This replaces edits inside destination blocks. Without Python, copy the matching blocks manually, keeping aria-current="page" on the current navigation links.

Duplicate a complete `<details>…</details>` block for a new post or guide. Duplicate a complete item section for a new rule. The numbers update automatically. For another product, duplicate a complete Bootstrap column inside the products row.

## Wiki guides

Each `.guide-group` section has a heading and one `<details>` block per guide. Give each guide a unique ID so a link such as `wiki.html#lands` can open it directly. Keep the plugin name first in the summary and put the short description in a span. The topic buttons, counts and search results in `wiki.js` come from these sections. The guides also work without JavaScript.

Keep the IDs `connecting`, `java` and `bedrock` for the Play panel’s connection link. Check commands against the server’s installed versions and permissions when updating plugin guides. The references for Essentials, Quests, VeinMiner and Voicechat use EssentialsX, LeonardoBishop’s Quests, Choco’s VeinMiner and Simple Voice Chat respectively.

The Bootstrap grid is bundled locally. Edit the theme in `style.css` and wiki layout in `wiki.css`. The small `site.js` file handles the collapsible menu, news search and copy buttons.
