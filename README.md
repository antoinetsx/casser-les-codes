# Site exposition sur Elizebeth Friedman (projet scolaire)

S'assurer de bien aveoir node.js pour exécuter des commandes npm

Pour voir le site en local --> npm run dev

Pour compiler le site afin de le mettre en prod --> npm run build
    |--> une fois cela fait on peut vérifier que tout marche bien avec npm run preview

Pour mettre le site en prod --> prendre le contenu de dist, le mettre dans l'architecture de son hébergeur accompagné d'un dossier .htaccess contenant le code suivant :
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]


Si le site ne marche pas en local, on peut :
    - recommencer un projet react en typescript : npm create vite@latest expo --template react
    - aller dans le dossier créé : cd expo
    - installer les dépendances : npm install
    - installer react-router-dom : npm install react-router-dom 
    - installer three.js : npm install three
    - remplacer le contenu de src et public par celui de cette archive
    - être de retour à l'état de fonctionnement 👍👍👍
