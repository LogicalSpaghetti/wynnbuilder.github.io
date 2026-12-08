// Example demonstrating that TypeScript is functional and taking a step towards properly abstracting repeated HTML
// TODO: we need to discuss properly how to handle HTML sent from JS; should we use vanilla JS functions, or a more advanced system like SolidJS?
let sidebar = document.getElementById("main-sidebar");
if (sidebar == null) {
    sidebar = document.createElement("div");
    sidebar.id = "main-sidebar";
    sidebar.className = "sidebar dark-7 dark-shadow";
    document.prepend(sidebar);
}

sidebar.innerHTML = (
    '<a href = "../builder/"><img src="../media/icons/new/builder.png" alt = "WynnBuilder" title = "WynnBuilder"><b>WynnBuilder</b></a>\n' +
    '<a href = "../crafter"><img src = "../media/icons/new/crafter.png" alt = "WynnCrafter" title = "WynnCrafter"><b>WynnCrafter</b></a>\n' +
    '<a href = "../items/"><img src = "../media/icons/new/searcher.png" alt = "WynnAtlas" title = "WynnAtlas"><b>WynnAtlas</b></a>\n' +
    '<a href = "../custom/"><img src = "../media/icons/new/custom.png" alt = "WynnCustom" title = "WynnCustom"><b>WynnCustom</b></a>\n' +
    '<a href = "../map/"><img src = "../media/icons/new/compass.png" alt = "WynnGPS" title = "WynnGPS"><b>WynnGPS</b></a>\n' +
    '<a href = "../wynnfo/"><img src = "../media/icons/new/book.png" alt = "Wynnfo" title = "Wynnfo"><b>Wynnfo</b></a>\n' +
    '<a onclick = "toggleIcons()"><img src = "../media/icons/new/reload.png" alt = "" title = "Swap items on page"><b>Swap Icon Style</b></a>\n' +
    '<hr/>\n' +
    '<a href = "https://discord.gg/acNjrW4Uy8" target = "_blank"><img src = "../media/icons/new/blues_builds.png" alt = "Build Listing" title = "Build Search by Blue"><b>Build Listing</b></a>\n' +
    '<a href = "https://discord.gg/CGavnAnerv" target = "_blank"><img src = "../media/icons/discord.png" alt = "WB Discord" title = "WB Discord"><b>WB Discord</b></a>\n'
);
