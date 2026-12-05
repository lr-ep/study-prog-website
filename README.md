# CodeLearn — Site de révision de la programmation

Site statique (HTML/CSS/JS pur, **aucun build requis**) pour apprendre la
programmation : leçons, quiz interactifs et suivi de progression.
Conçu pour être déployé tel quel sur **GitHub Pages**.

## 🚀 Déploiement sur GitHub Pages

1. Créez un dépôt GitHub et poussez ce dossier à la racine du dépôt.
2. Dans le dépôt : **Settings → Pages**.
3. *Source* : **Deploy from a branch** → branche `main`, dossier `/ (root)` → **Save**.
4. Après quelques minutes, le site est disponible sur
   `https://<utilisateur>.github.io/<depot>/`.

## 🖥️ Test en local

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000