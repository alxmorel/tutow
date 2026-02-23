class SignUpModal extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
        <div id="modal_signUp" class="modal">
        <div class="modal-content">

            <a href="#" class="close" onclick="closeSignUpModal()"></a>

            <div class="modal_top">
                <h2>Inscription à Tutow</h2>
                <button class="btn_network" type="button" onclick="openInscriptionModal()">Utiliser un téléphone ou une adresse e-mail</button>
                <button class="btn_network" type="button">Continuer avec Facebook</button>
                <button class="btn_network" type="button">Continuer avec Google</button>
                <button class="btn_network" type="button">Continuer avec Twitter</button>
            </div>
            <div class="modal-consent">
                <p>En continuant, tu acceptes les
                    <a target="_blank" rel="noopener noreferrer" href="#" class="class=" link_conditions"> Conditions
                        d'utilisation</a> de Tutow et confirmes avoir
                    lu les <a target="_blank" rel="noopener noreferrer" href="#" class="link_legal">Politique de
                        confidentialité</a> de Tutow.
                </p>
            </div>
            <div class="modal_bottom">
                <span>Tu as déjà un compte ?
                    <a onclick="openSignInModal()">Connexion</a>
                </span>
            </div>
        </div>
    </div>
        `;
    }
}

customElements.define('sign-up-modal-component', SignUpModal);