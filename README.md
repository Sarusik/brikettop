# BriketTop

Statický web v HTML a CSS. Úvod je v `index.html`, fotogalerie v `galerie/index.html`.

## Místní náhled

V této složce spusťte `python3 -m http.server 8000 --bind 127.0.0.1` a otevřete `http://127.0.0.1:8000/`.

## Cloudflare Pages

1. Vložte obsah této složky do kořene GitHub repozitáře. Pro nasazení použijte soubory z balíčku `brikettop-web.zip`.
2. V Cloudflare Pages importujte repozitář. Nastavte produkční větev `main`, předvolbu bez frameworku, příkaz `exit 0` a výstupní složku `.`.
3. Ověřte web na adrese `*.pages.dev`. Potvrďte aktuálnost telefonu a šest kategorií nabídky.
4. Pokud máte přístup k doméně `brikettop.cz`, přidejte ji v nastavení vlastních domén projektu. Pro doménu bez `www` použijte DNS Cloudflare. Pokud doména obsluhuje e-mail, při změně DNS přeneste stávající poštovní záznamy.

[Statické HTML na Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) · [Vlastní doména](https://developers.cloudflare.com/pages/configuration/custom-domains/)

## Podklady

Dochované kategorie a fotografie pocházejí ze složky `wp-content/gallery/` v záloze. Fotografie jsou převedené do WebP. Texty a grafická podoba vznikly nově. Telefon je převzatý z veřejného profilu, který odkazuje na brikettop.cz. [Veřejný profil](https://campio.no/campsite/bezkempucz)
