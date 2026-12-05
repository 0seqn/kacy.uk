const title = "kc’s place";
let index = 0;
let deleting = false;

function typeEffect() {
    if (!deleting) {
        document.title = title.substring(0, ++index);

        if (index === title.length) {
            deleting = true;
            setTimeout(typeEffect, 2000);
            return;
        }
    } else {
        document.title = title.substring(0, --index);

        if (index === 0) {
            deleting = false;
        }
    }

    setTimeout(typeEffect, deleting ? 200 : 300);
}

setTimeout(typeEffect, 1000);