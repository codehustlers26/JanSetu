/* ==========================================
   STATE
========================================== */

let currentStep = 1;

let selectedCategory = "";

let selectedFile = null;


/* ==========================================
   ELEMENTS
========================================== */

const steps = document.querySelectorAll(".form-step");

const stepIndicators =
    document.querySelectorAll(".step");

const nextButtons =
    document.querySelectorAll("[data-next]");

const backButtons =
    document.querySelectorAll("[data-back]");


/* ==========================================
   SHOW STEP
========================================== */

function showStep(stepNumber) {

    currentStep = stepNumber;


    /* Hide all steps */

    steps.forEach(step => {

        step.classList.remove("active");

    });


    /* Show selected step */

    const targetStep =
        document.getElementById(
            `step${stepNumber}`
        );

    if (targetStep) {

        targetStep.classList.add("active");

    }


    /* Update step indicators */

    stepIndicators.forEach(indicator => {

        const number =
            Number(indicator.dataset.step);

        indicator.classList.remove(
            "active",
            "completed"
        );

        if (number === stepNumber) {

            indicator.classList.add("active");

        }

        if (number < stepNumber) {

            indicator.classList.add("completed");

            const icon =
                indicator.querySelector(".step-number");

            icon.innerHTML =
                '<i class="fa-solid fa-check"></i>';

        }

        if (number >= stepNumber) {

            const icon =
                indicator.querySelector(".step-number");

            if (!indicator.classList.contains("completed")) {

                icon.textContent = number;

            }

        }

    });


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });


    /* Start AI simulation */

    if (stepNumber === 4) {

        runAIAnalysis();

    }

}


/* ==========================================
   NEXT BUTTONS
========================================== */

nextButtons.forEach(button => {

    button.addEventListener("click", () => {

        const nextStep =
            Number(button.dataset.next);


        /* Step 1 validation */

        if (currentStep === 1) {

            const description =
                document
                    .getElementById("issueDescription")
                    .value
                    .trim();


            if (!selectedCategory) {

                alert(
                    "Please select an issue category."
                );

                return;

            }


            if (description.length < 10) {

                alert(
                    "Please describe the issue in more detail."
                );

                return;

            }

        }


        showStep(nextStep);

    });

});


/* ==========================================
   BACK BUTTONS
========================================== */

backButtons.forEach(button => {

    button.addEventListener("click", () => {

        const previousStep =
            Number(button.dataset.back);

        showStep(previousStep);

    });

});


/* ==========================================
   CATEGORY SELECTION
========================================== */

const categoryCards =
    document.querySelectorAll(".category-card");

categoryCards.forEach(card => {

    card.addEventListener("click", () => {

        categoryCards.forEach(item => {

            item.classList.remove("selected");

        });


        card.classList.add("selected");


        selectedCategory =
            card.dataset.category;


        console.log(
            "Selected category:",
            selectedCategory
        );

    });

});


/* ==========================================
   CHARACTER COUNTER
========================================== */

const description =
    document.getElementById("issueDescription");

const charCount =
    document.getElementById("charCount");


description.addEventListener("input", () => {

    const length =
        description.value.length;

    charCount.textContent =
        `${length} / 500`;

});


/* ==========================================
   FILE UPLOAD
========================================== */

const uploadArea =
    document.getElementById("uploadArea");

const fileInput =
    document.getElementById("fileInput");

const browseBtn =
    document.getElementById("browseBtn");

const filePreview =
    document.getElementById("filePreview");


browseBtn.addEventListener("click", () => {

    fileInput.click();

});


uploadArea.addEventListener("click", event => {

    if (
        event.target === uploadArea ||
        event.target.closest(".upload-icon") ||
        event.target.tagName === "H3" ||
        event.target.tagName === "P"
    ) {

        fileInput.click();

    }

});


fileInput.addEventListener("change", () => {

    if (fileInput.files.length > 0) {

        handleFile(fileInput.files[0]);

    }

});


/* Drag & Drop */

uploadArea.addEventListener(
    "dragover",
    event => {

        event.preventDefault();

        uploadArea.classList.add("dragover");

    }
);


uploadArea.addEventListener(
    "dragleave",
    () => {

        uploadArea.classList.remove(
            "dragover"
        );

    }
);


uploadArea.addEventListener(
    "drop",
    event => {

        event.preventDefault();

        uploadArea.classList.remove(
            "dragover"
        );


        const file =
            event.dataTransfer.files[0];


        if (file) {

            handleFile(file);

        }

    }
);


/* Handle file */

function handleFile(file) {

    if (file.size > 10 * 1024 * 1024) {

        alert(
            "File must be smaller than 10 MB."
        );

        return;

    }


    selectedFile = file;


    filePreview.innerHTML = "";


    let preview = "";


    if (file.type.startsWith("image/")) {

        const image =
            URL.createObjectURL(file);


        preview = `
            <img src="${image}" alt="Evidence">

            <div class="file-info">

                <strong>${file.name}</strong>

                <span>
                    ${(file.size / 1024 / 1024).toFixed(2)}
                    MB
                </span>

            </div>
        `;

    } else {

        preview = `

            <div class="upload-icon">

                <i class="fa-solid fa-file"></i>

            </div>

            <div class="file-info">

                <strong>${file.name}</strong>

                <span>
                    ${(file.size / 1024 / 1024).toFixed(2)}
                    MB
                </span>

            </div>

        `;

    }


    filePreview.innerHTML = preview;


    const removeButton =
        document.createElement("button");


    removeButton.className =
        "remove-file";


    removeButton.innerHTML =
        '<i class="fa-solid fa-xmark"></i>';


    removeButton.addEventListener(
        "click",
        () => {

            selectedFile = null;

            fileInput.value = "";

            filePreview.classList.remove(
                "show"
            );

        }
    );


    filePreview.appendChild(removeButton);


    filePreview.classList.add("show");

}


/* ==========================================
   VOICE BUTTON
========================================== */

const voiceBtn =
    document.getElementById("voiceBtn");

let recording = false;

voiceBtn.addEventListener("click", () => {

    recording = !recording;


    if (recording) {

        voiceBtn.classList.add(
            "recording"
        );

        voiceBtn.innerHTML = `
            <i class="fa-solid fa-stop"></i>
            <span>Stop</span>
        `;

        alert(
            "Voice recording demo started."
        );

    } else {

        voiceBtn.classList.remove(
            "recording"
        );

        voiceBtn.innerHTML = `
            <i class="fa-solid fa-microphone"></i>
            <span>Voice</span>
        `;

    }

});


/* ==========================================
   LOCATION
========================================== */

const locationBtn =
    document.getElementById("locationBtn");

locationBtn.addEventListener("click", () => {

    if (!navigator.geolocation) {

        alert(
            "Geolocation is not supported by your browser."
        );

        return;

    }


    locationBtn.innerHTML = `
        <i class="fa-solid fa-spinner fa-spin"></i>
        Detecting...
    `;


    navigator.geolocation.getCurrentPosition(

        position => {

            console.log(
                "Latitude:",
                position.coords.latitude
            );

            console.log(
                "Longitude:",
                position.coords.longitude
            );


            locationBtn.innerHTML = `
                <i class="fa-solid fa-check"></i>
                Location detected
            `;

        },

        error => {

            console.log(error);


            locationBtn.innerHTML = `
                <i class="fa-solid fa-crosshairs"></i>
                Detect my location
            `;

            alert(
                "Location permission was not granted."
            );

        }

    );

});


/* ==========================================
   AI ANALYSIS SIMULATION
========================================== */

function runAIAnalysis() {

    const progressBar =
        document.getElementById(
            "analysisProgress"
        );

    const status =
        document.getElementById(
            "analysisStatus"
        );

    const result =
        document.getElementById(
            "aiResult"
        );


    progressBar.style.width = "0%";

    result.classList.remove("show");


    const messages = [

        "Reading your description...",

        "Analyzing evidence...",

        "Identifying issue category...",

        "Checking location...",

        "Searching nearby reports...",

        "Preparing recommendation..."

    ];


    let progress = 0;

    let messageIndex = 0;


    const interval =
        setInterval(() => {

            progress += 4;


            progressBar.style.width =
                `${progress}%`;


            if (
                progress % 16 === 0 &&
                messageIndex < messages.length
            ) {

                status.textContent =
                    messages[messageIndex];

                messageIndex++;

            }


            if (progress >= 100) {

                clearInterval(interval);


                status.textContent =
                    "Analysis complete";


                setTimeout(() => {

                    result.classList.add(
                        "show"
                    );

                }, 400);

            }

        }, 80);

}


/* ==========================================
   DUPLICATE CHOICE
========================================== */

const choiceButtons =
    document.querySelectorAll(".choice-btn");


choiceButtons.forEach(button => {

    button.addEventListener("click", () => {

        choiceButtons.forEach(item => {

            item.classList.remove(
                "selected"
            );

        });


        button.classList.add(
            "selected"
        );

    });

});


/* ==========================================
   JOIN EXISTING REPORT
========================================== */

const joinReport =
    document.getElementById(
        "joinReport"
    );


joinReport.addEventListener("click", () => {

    joinReport.classList.add(
        "selected"
    );


    document.getElementById(
        "submitReport"
    ).textContent =
        "Support Existing Report";

});


/* ==========================================
   NEW REPORT
========================================== */

const newReport =
    document.getElementById(
        "newReport"
    );


newReport.addEventListener("click", () => {

    newReport.classList.add(
        "selected"
    );


    document.getElementById(
        "submitReport"
    ).textContent =
        "Submit New Report";

});


/* ==========================================
   SUBMIT REPORT
========================================== */

const submitReport =
    document.getElementById(
        "submitReport"
    );


submitReport.addEventListener("click", () => {

    document.getElementById(
        "step5"
    ).style.display = "none";


    document.getElementById(
        "successScreen"
    ).classList.add("show");


    document.querySelector(
        ".stepper"
    ).style.display = "none";

});


/* ==========================================
   COPY TRACKING ID
========================================== */

const copyId =
    document.getElementById("copyId");


copyId.addEventListener("click", async () => {

    const id =
        "CL-2026-004821";


    try {

        await navigator.clipboard.writeText(id);

        copyId.innerHTML = `
            <i class="fa-solid fa-check"></i>
            Copied
        `;

    } catch {

        alert(
            "Tracking ID: " + id
        );

    }

});


/* ==========================================
   ANOTHER REPORT
========================================== */

const anotherReport =
    document.getElementById(
        "anotherReport"
    );


anotherReport.addEventListener("click", () => {

    location.reload();

});