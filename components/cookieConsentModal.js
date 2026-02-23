class CookiesModal extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
      <div id="myModal" class="modal">
          <div class="myModal-content">
              <p>We use third party cookies to personalize content, ads and analyze site traffic.</p>
              <div class="modal-btn-bottom">
                  <span class="btn-decline">Decline</span>
                  <button class="btn-allow" type="button">Allow cookies</button>
              </div>
          </div>
      </div>
        `;
    }
}

customElements.define('cookies-modal-component', CookiesModal);