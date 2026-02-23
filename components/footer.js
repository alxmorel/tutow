class Footer extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.innerHTML = `
      <footer>
      <div class="footer-network">
          <p>Rejoignez-nous dès maintenant pour libérer votre créativité et développer de
              nouvelles compétences!</p>
      </div>
      <div class="footer-legal">
          <div class="footer-legalcontent">
              <p>Bienvenue sur Tutow, l'application conçue pour optimiser votre apprentissage et votre entraînement.
                  En utilisant Tutow, vous acceptez nos conditions d'utilisation, notre politique de cookies et notre
                  politique de confidentialité.</p>
          </div>

          <ul>
              <li><a href="">Engagement de confidentialité</a></li>
              <li><a href="">Utilisation des cookies</a></li>
              <li><a href="">Conditions d’utilisation</a></li>
              <li><a href="">Mentions légales</a></li>
              <li><a href="">Plan du site</a></li>
          </ul>
      </div>
      <div class="footer-copyright">
          <p>Copyright © 2023 Tutow Inc. Tous droits réservés.</p>
      </div>
      <div class="footer-logo">
          <h2>TUTOW</h2>
      </div>
  </footer>
      `;
  }
}

customElements.define('footer-component', Footer);