import { initializeApp } from "../../app/app.js";

const { createApp } = Vue;

initializeApp()
    .then(data => {
        createApp({
            data() {
                return {
                    profile: data.profile,
                    skills: data.skills,
                    projects: data.projects,
                    contacts: data.contacts,
                    year: new Date().getFullYear(),
                    theme: localStorage.getItem("theme") || "light",
                    menus: [{
                        title: "About",
                        link: "#about"
                    }, {
                        title: "Projects",
                        link: "#projects"
                    }, {
                        title: "Contact",
                        link: "#contact"
                    }]
                };
            },
            methods: {
                toggleTheme() {
                    this.theme = this.theme === "light" ? "dark" : "light";
                    document.documentElement.setAttribute("data-theme", this.theme);
                    localStorage.setItem("theme", this.theme);
                }
            },
            mounted() {
                document.documentElement.setAttribute("data-theme", this.theme);
            }
        }).mount("#app");
    });