// البحث عن الكتب والتصفية حسب التصنيف
let searchInput = document.getElementById("search");
let categorySelect = document.getElementById("category");

if (searchInput && categorySelect) {
    let cards = document.querySelectorAll("#book-list .book-card");
    let results = document.getElementById("results");
    let empty = document.getElementById("empty");
    let resetButton = document.getElementById("reset");
    let params = new URLSearchParams(window.location.search);
    let selectedCategory = params.get("category");

    if (selectedCategory === "أدب" || selectedCategory === "تاريخ" || selectedCategory === "فكر") {
        categorySelect.value = selectedCategory;
    }

    function filterBooks() {
        let searchText = searchInput.value.trim().toLowerCase();
        let category = categorySelect.value;
        let count = 0;

        for (let i = 0; i < cards.length; i++) {
            let cardText = cards[i].textContent.toLowerCase();
            let cardCategory = cards[i].getAttribute("data-category");

            if (cardText.includes(searchText) && (category === "all" || cardCategory === category)) {
                cards[i].classList.remove("hidden");
                count++;
            } else {
                cards[i].classList.add("hidden");
            }
        }

        results.textContent = "عدد الكتب: " + count;
        if (count === 0) {
            empty.classList.remove("hidden");
        } else {
            empty.classList.add("hidden");
        }
    }

    searchInput.addEventListener("input", filterBooks);
    categorySelect.addEventListener("change", filterBooks);
    resetButton.addEventListener("click", function () {
        searchInput.value = "";
        categorySelect.value = "all";
        filterBooks();
    });
    filterBooks();
}

// إظهار تفاصيل الكتاب المختار من خلال رقم الكتاب في الرابط
let bookDetails = document.querySelectorAll(".book-detail");
if (bookDetails.length > 0) {
    let params = new URLSearchParams(window.location.search);
    let bookNumber = params.get("book") || "1";
    let selectedBook = document.getElementById("book-" + bookNumber);

    for (let i = 0; i < bookDetails.length; i++) {
        bookDetails[i].classList.add("hidden");
    }

    if (selectedBook) {
        selectedBook.classList.remove("hidden");
        document.title = selectedBook.querySelector("h1").textContent + " | مكتبة اقرأ";
    } else {
        document.getElementById("book-error").classList.remove("hidden");
    }
}

// التحقق من بيانات نموذج التواصل
let contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email");
        let subject = document.getElementById("subject").value;
        let message = document.getElementById("message").value.trim();
        let status = document.getElementById("form-status");
        status.className = "error";

        if (name.length < 3) {
            status.textContent = "يرجى كتابة اسم كامل لا يقل عن ثلاثة أحرف.";
        } else if (email.value.trim() === "" || !email.validity.valid) {
            status.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
        } else if (subject === "") {
            status.textContent = "يرجى اختيار موضوع الرسالة.";
        } else if (message.length < 10) {
            status.textContent = "يرجى كتابة رسالة لا تقل عن عشرة أحرف.";
        } else {
            status.className = "success";
            status.textContent = "تم التحقق من البيانات بنجاح. هذا نموذج تدريبي، ولم تُرسل الرسالة إلى خادم.";
            contactForm.reset();
        }
    });
}
