customElements.define(
    "tutorial-component",

    class extends HTMLElement {
        constructor() {
            super();
           
            let template = document.getElementById("tutorial-template");
            let templateContent = template.content;

            let users = [
                {
                    "pseudo": "arierfhd",
                    "name": "Alexandre Morel",
                    "description": "I love pasta <3",
                    "musique": "son original - Old Things Never Die",
                    "videoLink": "https://www.tiktok.com/abc3bb03-f378-48b4-8d97-785b138318d2",
                    "nbLikes": "8123",
                    "nbShare": "321",
                    "nbComment": "1632"
                },
                {
                    "pseudo": "ccocasse",
                    "name": "C'cocasse 😁",
                    "description": "URBAIN #urbain #tiktok #humour",
                    "musique": "son original - C'cocasse 😁",
                    "videoLink": "https://www.tiktok.com/e8ed1678-b88e-4fb7-860e-6562d8bc257c",
                    "nbLikes": "12.3K",
                    "nbShare": "112",
                    "nbComment": "635"
                },
                {
                    "pseudo": "kevinbparry",
                    "name": "Kevin Parry",
                    "description": "My best ✨visual effects✨ from the past two years!",
                    "musique": "original sound - Kevin Parry",
                    "videoLink": "https://www.tiktok.com/abc3bb03-f378-48b4-8d97-785b138318d2",
                    "nbLikes": "9.9M",
                    "nbShare": "46.7K",
                    "nbComment": "132.5K"
                },
                {
                    "pseudo": "frenchycaps",
                    "name": "Frenchycaps",
                    "description": "#collage @delia.newman👾 En esperant que les tutos de #frenchycaps t’aide 🍻 #beer",
                    "musique": "Cornfield Chase - Hans Zimmer",
                    "videoLink": "https://www.tiktok.com/abc3bb03-f378-48b4-8d97-785b138318d2",
                    "nbLikes": "29K",
                    "nbShare": "85",
                    "nbComment": "24"
                }
            ];
            
            users.forEach(user => {
            
            });

            const shadowRoot = this.attachShadow({ mode: "open" });
            shadowRoot.appendChild(templateContent.cloneNode(true));
        }
    }
);