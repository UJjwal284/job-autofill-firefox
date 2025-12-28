const fields = [
    "firstName",
    "middleName",
    "lastName",

    "address1",
    "address2",
    "city",
    "state",
    "postalCode",
    "country",

    "primaryPhone",
    "primaryPhoneType",
    "alternatePhone",
    "alternatePhoneType",

    "email",
    "currentCompany",
    "currentTitle"
];

function loadProfile() {
    browser.storage.local.get("profile").then(({ profile }) => {
        if (!profile) return;

        fields.forEach(field => {
            const el = document.getElementById(field);
            if (el) {
                el.value = profile[field] || "";
            }
        });
    });
}

function saveProfile() {
    const profile = {};

    fields.forEach(field => {
        const el = document.getElementById(field);
        if (el) {
            profile[field] = el.value.trim();
        }
    });

    browser.storage.local.set({ profile });
}

async function triggerAutofill() {
    const tabs = await browser.tabs.query({
        active: true,
        currentWindow: true
    });

    if (!tabs.length) return;

    browser.tabs.sendMessage(tabs[0].id, {
        action: "AUTOFILL"
    });
}

document.addEventListener("DOMContentLoaded", () => {
    loadProfile();

    document.getElementById("save")?.addEventListener("click", saveProfile);
    document.getElementById("fill")?.addEventListener("click", triggerAutofill);
});
