class Header extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
            <div class="navbar">
            <div class="nav_left">
                <a href="/welcome.html">
                    <h1 class="home_title">
                        TUTOW
                    </h1>
                </a>

            </div>
            <div class="nav_right">
                <div class="signIn_tutow">
                    <div class="btn_televerser_tutow buttonDesign">
                        Téléverser
                    </div>
                </div>
                <div class="signIn_tutow">
                    <div class="btn_signIn_tutow buttonDesignBlack" onclick="openSignInModal()">
                        Connexion
                    </div>
                </div>
            </div>
            </div>
      `;
    }
}

customElements.define('header-component', Header);



//  <p class="sub_text">Votre guide de l'apprentissage ludique!</p>


{/* <div class="google_signIn">
    <div id="g_id_onload"
        data-client_id="628813085814-bvb4t5v3f9bts6el0aib5rl7nklb1v42.apps.googleusercontent.com"
        data-context="signin" data-ux_mode="popup" data-login_uri="http://localhost/index.html"
        data-itp_support="true">
    </div>

    <div class="g_id_signin large" data-type="standard" data-shape="pill" data-theme="filled_black"
        data-text="signin_with" data-size="large" data-logo_alignment="left">
    </div>
    <div class="g_id_signin small" data-type="icon" data-shape="circle" data-theme="outline"
        data-text="signin_with" data-size="large">
    </div>
</div>  */}