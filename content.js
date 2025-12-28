const FIELD_MAP = {
    firstName: ["legal first name", "first name"],
    middleName: ["middle name"],
    lastName: ["legal last name", "last name"],

    address1: ["address"],
    address2: ["address 2", "address2"],

    city: ["city"],
    state: ["state", "province"],
    postalCode: ["postal code", "zip"],
    country: ["country"],

    primaryPhone: ["primary phone"],
    alternatePhone: ["alternate phone"],

    email: ["email"],
    currentCompany: ["current company", "company"],
    currentTitle: ["current title", "title"]
};


function normalize(text) {
    return (text || "").toLowerCase().trim();
}

function getLabelText(input) {
    let text = "";

    if (input.labels && input.labels.length > 0) {
        text = input.labels[0].innerText;
    } else {
        const wrapper = input.closest("div");
        if (wrapper) {
            const label = wrapper.querySelector("label, span");
            if (label) text = label.innerText;
        }
    }

    return normalize(text || input.placeholder || input.name || "");
}

function matchField(input) {
    const label = getLabelText(input);
    for (const key in FIELD_MAP) {
        if (FIELD_MAP[key].some(k => label.includes(k))) {
            return key;
        }
    }
    return null;
}

function fillInput(input, value) {
    input.focus();
    input.value = value;
    input.dispatchEvent(new Event("input", {bubbles: true}));
    input.dispatchEvent(new Event("change", {bubbles: true}));
}

async function autofill() {
    const {profile} = await browser.storage.local.get("profile");
    if (!profile) return;

    document.querySelectorAll("input, textarea, select").forEach(el => {
        if (el.disabled) return;

        const key = matchField(el);
        if (!key || !profile[key]) return;

        if (el.tagName === "SELECT") {
            fillSelect(el, profile[key]);
        } else if (!el.value) {
            fillInput(el, profile[key]);
        }
    });

}

browser.runtime.onMessage.addListener(msg => {
    if (msg.action === "AUTOFILL") {
        autofill();
    }
});

const observer = new MutationObserver(() => {
    clearTimeout(window.__afTimer);
    window.__afTimer = setTimeout(autofill, 300);
});

function fillSelect(select, value) {
    const options = [...select.options];
    const match = options.find(o =>
        normalize(o.text).includes(normalize(value))
    );

    if (match) {
        select.value = match.value;
        select.dispatchEvent(new Event("change", { bubbles: true }));
    }
}


observer.observe(document.body, {childList: true, subtree: true});
