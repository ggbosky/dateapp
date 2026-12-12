# 💌 Naše Rande – Kája & Verča

Malá webová aplikace (React + Vite + Tailwind CSS + Lucide), ve které si Verča krok za krokem naplánuje rande s Kájou, zatočí si kolem štěstí a dostane hotovou vstupenku.

## Úpravy

Všechny texty, volby, odměny v kole štěstí, popisky a cesty k fotkám jsou v jednom souboru:

```
src/config/randeConfig.js
```

### Fotky
- Předpřipravené fotky jsou ve složce `public/photos/` a v configu v poli `photos` (cesta začíná `/photos/...`).
- Když fotka chybí, zobrazí se hezký záložní rámeček (viz ukázka `verca-tajna`).
- Další fotky jde nahrát přímo v aplikaci přes **Archiv trapasů → Přidat trapnou fotku**. Uloží se jen v daném prohlížeči (localStorage) a do sdíleného odkazu se nepřenesou.

## Spuštění na počítači

```bash
npm install
npm run dev
```

## Nasazení (GitHub → Vercel)

1. Nahraj projekt do repozitáře na GitHubu.
2. Na [vercel.com](https://vercel.com) se přihlas přes GitHub → **Add New… → Project**.
3. Vyber repozitář a klikni na **Import**. Vercel sám pozná Vite (Build: `npm run build`, Output: `dist`).
4. Klikni **Deploy**. Za minutku dostaneš odkaz typu `https://nase-rande.vercel.app`.
5. Každý další `git push` se nasadí automaticky.
