document.addEventListener("DOMContentLoaded", function () {

    /* ============================
       Форма заказа
    ============================ */

    const form = document.getElementById("orderForm");

    if (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            const firstName = document.getElementById("firstName").value.trim();
            const lastName = document.getElementById("lastName").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const model = document.getElementById("phoneModel").value;
            const quantity = document.getElementById("quantity").value;
            const comment = document.getElementById("comment").value;

            const emailRegex =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            const phoneRegex =
                /^\+?[0-9]{10,15}$/;

            let message = "";

            if (
                firstName === "" ||
                lastName === "" ||
                !emailRegex.test(email) ||
                !phoneRegex.test(phone)
            ) {

                message =
                    "Данные заполнены некорректно. Проверьте обязательные поля.";

            } else {

                console.log("Имя:", firstName);
                console.log("Фамилия:", lastName);
                console.log("Email:", email);
                console.log("Телефон:", phone);
                console.log("Модель:", model);
                console.log("Количество:", quantity);
                console.log("Комментарий:", comment);

                message =
                    "Заказ успешно обработан и отправлен!";

                form.reset();
            }

            document.getElementById("modalMessage").textContent = message;

            const modal =
                new bootstrap.Modal(document.getElementById("messageModal"));

            modal.show();

        });

    }

    /* ============================
       Проверка Email
    ============================ */

    const emailField = document.getElementById("email");

    if (emailField) {

        emailField.addEventListener("input", function () {

            const regex =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (regex.test(this.value)) {

                this.classList.remove("is-invalid");
                this.classList.add("is-valid");

            } else {

                this.classList.remove("is-valid");
                this.classList.add("is-invalid");

            }

        });

    }

    /* ============================
       Проверка телефона
    ============================ */

    const phoneField = document.getElementById("phone");

    if (phoneField) {

        phoneField.addEventListener("input", function () {

            const regex =
                /^\+?[0-9]{10,15}$/;

            if (regex.test(this.value)) {

                this.classList.remove("is-invalid");
                this.classList.add("is-valid");

            } else {

                this.classList.remove("is-valid");
                this.classList.add("is-invalid");

            }

        });

    }

    /* ============================
       Поиск по каталогу
    ============================ */

    const search = document.getElementById("searchInput");

    if (search) {

        search.addEventListener("keyup", function () {

            const filter =
                this.value.toLowerCase();

            const rows =
                document.querySelectorAll("tbody tr");

            rows.forEach(function (row) {

                const text =
                    row.textContent.toLowerCase();

                if (text.includes(filter)) {

                    row.style.display = "";

                } else {

                    row.style.display = "none";

                }

            });

        });

    }

});