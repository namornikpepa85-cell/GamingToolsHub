"use strict";

const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();

const HOST = "0.0.0.0";
const PORT = process.env.PORT || 3000;

/* ========================================
   PROJECT PATH
======================================== */

const PROJECT_DIR = __dirname;
const PUBLIC_DIR = path.join(PROJECT_DIR, "public");
const INDEX_FILE = path.join(PUBLIC_DIR, "index.html");

console.log("");
console.log("========================================");
console.log("        GAMING TOOLS HUB");
console.log("========================================");
console.log("");

console.log("SERVER:");
console.log(__filename);

console.log("");
console.log("PROJECT:");
console.log(PROJECT_DIR);

console.log("");
console.log("PUBLIC:");
console.log(PUBLIC_DIR);

console.log("");
console.log("INDEX:");
console.log(INDEX_FILE);

console.log("");

/* ========================================
   CHECK FILES
======================================== */

if (!fs.existsSync(PROJECT_DIR)) {
    console.error("ERROR: GamingToolsHub folder not found.");
    process.exit(1);
}

if (!fs.existsSync(PUBLIC_DIR)) {
    console.error("ERROR: public folder not found.");
    process.exit(1);
}

if (!fs.existsSync(INDEX_FILE)) {
    console.error("ERROR: index.html not found.");
    process.exit(1);
}

console.log("✓ GamingToolsHub found");
console.log("✓ public found");
console.log("✓ index.html found");
console.log("");

/* ========================================
   MIDDLEWARE
======================================== */

app.use(express.json());

app.use(
    express.urlencoded({
        extended: true
    })
);

app.use(express.static(PUBLIC_DIR));

/* ========================================
   TOOL DATA
======================================== */

const tools = {

    /* ====================================
       VALORANT
    ==================================== */

    edpi: {
        title: "eDPI Calculator",
        game: "VALORANT",
        icon: "🎯",
        description: "Calculate your effective DPI."
    },

    "valorant-sensitivity": {
        title: "Sensitivity Calculator",
        game: "VALORANT",
        icon: "🖱️",
        description: "Convert your VALORANT sensitivity between DPI values."
    },

    "valorant-crosshair": {
        title: "Crosshair Generator",
        game: "VALORANT",
        icon: "✚",
        description: "Generate competitive VALORANT crosshair codes."
    },

    /* ====================================
       ROBLOX
    ==================================== */

    "roblox-profile": {
        title: "Profile Lookup",
        game: "ROBLOX",
        icon: "👤",
        description: "Look up a public Roblox profile."
    },

    "roblox-userid": {
        title: "User ID Lookup",
        game: "ROBLOX",
        icon: "🔎",
        description: "Find a public Roblox User ID."
    },

    "roblox-username": {
        title: "Username Generator",
        game: "ROBLOX",
        icon: "✨",
        description: "Generate Roblox-style username ideas."
    },

    /* ====================================
       DISCORD
    ==================================== */

    "discord-timestamps": {
        title: "Timestamp Generator",
        game: "DISCORD",
        icon: "💬",
        description: "Create Discord timestamps."
    },

    "discord-snowflake": {
        title: "Snowflake Decoder",
        game: "DISCORD",
        icon: "❄️",
        description: "Decode a Discord snowflake."
    },

    "discord-username": {
        title: "Username Generator",
        game: "DISCORD",
        icon: "👤",
        description: "Generate Discord username ideas."
    },

    /* ====================================
       FORTNITE
    ==================================== */

    "fortnite-loadout": {
        title: "Random Loadout",
        game: "FORTNITE",
        icon: "🎒",
        description: "Generate a random Fortnite loadout."
    },

    "fortnite-challenge": {
        title: "Challenge Generator",
        game: "FORTNITE",
        icon: "🏆",
        description: "Generate random Fortnite challenges."
    },

    "fortnite-sensitivity": {
        title: "Sensitivity Helper",
        game: "FORTNITE",
        icon: "🖱️",
        description: "Calculate a Fortnite sensitivity adjustment."
    },

    /* ====================================
       MINECRAFT
    ==================================== */

    "minecraft-uuid": {
        title: "UUID Lookup",
        game: "MINECRAFT",
        icon: "⛏️",
        description: "Look up a public Minecraft UUID."
    },

    "minecraft-coordinates": {
        title: "Coordinate Converter",
        game: "MINECRAFT",
        icon: "📍",
        description: "Convert Overworld coordinates to Nether coordinates."
    },

    "minecraft-seed": {
        title: "Random Seed Generator",
        game: "MINECRAFT",
        icon: "🌱",
        description: "Generate a random Minecraft seed."
    },

    /* ====================================
       COUNTER-STRIKE 2
    ==================================== */

    "cs2-edpi": {
        title: "CS2 eDPI Calculator",
        game: "COUNTER-STRIKE 2",
        icon: "🔫",
        description: "Calculate your Counter-Strike 2 eDPI."
    },

    "cs2-sensitivity": {
        title: "CS2 Sensitivity Calculator",
        game: "COUNTER-STRIKE 2",
        icon: "🖱️",
        description: "Convert your CS2 sensitivity between DPI values."
    },

    "cs2-crosshair": {
        title: "CS2 Crosshair Generator",
        game: "COUNTER-STRIKE 2",
        icon: "✚",
        description: "Generate random CS2 crosshair settings."
    },

    /* ====================================
       APEX LEGENDS
    ==================================== */

    "apex-sensitivity": {
        title: "Apex Sensitivity Calculator",
        game: "APEX LEGENDS",
        icon: "🎯",
        description: "Convert Apex Legends sensitivity between DPI values."
    },

    "apex-fov": {
        title: "Apex FOV Helper",
        game: "APEX LEGENDS",
        icon: "👁️",
        description: "Find a recommended Apex Legends FOV range."
    },

    "apex-random": {
        title: "Random Apex Legend",
        game: "APEX LEGENDS",
        icon: "🎲",
        description: "Randomly choose a legend for your next match."
    },

    /* ====================================
       OVERWATCH 2
    ==================================== */

    "overwatch-sensitivity": {
        title: "Overwatch 2 Sensitivity Calculator",
        game: "OVERWATCH 2",
        icon: "🖱️",
        description: "Convert Overwatch 2 sensitivity between DPI values."
    },

    "overwatch-fov": {
        title: "Overwatch 2 FOV Helper",
        game: "OVERWATCH 2",
        icon: "👁️",
        description: "Calculate a useful FOV range for your setup."
    },

    "overwatch-hero": {
        title: "Random Hero Generator",
        game: "OVERWATCH 2",
        icon: "🦸",
        description: "Randomly select an Overwatch 2 hero."
    },

    /* ====================================
       ROCKET LEAGUE
    ==================================== */

    "rocket-training": {
        title: "Training Challenge Generator",
        game: "ROCKET LEAGUE",
        icon: "🚗",
        description: "Generate a random Rocket League training challenge."
    },

    "rocket-camera": {
        title: "Camera Settings Helper",
        game: "ROCKET LEAGUE",
        icon: "📷",
        description: "Generate a balanced Rocket League camera setup."
    },

    "rocket-mechanics": {
        title: "Mechanic Randomizer",
        game: "ROCKET LEAGUE",
        icon: "⚽",
        description: "Randomly select a mechanic to practice."
    },

    /* ====================================
       GTA V
    ==================================== */

    "gta-activity": {
        title: "Random GTA Activity",
        game: "GTA V",
        icon: "🏎️",
        description: "Generate a random GTA V activity."
    },

    "gta-vehicle": {
        title: "Random Vehicle Generator",
        game: "GTA V",
        icon: "🚘",
        description: "Choose a random GTA-style vehicle category."
    },

    "gta-challenge": {
        title: "GTA Challenge Generator",
        game: "GTA V",
        icon: "🏆",
        description: "Generate a random GTA V challenge."
    },

    /* ====================================
       LEAGUE OF LEGENDS
    ==================================== */

    "lol-champion": {
        title: "Random Champion",
        game: "LEAGUE OF LEGENDS",
        icon: "🧙",
        description: "Randomly choose a champion for your next game."
    },

    "lol-role": {
        title: "Random Role",
        game: "LEAGUE OF LEGENDS",
        icon: "🎲",
        description: "Randomly choose your League of Legends role."
    },

    "lol-challenge": {
        title: "Challenge Generator",
        game: "LEAGUE OF LEGENDS",
        icon: "🏆",
        description: "Generate a fun League of Legends challenge."
    },

    /* ====================================
       GENERAL UTILITIES
    ==================================== */

    random: {
        title: "Random Generator",
        game: "UTILITY",
        icon: "🎲",
        description: "Generate random numbers."
    },

    username: {
        title: "Username Generator",
        game: "UTILITY",
        icon: "👤",
        description: "Generate random gaming usernames."
    },

    colors: {
        title: "Color Generator",
        game: "UTILITY",
        icon: "🎨",
        description: "Generate random colors and color palettes."
    },

    "server-status": {
        title: "Server Status",
        game: "UTILITY",
        icon: "🖥️",
        description: "Check whether a public website is reachable."
    }

};

/* ========================================
   GAME DATA
======================================== */

const games = {

    roblox: {
        title: "Roblox",
        icon: "🎮",
        description: "Profiles, usernames and useful Roblox utilities.",
        tools: [
            "roblox-profile",
            "roblox-userid",
            "roblox-username"
        ]
    },

    valorant: {
        title: "VALORANT",
        icon: "🎯",
        description: "Sensitivity, eDPI and crosshair utilities.",
        tools: [
            "edpi",
            "valorant-sensitivity",
            "valorant-crosshair"
        ]
    },

    discord: {
        title: "Discord",
        icon: "💬",
        description: "Useful Discord generators and utilities.",
        tools: [
            "discord-timestamps",
            "discord-snowflake",
            "discord-username"
        ]
    },

    fortnite: {
        title: "Fortnite",
        icon: "🪂",
        description: "Loadouts, challenges and sensitivity utilities.",
        tools: [
            "fortnite-loadout",
            "fortnite-challenge",
            "fortnite-sensitivity"
        ]
    },

    minecraft: {
        title: "Minecraft",
        icon: "⛏️",
        description: "UUID, coordinates and seed utilities.",
        tools: [
            "minecraft-uuid",
            "minecraft-coordinates",
            "minecraft-seed"
        ]
    },

    cs2: {
        title: "Counter-Strike 2",
        icon: "🔫",
        description: "Sensitivity, eDPI and crosshair utilities for CS2.",
        tools: [
            "cs2-edpi",
            "cs2-sensitivity",
            "cs2-crosshair"
        ]
    },

    apex: {
        title: "Apex Legends",
        icon: "🔥",
        description: "Sensitivity, FOV and legend randomizers for Apex Legends.",
        tools: [
            "apex-sensitivity",
            "apex-fov",
            "apex-random"
        ]
    },

    overwatch: {
        title: "Overwatch 2",
        icon: "🦸",
        description: "Sensitivity, FOV and hero utilities for Overwatch 2.",
        tools: [
            "overwatch-sensitivity",
            "overwatch-fov",
            "overwatch-hero"
        ]
    },

    rocketleague: {
        title: "Rocket League",
        icon: "🚗",
        description: "Training, mechanics and camera utilities for Rocket League.",
        tools: [
            "rocket-training",
            "rocket-camera",
            "rocket-mechanics"
        ]
    },

    gta5: {
        title: "GTA V",
        icon: "🏎️",
        description: "Activities, vehicles and challenges for GTA V.",
        tools: [
            "gta-activity",
            "gta-vehicle",
            "gta-challenge"
        ]
    },

    league: {
        title: "League of Legends",
        icon: "🧙",
        description: "Champion, role and challenge generators for League of Legends.",
        tools: [
            "lol-champion",
            "lol-role",
            "lol-challenge"
        ]
    }

};

/* ========================================
   HEADER
======================================== */

function header() {

    return `
<header class="header">

    <a href="/" class="logo">

        <div class="logo-icon">
            G
        </div>

        <div class="logo-text">
            <strong>Gaming</strong>
            <span>Tools Hub</span>
        </div>

    </a>

    <nav aria-label="Main navigation">

        <a href="/">Home</a>
        <a href="/#games">Games</a>
        <a href="/#tools">Tools</a>
        <a href="/#about">About</a>

    </nav>

</header>
`;

}

/* ========================================
   FOOTER
======================================== */

function footer() {

    return `
<footer>

    <div>
        <strong>Gaming Tools Hub</strong>
        <span>Tools made for gamers.</span>
    </div>

    <span>
        © 2026 Gaming Tools Hub
    </span>

</footer>
`;

}

/* ========================================
   INPUT HELPER
======================================== */

function inputField(id, label, placeholder, type = "text") {

    return `
<label style="
    display:grid;
    gap:7px;
    color:#d7dce3;
    font-size:14px;
    font-weight:700;
">

    ${label}

    <input
        id="${id}"
        type="${type}"
        placeholder="${placeholder}"
        style="
            width:100%;
            box-sizing:border-box;
            padding:14px;
            border-radius:10px;
            border:1px solid #2a313c;
            background:#0b0e13;
            color:#ffffff;
            outline:none;
        "
    >

</label>
`;

}

/* ========================================
   RESULT BOX
======================================== */

function resultBox(id) {

    return `
<div
    id="${id}"
    style="
        display:none;
        margin-top:20px;
        padding:20px;
        border-radius:12px;
        background:#0b0e13;
        border:1px solid #252c37;
    "
></div>
`;

}

/* ========================================
   GENERIC SENSITIVITY TOOL
======================================== */

function sensitivityTool(title, gameName, resultId) {

    return `

<div class="tool-card">

    <div class="tool-icon">🖱️</div>

    <h3>${title}</h3>

    <p>
        Convert your ${gameName} sensitivity between DPI values.
    </p>

    <div style="
        display:grid;
        gap:15px;
        margin-top:25px;
        max-width:500px;
    ">

        ${inputField(
            `${resultId}-old-dpi`,
            "Current DPI",
            "800",
            "number"
        )}

        ${inputField(
            `${resultId}-old-sens`,
            "Current Sensitivity",
            "1.0",
            "number"
        )}

        ${inputField(
            `${resultId}-new-dpi`,
            "New DPI",
            "1600",
            "number"
        )}

        <button
            id="${resultId}-button"
            class="primary-button"
            type="button"
            style="border:none;cursor:pointer;"
        >
            Convert Sensitivity
        </button>

    </div>

    ${resultBox(resultId)}

</div>

<script>

document
.getElementById("${resultId}-button")
.addEventListener("click", () => {

    const oldDpi =
        Number(
            document.getElementById(
                "${resultId}-old-dpi"
            ).value
        );

    const oldSens =
        Number(
            document.getElementById(
                "${resultId}-old-sens"
            ).value
        );

    const newDpi =
        Number(
            document.getElementById(
                "${resultId}-new-dpi"
            ).value
        );

    const result =
        document.getElementById("${resultId}");

    if (
        !Number.isFinite(oldDpi) ||
        !Number.isFinite(oldSens) ||
        !Number.isFinite(newDpi) ||
        oldDpi <= 0 ||
        oldSens <= 0 ||
        newDpi <= 0
    ) {

        result.style.display = "block";

        result.innerHTML =
            "<strong>Please enter valid values.</strong>";

        return;
    }

    const converted =
        (oldDpi * oldSens) / newDpi;

    result.style.display = "block";

    result.innerHTML = \`

        <span class="eyebrow">
            RESULT
        </span>

        <h2 style="font-size:42px;">
            \${converted.toFixed(4)}
        </h2>

        <p>
            Converted sensitivity.
        </p>

    \`;

});

</script>

`;

}

/* ========================================
   VALORANT eDPI
======================================== */

function edpiTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">🎯</div>

    <h3>Calculate your eDPI</h3>

    <p>
        eDPI = Mouse DPI × VALORANT Sensitivity
    </p>

    ${inputField(
        "dpi",
        "Mouse DPI",
        "800",
        "number"
    )}

    ${inputField(
        "sensitivity",
        "VALORANT Sensitivity",
        "0.35",
        "number"
    )}

    <button
        id="calculate-edpi"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:20px;"
    >
        Calculate eDPI
    </button>

    ${resultBox("edpi-result")}

</div>

<script>

document
.getElementById("calculate-edpi")
.addEventListener("click", () => {

    const dpi =
        Number(document.getElementById("dpi").value);

    const sensitivity =
        Number(document.getElementById("sensitivity").value);

    const result =
        document.getElementById("edpi-result");

    if (
        !Number.isFinite(dpi) ||
        !Number.isFinite(sensitivity) ||
        dpi <= 0 ||
        sensitivity <= 0
    ) {

        result.style.display = "block";
        result.innerHTML =
            "<strong>Please enter valid values.</strong>";

        return;
    }

    const edpi = dpi * sensitivity;

    result.style.display = "block";

    result.innerHTML = \`

        <span class="eyebrow">
            RESULT
        </span>

        <h2 style="font-size:42px;">
            \${edpi.toFixed(3)}
        </h2>

        <p>
            Your effective DPI.
        </p>

    \`;

});

</script>

`;

}

/* ========================================
   VALORANT SENSITIVITY
======================================== */

function valorantSensitivityTool() {

    return sensitivityTool(
        "VALORANT Sensitivity Calculator",
        "VALORANT",
        "valorant-sens-result"
    );

}

/* ========================================
   VALORANT CROSSHAIR GENERATOR
======================================== */

function valorantCrosshairTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">✚</div>

    <h3>VALORANT Crosshair Generator</h3>

    <p>
        Generate a competitive VALORANT crosshair.
    </p>

    <button
        id="generate-crosshair"
        class="primary-button"
        type="button"
        style="
            border:none;
            cursor:pointer;
            margin-top:25px;
        "
    >
        Generate Crosshair
    </button>

    ${resultBox("crosshair-result")}

</div>

<script>

(function () {

    const button =
        document.getElementById(
            "generate-crosshair"
        );

    const result =
        document.getElementById(
            "crosshair-result"
        );

    if (!button || !result) return;


    /*
     * VALORANT CROSSHAIRS
     *
     * Complete import codes.
     * Do not modify the codes.
     */

    const crosshairs = [

        {
            name:
                "Scream / Flicks / Primmie Consistency",

            code:
                "0;s;1;P;c;5;o;1;d;1;f;0;0t;6;0l;0;0a;1;0f;0;1b;0;S;c;6;s;0.949;o;1"
        },


        {
            name:
                "Marteen Precision",

            code:
                "0;P;h;0;f;0;0l;4;0o;0;0a;1;0f;0;1b;0"
        },


        {
            name:
                "Kaan Match Performance",

            code:
                "0;s;1;P;c;5;o;1;0l;3;0o;0;0a;1;0f;0;1b;0"
        },


        {
            name:
                "Kaan Advanced",

            code:
                "0;c;1;s;1;P;c;8;u;000000FF;o;0.15;b;1;f;0;m;1;0l;2;0o;1;0a;0.5;0e;0.1;1o;0;1a;1;1m;0;1e;0.23;S;c;0;s;0.5;o;1"
        },


        {
            name:
                "Community v2",

            code:
                "0;P;h;0;f;0;0l;4;0v;3;0g;1;0o;0;0a;1;0f;0;1b;"
        }

    ];


    function generateCrosshair() {

        return crosshairs[
            Math.floor(
                Math.random() *
                crosshairs.length
            )
        ];

    }


    button.addEventListener(
        "click",
        () => {

            const selected =
                generateCrosshair();


            result.style.display =
                "block";


            result.innerHTML = \`

                <span class="eyebrow">
                    GENERATED CROSSHAIR
                </span>

                <h4
                    style="
                        margin-top:10px;
                        margin-bottom:10px;
                    "
                >
                    \${selected.name}
                </h4>

                <p
                    style="
                        word-break:break-all;
                        margin-top:10px;
                        line-height:1.6;
                    "
                >
                    \${selected.code}
                </p>

                <button
                    id="copy-crosshair"
                    class="primary-button"
                    type="button"
                    style="
                        border:none;
                        cursor:pointer;
                        margin-top:15px;
                    "
                >
                    Copy Code
                </button>

            \`;


            const copyButton =
                document.getElementById(
                    "copy-crosshair"
                );


            copyButton.addEventListener(
                "click",
                async () => {

                    try {

                        await navigator
                            .clipboard
                            .writeText(
                                selected.code
                            );

                        copyButton.textContent =
                            "Copied!";

                        setTimeout(() => {

                            copyButton.textContent =
                                "Copy Code";

                        }, 1500);

                    } catch (error) {

                        console.error(
                            "Clipboard error:",
                            error
                        );

                        copyButton.textContent =
                            "Copy Failed";

                    }

                }
            );

        }
    );

})();

</script>

`;

}

/* ========================================   
   ROBLOX PROFILE
======================================== */

function robloxProfileTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">👤</div>

    <h3>Roblox Profile Lookup</h3>

    <p>
        Search public Roblox profile information.
    </p>

    ${inputField(
        "roblox-profile-username",
        "Username",
        "Builderman"
    )}

    <button
        id="lookup-roblox"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:20px;"
    >
        Search Roblox
    </button>

    ${resultBox("roblox-result")}

</div>

<script>

document
.getElementById("lookup-roblox")
.addEventListener("click", async () => {

    const username =
        document
        .getElementById("roblox-profile-username")
        .value
        .trim();

    const result =
        document.getElementById("roblox-result");

    if (!username) {

        result.style.display = "block";
        result.innerHTML = "Enter a username.";

        return;
    }

    result.style.display = "block";
    result.innerHTML = "Searching...";

    try {

        const response =
            await fetch(
                "https://users.roblox.com/v1/usernames/users",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        usernames: [username],
                        excludeBannedUsers: false
                    })
                }
            );

        if (!response.ok) {
            throw new Error();
        }

        const data =
            await response.json();

        if (
            !data.data ||
            data.data.length === 0
        ) {

            result.innerHTML =
                "Roblox user not found.";

            return;
        }

        const user =
            data.data[0];

        result.innerHTML = \`

            <span class="eyebrow">
                FOUND
            </span>

            <h2>
                \${user.name}
            </h2>

            <p>
                Display Name:
                \${user.displayName}
            </p>

            <p>
                User ID:
                \${user.id}
            </p>

        \`;

    } catch {

        result.innerHTML =
            "Unable to contact the Roblox API.";

    }

});

</script>

`;

}

/* ========================================
   ROBLOX USER ID
======================================== */

function robloxUserIdTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">🔎</div>

    <h3>Roblox User ID Lookup</h3>

    <p>
        Find a public Roblox User ID.
    </p>

    ${inputField(
        "userid-username",
        "Username",
        "Builderman"
    )}

    <button
        id="lookup-userid"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:20px;"
    >
        Find User ID
    </button>

    ${resultBox("userid-result")}

</div>

<script>

document
.getElementById("lookup-userid")
.addEventListener("click", async () => {

    const username =
        document
        .getElementById("userid-username")
        .value
        .trim();

    const result =
        document.getElementById("userid-result");

    if (!username) {

        result.style.display = "block";
        result.innerHTML = "Enter a username.";

        return;
    }

    result.style.display = "block";
    result.innerHTML = "Searching...";

    try {

        const response =
            await fetch(
                "https://users.roblox.com/v1/usernames/users",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        usernames: [username],
                        excludeBannedUsers: false
                    })
                }
            );

        const data =
            await response.json();

        if (
            !data.data ||
            !data.data.length
        ) {

            result.innerHTML =
                "User not found.";

            return;
        }

        result.innerHTML = \`

            <span class="eyebrow">
                USER ID
            </span>

            <h2>
                \${data.data[0].id}
            </h2>

            <p>
                \${data.data[0].name}
            </p>

        \`;

    } catch {

        result.innerHTML =
            "Roblox API request failed.";

    }

});

</script>

`;

}

/* ========================================
   USERNAME GENERATOR
======================================== */

function usernameTool(gameName = "Gaming") {

    return `

<div class="tool-card">

    <div class="tool-icon">👤</div>

    <h3>
        ${gameName} Username Generator
    </h3>

    <p>
        Generate random gaming username ideas.
    </p>

    <button
        id="generate-username"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:25px;"
    >
        Generate Username
    </button>

    ${resultBox("username-result")}

</div>

<script>

document
.getElementById("generate-username")
.addEventListener("click", () => {

    const first = [

        "Shadow",
        "Pixel",
        "Dark",
        "Nova",
        "Ghost",
        "Frost",
        "Rapid",
        "Silent",
        "Lucky",
        "Cyber",
        "Neon",
        "Storm",
        "Blaze",
        "Mystic",
        "Toxic",
        "Royal"

    ];

    const second = [

        "Wolf",
        "Player",
        "Knight",
        "Blade",
        "Storm",
        "Fox",
        "Master",
        "Runner",
        "Hunter",
        "Legend",
        "Dragon",
        "Gamer",
        "Sniper",
        "Ninja",
        "Rider",
        "King"

    ];

    const name =
        first[
            Math.floor(
                Math.random() * first.length
            )
        ] +

        second[
            Math.floor(
                Math.random() * second.length
            )
        ] +

        Math.floor(
            Math.random() * 9999
        );

    const result =
        document.getElementById("username-result");

    result.style.display = "block";

    result.innerHTML = \`

        <span class="eyebrow">
            GENERATED
        </span>

        <h2>
            \${name}
        </h2>

    \`;

});

</script>

`;

}

/* ========================================
   DISCORD TIMESTAMP
======================================== */

function discordTimestampTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">💬</div>

    <h3>Discord Timestamp Generator</h3>

    <p>
        Generate Discord timestamp formats.
    </p>

    <input
        id="discord-date"
        type="datetime-local"
        style="
            width:100%;
            box-sizing:border-box;
            padding:14px;
            margin-top:20px;
            border-radius:10px;
            border:1px solid #2a313c;
            background:#0b0e13;
            color:white;
        "
    >

    <button
        id="generate-discord-time"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:15px;"
    >
        Generate Timestamp
    </button>

    ${resultBox("discord-time-result")}

</div>

<script>

document
.getElementById("generate-discord-time")
.addEventListener("click", () => {

    const value =
        document
        .getElementById("discord-date")
        .value;

    const result =
        document.getElementById("discord-time-result");

    if (!value) {

        result.style.display = "block";

        result.innerHTML =
            "Choose a date and time.";

        return;
    }

    const timestamp =
        Math.floor(
            new Date(value).getTime() / 1000
        );

    result.style.display = "block";

    result.innerHTML = \`

        <span class="eyebrow">
            DISCORD TIMESTAMP
        </span>

        <p>
            &lt;t:\${timestamp}:F&gt;
        </p>

        <p>
            &lt;t:\${timestamp}:R&gt;
        </p>

        <p>
            &lt;t:\${timestamp}:f&gt;
        </p>

    \`;

});

</script>

`;

}

/* ========================================
   DISCORD SNOWFLAKE
======================================== */

function discordSnowflakeTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">❄️</div>

    <h3>Discord Snowflake Decoder</h3>

    <p>
        Decode the creation date of a Discord snowflake.
    </p>

    ${inputField(
        "snowflake",
        "Snowflake",
        "123456789012345678"
    )}

    <button
        id="decode-snowflake"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:20px;"
    >
        Decode
    </button>

    ${resultBox("snowflake-result")}

</div>

<script>

document
.getElementById("decode-snowflake")
.addEventListener("click", () => {

    const id =
        document
        .getElementById("snowflake")
        .value
        .trim();

    const result =
        document.getElementById("snowflake-result");

    if (!/^\\d+$/.test(id)) {

        result.style.display = "block";

        result.innerHTML =
            "Enter a valid snowflake.";

        return;
    }

    try {

        const snowflake =
            BigInt(id);

        const discordEpoch =
            1420070400000n;

        const milliseconds =
            Number(
                (snowflake >> 22n) +
                discordEpoch
            );

        const date =
            new Date(milliseconds);

        result.style.display = "block";

        result.innerHTML = \`

            <span class="eyebrow">
                CREATED
            </span>

            <h3>
                \${date.toUTCString()}
            </h3>

        \`;

    } catch {

        result.style.display = "block";

        result.innerHTML =
            "Invalid snowflake.";

    }

});

</script>

`;

}

/* ========================================
   FORTNITE LOADOUT
======================================== */

function fortniteLoadoutTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">🎒</div>

    <h3>Random Fortnite Loadout</h3>

    <p>
        Generate a random loadout challenge.
    </p>

    <button
        id="fortnite-loadout"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:25px;"
    >
        Generate Loadout
    </button>

    ${resultBox("fortnite-loadout-result")}

</div>

<script>

document
.getElementById("fortnite-loadout")
.addEventListener("click", () => {

    const weapons = [

        "Assault Rifle",
        "Shotgun",
        "SMG",
        "Sniper Rifle",
        "Pistol",
        "DMR",
        "Marksman Rifle"

    ];

    const mobility = [

        "Shockwave",
        "Grappler",
        "Vehicle",
        "Launch Item",
        "No Mobility"

    ];

    const healing = [

        "Med Kit",
        "Shield Potion",
        "Small Shield Potion",
        "Med-Mist",
        "Any Healing",
        "No Healing"

    ];

    const pick = array =>
        array[
            Math.floor(
                Math.random() * array.length
            )
        ];

    const result =
        document.getElementById(
            "fortnite-loadout-result"
        );

    result.style.display = "block";

    result.innerHTML = \`

        <span class="eyebrow">
            LOADOUT
        </span>

        <p>
            Main: \${pick(weapons)}
        </p>

        <p>
            Secondary: \${pick(weapons)}
        </p>

        <p>
            Mobility: \${pick(mobility)}
        </p>

        <p>
            Healing: \${pick(healing)}
        </p>

    \`;

});

</script>

`;

}

/* ========================================
   FORTNITE CHALLENGE
======================================== */

function fortniteChallengeTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">🏆</div>

    <h3>Fortnite Challenge Generator</h3>

    <p>
        Generate a random Fortnite challenge.
    </p>

    <button
        id="fortnite-challenge"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:25px;"
    >
        Generate Challenge
    </button>

    ${resultBox("fortnite-challenge-result")}

</div>

<script>

document
.getElementById("fortnite-challenge")
.addEventListener("click", () => {

    const challenges = [

        "Only use one weapon type.",

        "Get a Victory Royale without using vehicles.",

        "Land at a random named location.",

        "Use only common-rarity weapons.",

        "Do not use a shotgun.",

        "Get three eliminations before leaving your first area.",

        "Use only weapons found after landing.",

        "Survive until the final 10 players.",

        "Do not use sniper weapons.",

        "Change your loadout after every elimination."

    ];

    const challenge =
        challenges[
            Math.floor(
                Math.random() * challenges.length
            )
        ];

    const result =
        document.getElementById(
            "fortnite-challenge-result"
        );

    result.style.display = "block";

    result.innerHTML = \`

        <span class="eyebrow">
            CHALLENGE
        </span>

        <h3>
            \${challenge}
        </h3>

    \`;

});

</script>

`;

}

/* ========================================
   FORTNITE SENSITIVITY
======================================== */

function fortniteSensitivityTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">🖱️</div>

    <h3>Fortnite Sensitivity Helper</h3>

    <p>
        Calculate a percentage sensitivity adjustment.
    </p>

    ${inputField(
        "fortnite-sens",
        "Current Sensitivity %",
        "10",
        "number"
    )}

    ${inputField(
        "fortnite-multiplier",
        "Multiplier %",
        "80",
        "number"
    )}

    <button
        id="calculate-fortnite-sens"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:20px;"
    >
        Calculate
    </button>

    ${resultBox("fortnite-sens-result")}

</div>

<script>

document
.getElementById("calculate-fortnite-sens")
.addEventListener("click", () => {

    const sens =
        Number(
            document
            .getElementById("fortnite-sens")
            .value
        );

    const multiplier =
        Number(
            document
            .getElementById("fortnite-multiplier")
            .value
        );

    const result =
        document.getElementById(
            "fortnite-sens-result"
        );

    if (
        !Number.isFinite(sens) ||
        !Number.isFinite(multiplier)
    ) {

        result.style.display = "block";

        result.innerHTML =
            "Enter valid numbers.";

        return;
    }

    const value =
        sens * multiplier / 100;

    result.style.display = "block";

    result.innerHTML = \`

        <span class="eyebrow">
            RESULT
        </span>

        <h2>
            \${value.toFixed(3)}%
        </h2>

    \`;

});

</script>

`;

}

/* ========================================
   MINECRAFT UUID
======================================== */

function minecraftUuidTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">⛏️</div>

    <h3>Minecraft UUID Lookup</h3>

    <p>
        Look up a public Minecraft UUID.
    </p>

    ${inputField(
        "minecraft-name",
        "Minecraft Username",
        "Steve"
    )}

    <button
        id="minecraft-lookup"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:20px;"
    >
        Lookup UUID
    </button>

    ${resultBox("minecraft-result")}

</div>

<script>

document
.getElementById("minecraft-lookup")
.addEventListener("click", async () => {

    const name =
        document
        .getElementById("minecraft-name")
        .value
        .trim();

    const result =
        document.getElementById(
            "minecraft-result"
        );

    if (!name) {

        result.style.display = "block";
        result.innerHTML = "Enter a username.";

        return;
    }

    result.style.display = "block";
    result.innerHTML = "Searching...";

    try {

        const response =
            await fetch(
                "https://api.mojang.com/users/profiles/minecraft/" +
                encodeURIComponent(name)
            );

        if (!response.ok) {

            result.innerHTML =
                "Minecraft player not found.";

            return;
        }

        const data =
            await response.json();

        result.innerHTML = \`

            <span class="eyebrow">
                UUID
            </span>

            <h3 style="word-break:break-all;">
                \${data.id}
            </h3>

            <p>
                Username:
                \${data.name}
            </p>

        \`;

    } catch {

        result.innerHTML =
            "Minecraft API request failed.";

    }

});

</script>

`;

}

/* ========================================
   MINECRAFT COORDINATES
======================================== */

function minecraftCoordinatesTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">📍</div>

    <h3>Overworld → Nether Converter</h3>

    <p>
        Convert Overworld coordinates into Nether coordinates.
    </p>

    ${inputField(
        "overworld-x",
        "Overworld X",
        "800",
        "number"
    )}

    ${inputField(
        "overworld-z",
        "Overworld Z",
        "-240",
        "number"
    )}

    <button
        id="convert-coordinates"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:20px;"
    >
        Convert
    </button>

    ${resultBox("coordinate-result")}

</div>

<script>

document
.getElementById("convert-coordinates")
.addEventListener("click", () => {

    const x =
        Number(
            document
            .getElementById("overworld-x")
            .value
        );

    const z =
        Number(
            document
            .getElementById("overworld-z")
            .value
        );

    const result =
        document.getElementById(
            "coordinate-result"
        );

    if (
        !Number.isFinite(x) ||
        !Number.isFinite(z)
    ) {

        result.style.display = "block";
        result.innerHTML =
            "Enter valid coordinates.";

        return;
    }

    result.style.display = "block";

    result.innerHTML = \`

        <span class="eyebrow">
            NETHER COORDINATES
        </span>

        <h3>
            X: \${(x / 8).toFixed(2)}
        </h3>

        <h3>
            Z: \${(z / 8).toFixed(2)}
        </h3>

    \`;

});

</script>

`;

}

/* ========================================
   MINECRAFT SEED
======================================== */

function minecraftSeedTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">🌱</div>

    <h3>Random Minecraft Seed</h3>

    <p>
        Generate a random Minecraft-style seed.
    </p>

    <button
        id="minecraft-seed"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:25px;"
    >
        Generate Seed
    </button>

    ${resultBox("minecraft-seed-result")}

</div>

<script>

document
.getElementById("minecraft-seed")
.addEventListener("click", () => {

    const seed =
        Math.floor(
            Math.random() *
            Number.MAX_SAFE_INTEGER
        );

    const result =
        document.getElementById(
            "minecraft-seed-result"
        );

    result.style.display = "block";

    result.innerHTML = \`

        <span class="eyebrow">
            SEED
        </span>

        <h2 style="word-break:break-all;">
            \${seed}
        </h2>

    \`;

});

</script>

`;

}

/* ========================================
   CS2 eDPI
======================================== */

function cs2EdpiTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">🔫</div>

    <h3>CS2 eDPI Calculator</h3>

    <p>
        Calculate your Counter-Strike 2 eDPI.
    </p>

    ${inputField(
        "cs2-dpi",
        "Mouse DPI",
        "800",
        "number"
    )}

    ${inputField(
        "cs2-sens",
        "CS2 Sensitivity",
        "1.0",
        "number"
    )}

    <button
        id="cs2-edpi-button"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:20px;"
    >
        Calculate eDPI
    </button>

    ${resultBox("cs2-edpi-result")}

</div>

<script>

document
.getElementById("cs2-edpi-button")
.addEventListener("click", () => {

    const dpi =
        Number(
            document.getElementById("cs2-dpi").value
        );

    const sens =
        Number(
            document.getElementById("cs2-sens").value
        );

    const result =
        document.getElementById("cs2-edpi-result");

    if (
        !Number.isFinite(dpi) ||
        !Number.isFinite(sens) ||
        dpi <= 0 ||
        sens <= 0
    ) {

        result.style.display = "block";
        result.innerHTML =
            "Enter valid values.";

        return;
    }

    const edpi = dpi * sens;

    result.style.display = "block";

    result.innerHTML = \`

        <span class="eyebrow">
            CS2 eDPI
        </span>

        <h2 style="font-size:42px;">
            \${edpi.toFixed(2)}
        </h2>

        <p>
            DPI × sensitivity.
        </p>

    \`;

});

</script>

`;

}

/* ========================================
   CS2 SENSITIVITY
======================================== */

function cs2SensitivityTool() {

    return sensitivityTool(
        "CS2 Sensitivity Calculator",
        "CS2",
        "cs2-sensitivity-result"
    );

}

/* ========================================
   CS2 CROSSHAIR
======================================== */

function cs2CrosshairTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">✚</div>

    <h3>CS2 Crosshair Generator</h3>

    <p>
        Generate random CS2 crosshair settings.
    </p>

    <button
        id="generate-cs2-crosshair"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:25px;"
    >
        Generate Crosshair
    </button>

    ${resultBox("cs2-crosshair-result")}

</div>

<script>

document
.getElementById("generate-cs2-crosshair")
.addEventListener("click", () => {

    const colors = [
        "Green",
        "Cyan",
        "Yellow",
        "White",
        "Red"
    ];

    const color =
        colors[
            Math.floor(
                Math.random() * colors.length
            )
        ];

    const size =
        Math.floor(Math.random() * 5) + 1;

    const gap =
        Math.floor(Math.random() * 7) - 3;

    const thickness =
        Math.floor(Math.random() * 3) + 1;

    const result =
        document.getElementById(
            "cs2-crosshair-result"
        );

    result.style.display = "block";

    result.innerHTML = \`

        <span class="eyebrow">
            GENERATED CROSSHAIR
        </span>

        <p>
            Color: <strong>\${color}</strong>
        </p>

        <p>
            Size: <strong>\${size}</strong>
        </p>

        <p>
            Gap: <strong>\${gap}</strong>
        </p>

        <p>
            Thickness: <strong>\${thickness}</strong>
        </p>

    \`;

});

</script>

`;

}

/* ========================================
   APEX SENSITIVITY
======================================== */

function apexSensitivityTool() {

    return sensitivityTool(
        "Apex Sensitivity Calculator",
        "Apex Legends",
        "apex-sensitivity-result"
    );

}

/* ========================================
   APEX FOV
======================================== */

function apexFovTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">👁️</div>

    <h3>Apex FOV Helper</h3>

    <p>
        Choose an Apex FOV based on your preferred play style.
    </p>

    <button
        id="apex-fov-button"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:25px;"
    >
        Recommend FOV
    </button>

    ${resultBox("apex-fov-result")}

</div>

<script>

document
.getElementById("apex-fov-button")
.addEventListener("click", () => {

    const options = [

        {
            name: "Balanced",
            fov: "100–104",
            description: "A good general-purpose range."
        },

        {
            name: "Competitive",
            fov: "104–110",
            description: "Wider view that many competitive players prefer."
        },

        {
            name: "Lower FOV",
            fov: "90–99",
            description: "Can make distant targets appear larger."
        }

    ];

    const choice =
        options[
            Math.floor(
                Math.random() * options.length
            )
        ];

    const result =
        document.getElementById(
            "apex-fov-result"
        );

    result.style.display = "block";

    result.innerHTML = \`

        <span class="eyebrow">
            RECOMMENDATION
        </span>

        <h2>
            \${choice.fov}
        </h2>

        <p>
            <strong>\${choice.name}</strong>
        </p>

        <p>
            \${choice.description}
        </p>

    \`;

});

</script>

`;

}

/* ========================================
   APEX RANDOM LEGEND
======================================== */

function apexRandomTool() {

    return randomListTool(
        "🎲",
        "Random Apex Legend",
        "Choose a random legend for your next match.",
        [
            "Wraith",
            "Pathfinder",
            "Bloodhound",
            "Lifeline",
            "Bangalore",
            "Octane",
            "Valkyrie",
            "Horizon",
            "Revenant",
            "Mirage",
            "Fuse",
            "Caustic",
            "Wattson",
            "Crypto",
            "Rampart",
            "Loba",
            "Newcastle",
            "Seer",
            "Ash",
            "Catalyst"
        ],
        "Choose Legend"
    );

}

/* ========================================
   OVERWATCH SENSITIVITY
======================================== */

function overwatchSensitivityTool() {

    return sensitivityTool(
        "Overwatch 2 Sensitivity Calculator",
        "Overwatch 2",
        "overwatch-sensitivity-result"
    );

}

/* ========================================
   OVERWATCH FOV
======================================== */

function overwatchFovTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">👁️</div>

    <h3>Overwatch 2 FOV Helper</h3>

    <p>
        Generate a sensible FOV recommendation.
    </p>

    <button
        id="overwatch-fov-button"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:25px;"
    >
        Recommend FOV
    </button>

    ${resultBox("overwatch-fov-result")}

</div>

<script>

document
.getElementById("overwatch-fov-button")
.addEventListener("click", () => {

    const values = [
        100,
        103,
        106,
        110
    ];

    const value =
        values[
            Math.floor(
                Math.random() * values.length
            )
        ];

    const result =
        document.getElementById(
            "overwatch-fov-result"
        );

    result.style.display = "block";

    result.innerHTML = \`

        <span class="eyebrow">
            RECOMMENDED
        </span>

        <h2>
            \${value}
        </h2>

        <p>
            Try this FOV and adjust it to your preference.
        </p>

    \`;

});

</script>

`;

}

/* ========================================
   OVERWATCH HERO
======================================== */

function overwatchHeroTool() {

    return randomListTool(
        "🦸",
        "Random Overwatch 2 Hero",
        "Randomly choose a hero for your next match.",
        [
            "Ana",
            "Ashe",
            "Baptiste",
            "Bastion",
            "Brigitte",
            "Cassidy",
            "D.Va",
            "Doomfist",
            "Echo",
            "Genji",
            "Hanzo",
            "Junker Queen",
            "Kiriko",
            "Lucio",
            "Mei",
            "Mercy",
            "Moira",
            "Orisa",
            "Pharah",
            "Reaper",
            "Reinhardt",
            "Roadhog",
            "Sigma",
            "Soldier: 76",
            "Sombra",
            "Symmetra",
            "Tracer",
            "Widowmaker",
            "Winston",
            "Wrecking Ball",
            "Zarya",
            "Zenyatta"
        ],
        "Choose Hero"
    );

}

/* ========================================
   ROCKET LEAGUE TRAINING
======================================== */

function rocketTrainingTool() {

    return randomListTool(
        "🚗",
        "Rocket League Training Challenge",
        "Generate a random training challenge.",
        [
            "10 minutes of aerial practice.",
            "Practice wall hits for 10 minutes.",
            "Practice power shots.",
            "Practice saves from awkward angles.",
            "Practice dribbling.",
            "Practice recoveries.",
            "Practice fast aerials.",
            "Practice backboard clears.",
            "Practice redirects.",
            "Practice ground shots."
        ],
        "Generate Challenge"
    );

}

/* ========================================
   ROCKET CAMERA
======================================== */

function rocketCameraTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">📷</div>

    <h3>Rocket League Camera Settings</h3>

    <p>
        Generate a balanced camera setup to experiment with.
    </p>

    <button
        id="rocket-camera-button"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:25px;"
    >
        Generate Settings
    </button>

    ${resultBox("rocket-camera-result")}

</div>

<script>

document
.getElementById("rocket-camera-button")
.addEventListener("click", () => {

    const distance =
        Math.floor(Math.random() * 21) + 260;

    const height =
        Math.floor(Math.random() * 11) + 90;

    const angle =
        -Math.floor(Math.random() * 7) - 2;

    const stiffness =
        (0.35 + Math.random() * 0.35)
        .toFixed(2);

    const result =
        document.getElementById(
            "rocket-camera-result"
        );

    result.style.display = "block";

    result.innerHTML = \`

        <span class="eyebrow">
            CAMERA SETUP
        </span>

        <p>
            Distance: <strong>\${distance}</strong>
        </p>

        <p>
            Height: <strong>\${height}</strong>
        </p>

        <p>
            Angle: <strong>\${angle}</strong>
        </p>

        <p>
            Stiffness: <strong>\${stiffness}</strong>
        </p>

        <p>
            Use these as a starting point and adjust to your preference.
        </p>

    \`;

});

</script>

`;

}

/* ========================================
   ROCKET MECHANICS
======================================== */

function rocketMechanicsTool() {

    return randomListTool(
        "⚽",
        "Rocket League Mechanic Randomizer",
        "Choose a mechanic to practice.",
        [
            "Half-flip",
            "Fast aerial",
            "Wave dash",
            "Air dribble",
            "Ceiling shot",
            "Musty flick",
            "Speed flip",
            "Dribble",
            "Flick",
            "Redirect",
            "Wall read",
            "Recovery"
        ],
        "Choose Mechanic"
    );

}

/* ========================================
   GTA ACTIVITY
======================================== */

function gtaActivityTool() {

    return randomListTool(
        "🏎️",
        "Random GTA Activity",
        "Generate a random GTA V activity.",
        [
            "Go for a random road trip.",
            "Customize a vehicle.",
            "Explore a new area.",
            "Do a race.",
            "Play a mission.",
            "Try a different vehicle class.",
            "Visit a random location.",
            "Take screenshots around the city.",
            "Try a stunt route.",
            "Drive without using the main roads."
        ],
        "Generate Activity"
    );

}

/* ========================================
   GTA VEHICLE
======================================== */

function gtaVehicleTool() {

    return randomListTool(
        "🚘",
        "Random GTA Vehicle",
        "Choose a random vehicle category.",
        [
            "Sports Car",
            "Supercar",
            "Muscle Car",
            "Off-Road",
            "Motorcycle",
            "SUV",
            "Sedan",
            "Classic Car",
            "Electric Car",
            "Aircraft",
            "Boat"
        ],
        "Choose Vehicle"
    );

}

/* ========================================
   GTA CHALLENGE
======================================== */

function gtaChallengeTool() {

    return randomListTool(
        "🏆",
        "GTA V Challenge Generator",
        "Generate a fun GTA V challenge.",
        [
            "Drive across the map without using the highway.",
            "Use only one vehicle for the entire session.",
            "Complete a race using a random vehicle class.",
            "Explore the map and find a new location.",
            "Take a screenshot at three different landmarks.",
            "Try a stunt route.",
            "Use a vehicle you normally never use.",
            "Complete an activity without changing vehicles."
        ],
        "Generate Challenge"
    );

}

/* ========================================
   LOL CHAMPION
======================================== */

function lolChampionTool() {

    return randomListTool(
        "🧙",
        "Random League Champion",
        "Choose a random champion.",
        [
            "Ahri",
            "Akali",
            "Ashe",
            "Caitlyn",
            "Darius",
            "Ekko",
            "Ezreal",
            "Garen",
            "Jinx",
            "Jhin",
            "Katarina",
            "Lux",
            "Malphite",
            "Master Yi",
            "Morgana",
            "Nasus",
            "Riven",
            "Sett",
            "Thresh",
            "Tristana",
            "Vayne",
            "Yasuo",
            "Yone",
            "Zed"
        ],
        "Choose Champion"
    );

}

/* ========================================
   LOL ROLE
======================================== */

function lolRoleTool() {

    return randomListTool(
        "🎲",
        "Random League Role",
        "Choose a random League of Legends role.",
        [
            "Top",
            "Jungle",
            "Mid",
            "ADC",
            "Support"
        ],
        "Choose Role"
    );

}

/* ========================================
   LOL CHALLENGE
======================================== */

function lolChallengeTool() {

    return randomListTool(
        "🏆",
        "League of Legends Challenge",
        "Generate a fun challenge for your next game.",
        [
            "Play a champion you have not used recently.",
            "Buy an unusual first item.",
            "Try a new champion.",
            "Focus on farming for the first part of the game.",
            "Play around objectives.",
            "Try a different role.",
            "Use a random champion.",
            "Focus on vision control.",
            "Try a different build path."
        ],
        "Generate Challenge"
    );

}

/* ========================================
   RANDOM LIST HELPER
======================================== */

function randomListTool(
    icon,
    title,
    description,
    items,
    buttonText
) {

    const safeId =
        title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-");

    const resultId =
        `${safeId}-result`;

    const buttonId =
        `${safeId}-button`;

    return `

<div class="tool-card">

    <div class="tool-icon">
        ${icon}
    </div>

    <h3>
        ${title}
    </h3>

    <p>
        ${description}
    </p>

    <button
        id="${buttonId}"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:25px;"
    >
        ${buttonText}
    </button>

    ${resultBox(resultId)}

</div>

<script>

document
.getElementById("${buttonId}")
.addEventListener("click", () => {

    const items =
        ${JSON.stringify(items)};

    const value =
        items[
            Math.floor(
                Math.random() * items.length
            )
        ];

    const result =
        document.getElementById("${resultId}");

    result.style.display = "block";

    result.innerHTML = \`

        <span class="eyebrow">
            RESULT
        </span>

        <h2>
            \${value}
        </h2>

    \`;

});

</script>

`;

}

/* ========================================
   RANDOM GENERATOR
======================================== */

function randomTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">🎲</div>

    <h3>Random Generator</h3>

    <p>
        Generate a random number between two values.
    </p>

    ${inputField(
        "random-min",
        "Minimum",
        "1",
        "number"
    )}

    ${inputField(
        "random-max",
        "Maximum",
        "100",
        "number"
    )}

    <button
        id="generate-random"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:20px;"
    >
        Generate
    </button>

    ${resultBox("random-result")}

</div>

<script>

document
.getElementById("generate-random")
.addEventListener("click", () => {

    const min =
        Number(
            document
            .getElementById("random-min")
            .value
        );

    const max =
        Number(
            document
            .getElementById("random-max")
            .value
        );

    const result =
        document.getElementById(
            "random-result"
        );

    if (
        !Number.isFinite(min) ||
        !Number.isFinite(max) ||
        min > max
    ) {

        result.style.display = "block";

        result.innerHTML =
            "Enter a valid minimum and maximum.";

        return;
    }

    const value =
        Math.floor(
            Math.random() *
            (max - min + 1)
        ) + min;

    result.style.display = "block";

    result.innerHTML = \`

        <span class="eyebrow">
            RESULT
        </span>

        <h2 style="font-size:42px;">
            \${value}
        </h2>

    \`;

});

</script>

`;

}

/* ========================================
   COLOR GENERATOR
======================================== */

function colorTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">🎨</div>

    <h3>Random Color Generator</h3>

    <p>
        Generate random colors and a complete palette.
    </p>

    <button
        id="generate-colors"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:25px;"
    >
        Generate Colors
    </button>

    ${resultBox("color-result")}

</div>

<script>

document
.getElementById("generate-colors")
.addEventListener("click", () => {

    const result =
        document.getElementById(
            "color-result"
        );

    const colors = [];

    for (let i = 0; i < 5; i++) {

        const number =
            Math.floor(
                Math.random() * 16777216
            );

        const hex =
            "#" +
            number
            .toString(16)
            .padStart(6, "0")
            .toUpperCase();

        colors.push(hex);
    }

    result.style.display = "block";

    result.innerHTML = \`

        <span class="eyebrow">
            GENERATED PALETTE
        </span>

        <div style="
            display:grid;
            grid-template-columns:
                repeat(auto-fit,minmax(130px,1fr));
            gap:15px;
            margin-top:20px;
        ">

            \${colors.map((color, index) => \`

                <div style="
                    overflow:hidden;
                    border-radius:12px;
                    border:1px solid #2a313c;
                    background:#0b0e13;
                ">

                    <div style="
                        height:100px;
                        background:\${color};
                    "></div>

                    <div style="
                        padding:12px;
                    ">

                        <strong>
                            Color \${index + 1}
                        </strong>

                        <p style="
                            margin:6px 0 0;
                            font-family:monospace;
                        ">
                            \${color}
                        </p>

                    </div>

                </div>

            \`).join("")}

        </div>

        <div style="
            margin-top:20px;
            padding:15px;
            border-radius:10px;
            background:#11151c;
        ">

            <strong>
                HEX Palette
            </strong>

            <p style="
                word-break:break-all;
                font-family:monospace;
            ">
                \${colors.join("  ")}
            </p>

        </div>

    \`;

});

</script>

`;

}

/* ========================================
   SERVER STATUS
======================================== */

function serverStatusTool() {

    return `

<div class="tool-card">

    <div class="tool-icon">🖥️</div>

    <h3>Server Status</h3>

    <p>
        Check whether a public website responds.
    </p>

    ${inputField(
        "status-url",
        "Website",
        "https://example.com"
    )}

    <button
        id="check-status"
        class="primary-button"
        type="button"
        style="border:none;cursor:pointer;margin-top:20px;"
    >
        Check Status
    </button>

    ${resultBox("status-result")}

</div>

<script>

document
.getElementById("check-status")
.addEventListener("click", async () => {

    let url =
        document
        .getElementById("status-url")
        .value
        .trim();

    const result =
        document.getElementById(
            "status-result"
        );

    if (!url) {

        result.style.display = "block";
        result.innerHTML =
            "Enter a website.";

        return;
    }

    if (!/^https?:\\/\\//i.test(url)) {
        url = "https://" + url;
    }

    result.style.display = "block";
    result.innerHTML = "Checking...";

    try {

        const start =
            performance.now();

        const response =
            await fetch(
                "/api/status?url=" +
                encodeURIComponent(url)
            );

        const data =
            await response.json();

        const elapsed =
            Math.round(
                performance.now() - start
            );

        if (data.error) {

            result.innerHTML = \`

                <span class="eyebrow">
                    STATUS
                </span>

                <h3>
                    Unable to check website
                </h3>

                <p>
                    \${data.error}
                </p>

            \`;

            return;
        }

        result.innerHTML = \`

            <span class="eyebrow">
                STATUS
            </span>

            <h2>
                \${data.status}
            </h2>

            <p>
                HTTP Status:
                \${data.code}
            </p>

            <p>
                Response check:
                \${elapsed} ms
            </p>

        \`;

    } catch {

        result.innerHTML =
            "Status request failed.";

    }

});

</script>

`;

}

/* ========================================
   TOOL DISPATCH
======================================== */

function getToolContent(slug, tool) {

    switch (slug) {

        case "edpi":
            return edpiTool();

        case "valorant-sensitivity":
            return valorantSensitivityTool();

        case "valorant-crosshair":
            return valorantCrosshairTool();

        case "roblox-profile":
            return robloxProfileTool();

        case "roblox-userid":
            return robloxUserIdTool();

        case "roblox-username":
            return usernameTool("Roblox");

        case "discord-timestamps":
            return discordTimestampTool();

        case "discord-snowflake":
            return discordSnowflakeTool();

        case "discord-username":
            return usernameTool("Discord");

        case "fortnite-loadout":
            return fortniteLoadoutTool();

        case "fortnite-challenge":
            return fortniteChallengeTool();

        case "fortnite-sensitivity":
            return fortniteSensitivityTool();

        case "minecraft-uuid":
            return minecraftUuidTool();

        case "minecraft-coordinates":
            return minecraftCoordinatesTool();

        case "minecraft-seed":
            return minecraftSeedTool();

        case "cs2-edpi":
            return cs2EdpiTool();

        case "cs2-sensitivity":
            return cs2SensitivityTool();

        case "cs2-crosshair":
            return cs2CrosshairTool();

        case "apex-sensitivity":
            return apexSensitivityTool();

        case "apex-fov":
            return apexFovTool();

        case "apex-random":
            return apexRandomTool();

        case "overwatch-sensitivity":
            return overwatchSensitivityTool();

        case "overwatch-fov":
            return overwatchFovTool();

        case "overwatch-hero":
            return overwatchHeroTool();

        case "rocket-training":
            return rocketTrainingTool();

        case "rocket-camera":
            return rocketCameraTool();

        case "rocket-mechanics":
            return rocketMechanicsTool();

        case "gta-activity":
            return gtaActivityTool();

        case "gta-vehicle":
            return gtaVehicleTool();

        case "gta-challenge":
            return gtaChallengeTool();

        case "lol-champion":
            return lolChampionTool();

        case "lol-role":
            return lolRoleTool();

        case "lol-challenge":
            return lolChallengeTool();

        case "random":
            return randomTool();

        case "username":
            return usernameTool("Gaming");

        case "colors":
            return colorTool();

        case "server-status":
            return serverStatusTool();

        default:

            return `

<div class="tool-card">

    <div class="tool-icon">
        ${tool.icon}
    </div>

    <h3>
        ${tool.title}
    </h3>

    <p>
        ${tool.description}
    </p>

</div>

`;

    }

}

/* ========================================
   CREATE TOOL PAGE
======================================== */

function createToolPage(tool, slug) {

    const content =
        getToolContent(slug, tool);

    return `

<!DOCTYPE html>

<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <meta
        name="description"
        content="${tool.description}"
    >

    <title>
        ${tool.title} - Gaming Tools Hub
    </title>

    <link
        rel="stylesheet"
        href="/style.css"
    >

</head>

<body>

${header()}

<main>

<section class="hero">

    <div class="hero-content">

        <div
            class="tool-icon"
            style="margin:0 auto 20px;"
        >
            ${tool.icon}
        </div>

        <span class="eyebrow">
            ${tool.game}
        </span>

        <h1>
            ${tool.title}
        </h1>

        <p>
            ${tool.description}
        </p>

        <div class="hero-actions">

            <a
                href="/"
                class="secondary-button"
            >
                ← Back Home
            </a>

        </div>

    </div>

</section>

<section class="tools-section">

    <div class="section-heading">

        <span class="eyebrow">
            ${tool.game}
        </span>

        <h2>
            ${tool.title}
        </h2>

        <p>
            ${tool.description}
        </p>

    </div>

    ${content}

</section>

</main>

${footer()}

</body>

</html>

`;

}

/* ========================================
   GAME PAGE
======================================== */

function createGamePage(game) {

    const toolCards =
        game.tools
        .map(slug => {

            const tool =
                tools[slug];

            return `

<a
    href="/tools/${slug}"
    class="tool-card"
    style="text-decoration:none;"
>

    <div class="tool-icon">
        ${tool.icon}
    </div>

    <span class="tool-game">
        ${game.title}
    </span>

    <h3>
        ${tool.title}
    </h3>

    <p>
        ${tool.description}
    </p>

</a>

`;

        })
        .join("");

    return `

<!DOCTYPE html>

<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <meta
        name="description"
        content="${game.description}"
    >

    <title>
        ${game.title} - Gaming Tools Hub
    </title>

    <link
        rel="stylesheet"
        href="/style.css"
    >

</head>

<body>

${header()}

<main>

<section class="hero">

    <div class="hero-content">

        <div
            class="tool-icon"
            style="margin:0 auto 20px;"
        >
            ${game.icon}
        </div>

        <span class="eyebrow">
            GAME
        </span>

        <h1>
            ${game.title}
        </h1>

        <p>
            ${game.description}
        </p>

        <div class="hero-actions">

            <a
                href="/games"
                class="secondary-button"
            >
                ← All Games
            </a>

        </div>

    </div>

</section>

<section class="tools-section">

    <div class="section-heading">

        <span class="eyebrow">
            TOOLS
        </span>

        <h2>
            ${game.title} Tools
        </h2>

        <p>
            Useful tools for ${game.title}.
        </p>

    </div>

    <div class="tool-grid">

        ${toolCards}

    </div>

</section>

</main>

${footer()}

</body>

</html>

`;

}

/* ========================================
   HOME
======================================== */

app.get("/", (req, res) => {

    res.sendFile(INDEX_FILE);

});

/* ========================================
   TOOL ROUTES
======================================== */

Object.entries(tools)
.forEach(
    ([slug, tool]) => {

        app.get(
            `/tools/${slug}`,
            (req, res) => {

                res.status(200).send(
                    createToolPage(
                        tool,
                        slug
                    )
                );

            }
        );

    }
);

/* ========================================
   GAME ROUTES
======================================== */

Object.entries(games)
.forEach(
    ([slug, game]) => {

        app.get(
            `/games/${slug}`,
            (req, res) => {

                res.status(200).send(
                    createGamePage(game)
                );

            }
        );

    }
);

/* ========================================
   GAMES PAGE
======================================== */

app.get("/games", (req, res) => {

    const cards =
        Object.entries(games)
        .map(
            ([slug, game]) => {

                return `

<a
    href="/games/${slug}"
    class="tool-card"
    style="text-decoration:none;"
>

    <div class="tool-icon">
        ${game.icon}
    </div>

    <span class="tool-game">
        GAME
    </span>

    <h3>
        ${game.title}
    </h3>

    <p>
        ${game.description}
    </p>

    <span
        style="
            display:inline-block;
            margin-top:12px;
            font-weight:800;
            color:#ffffff;
        "
    >
        ${game.tools.length} tools →
    </span>

</a>

`;

            }
        )
        .join("");

    res.send(`

<!DOCTYPE html>

<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <meta
        name="description"
        content="Explore gaming tools for popular games."
    >

    <title>
        More Games - Gaming Tools Hub
    </title>

    <link
        rel="stylesheet"
        href="/style.css"
    >

</head>

<body>

${header()}

<main>

<section class="hero">

    <div class="hero-content">

        <span class="eyebrow">
            MORE GAMES
        </span>

        <h1>
            Explore Gaming Tools
        </h1>

        <p>
            Useful calculators, generators and utilities
            for your favorite games.
        </p>

    </div>

</section>

<section class="tools-section">

    <div class="section-heading">

        <span class="eyebrow">
            ${Object.keys(games).length} GAMES
        </span>

        <h2>
            Choose your game
        </h2>

        <p>
            Find tools made specifically for your favorite games.
        </p>

    </div>

    <div class="tool-grid">

        ${cards}

    </div>

</section>

</main>

${footer()}

</body>

</html>

`);

});

/* ========================================
   API - TOOLS
======================================== */

app.get("/api/tools", (req, res) => {

    res.json(
        Object.entries(tools)
        .map(
            ([slug, tool]) => ({

                slug,

                title:
                    tool.title,

                game:
                    tool.game,

                icon:
                    tool.icon,

                description:
                    tool.description,

                path:
                    `/tools/${slug}`

            })
        )
    );

});

/* ========================================
   API - GAMES
======================================== */

app.get("/api/games", (req, res) => {

    res.json(
        Object.entries(games)
        .map(
            ([slug, game]) => ({

                slug,

                title:
                    game.title,

                icon:
                    game.icon,

                description:
                    game.description,

                tools:
                    game.tools.map(
                        toolSlug => ({

                            slug:
                                toolSlug,

                            title:
                                tools[toolSlug].title,

                            icon:
                                tools[toolSlug].icon,

                            description:
                                tools[toolSlug].description,

                            path:
                                `/tools/${toolSlug}`

                        })
                    ),

                path:
                    `/games/${slug}`

            })
        )
    );

});

/* ========================================
   SERVER STATUS API
======================================== */

app.get("/api/status", async (req, res) => {

    const target =
        req.query.url;

    if (!target) {

        return res.json({
            error: "No URL provided."
        });

    }

    try {

        const parsed =
            new URL(target);

        if (
            parsed.protocol !== "http:" &&
            parsed.protocol !== "https:"
        ) {

            return res.json({
                error:
                    "Only HTTP and HTTPS URLs are supported."
            });

        }

        const controller =
            new AbortController();

        const timeout =
            setTimeout(
                () => controller.abort(),
                5000
            );

        let response;

        try {

            response =
                await fetch(
                    parsed.toString(),
                    {
                        method: "HEAD",
                        signal: controller.signal,
                        redirect: "follow"
                    }
                );

        } finally {

            clearTimeout(timeout);

        }

        res.json({

            status:
                response.ok
                    ? "ONLINE"
                    : "RESPONDED",

            code:
                response.status

        });

    } catch {

        res.json({

            status:
                "OFFLINE / UNREACHABLE",

            code:
                0,

            error:
                "The server could not be reached."

        });

    }

});

/* ========================================
   404
======================================== */

app.use((req, res) => {

    res.status(404).send(`

<!DOCTYPE html>

<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>
        404 - Gaming Tools Hub
    </title>

    <link
        rel="stylesheet"
        href="/style.css"
    >

</head>

<body>

${header()}

<main>

<section class="hero">

    <div class="hero-content">

        <span class="eyebrow">
            ERROR
        </span>

        <h1>
            404
        </h1>

        <p>
            The page you requested does not exist.
        </p>

        <div class="hero-actions">

            <a
                href="/"
                class="primary-button"
            >
                ← Back Home
            </a>

        </div>

    </div>

</section>

</main>

${footer()}

</body>

</html>

`);

});

/* ========================================
   START SERVER
======================================== */

app.listen(
    PORT,
    HOST,
    () => {

        console.log("");

        console.log("========================================");
        console.log("       GAMING TOOLS HUB ONLINE");
        console.log("========================================");

        console.log("");

        console.log(
            `URL: http://${HOST}:${PORT}`
        );

        console.log("");

        console.log(
            `SERVER: ${__filename}`
        );

        console.log(
            `PUBLIC: ${PUBLIC_DIR}`
        );

        console.log(
            `INDEX:  ${INDEX_FILE}`
        );

        console.log("");

        console.log("GAMES:");

        Object.keys(games)
        .forEach(
            slug => {

                console.log(
                    `  /games/${slug}`
                );

            }
        );

        console.log("");

        console.log("TOOLS:");

        Object.keys(tools)
        .forEach(
            slug => {

                console.log(
                    `  /tools/${slug}`
                );

            }
        );

        console.log("");

        console.log("========================================");
        console.log("");

    }
);