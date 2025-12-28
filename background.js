browser.runtime.onInstalled.addListener(() => {
    browser.storage.local.get("profile").then(data => {
        if (!data.profile) {
            browser.storage.local.set({
                profile: {
                    firstName: "",
                    middleName: "",
                    lastName: "",
                    address1: "",
                    address2: "",
                    city: "",
                    state: "",
                    postalCode: "",
                    country: "",
                    primaryPhone: "",
                    alternatePhone: "",
                    email: "",
                    currentCompany: "",
                    currentTitle: ""
                }
            });
        }
    });
});
