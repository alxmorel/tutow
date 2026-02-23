class SignInModal extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
        <div id="modal_signIn" class="modal">
        <div class="modal-content">

            <a href="#" class="close" onclick="closeSignInModal()"></a>

            <div class="modal_top">
                <h2>Connecte-toi à Tutow</h2>
                <button class="btn_network" type="button">
                    Continuer avec Facebook
                </button>
                <button class="btn_network" type="button">Continuer avec Google</button>
                <button class="btn_network" type="button">Continuer avec Twitter</button>
                <button class="btn_network" type="button">Continuer avec Apple</button>
                <button class="btn_network" type="button">Continuer avec Instagram</button>
            </div>
            <div class="modal_bottom">
                <span>Tu n'as de compte ?
                    <a onclick="openSignUpModal()">Inscription</a>
                </span>

            </div>
        </div>
    </div>
        `;
    }
}

customElements.define('sign-in-modal-component', SignInModal);