(function () {
    var STORAGE_KEY = "ted_messages_v2";

    function onReady(fn) {
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", fn);
        } else {
            fn();
        }
    }

    function markActiveNav() {
        var page = document.body.getAttribute("data-page");
        if (!page) {
            return;
        }

        var links = document.querySelectorAll(".nav a[data-link]");
        links.forEach(function (link) {
            if (link.getAttribute("data-link") === page) {
                link.classList.add("active");
            }
        });
    }

    function initClock() {
        var clock = document.getElementById("clock");
        if (!clock) {
            return;
        }

        function tick() {
            var now = new Date();
            clock.textContent = "Current time: " + now.toLocaleString("en-US");
        }

        tick();
        setInterval(tick, 1000);
    }

    function initHelloButton() {
        var helloBtn = document.getElementById("helloBtn");
        if (!helloBtn) {
            return;
        }

        helloBtn.addEventListener("click", function () {
            alert("Welcome to Ted's upgraded website. Keep going, you're doing great.");
        });
    }

    function initRandomImage() {
        var image = document.getElementById("randomImage");
        var refreshBtn = document.getElementById("refreshImageBtn");
        if (!image || !refreshBtn) {
            return;
        }

        refreshBtn.addEventListener("click", function () {
            image.src = "https://picsum.photos/960/460?random=" + Date.now();
        });
    }

    function readMessages() {
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            var data = raw ? JSON.parse(raw) : [];
            return Array.isArray(data) ? data : [];
        } catch (err) {
            return [];
        }
    }

    function writeMessages(messages) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    }

    function renderMessages() {
        var messageList = document.getElementById("messageList");
        var messageHint = document.getElementById("messageHint");
        if (!messageList) {
            return;
        }

        var messages = readMessages();
        messageList.innerHTML = "";

        if (messages.length === 0) {
            if (messageHint) {
                messageHint.classList.remove("is-hidden");
            }
            return;
        }

        if (messageHint) {
            messageHint.classList.add("is-hidden");
        }

        messages.forEach(function (item, index) {
            var li = document.createElement("li");
            li.className = "message-item";

            var content = document.createElement("div");
            var text = document.createElement("p");
            text.className = "message-body";
            text.textContent = item.text;

            var time = document.createElement("p");
            time.className = "message-time";
            time.textContent = item.time;

            content.appendChild(text);
            content.appendChild(time);

            var delBtn = document.createElement("button");
            delBtn.className = "icon-btn";
            delBtn.type = "button";
            delBtn.textContent = "Delete";
            delBtn.addEventListener("click", function () {
                var next = readMessages();
                next.splice(index, 1);
                writeMessages(next);
                renderMessages();
            });

            li.appendChild(content);
            li.appendChild(delBtn);
            messageList.appendChild(li);
        });
    }

    function initMessageBoard() {
        var input = document.getElementById("messageInput");
        var addBtn = document.getElementById("addMessageBtn");
        var clearBtn = document.getElementById("clearMessagesBtn");

        if (!input || !addBtn || !clearBtn) {
            return;
        }

        function addMessage() {
            var value = input.value.trim();
            if (!value) {
                alert("Please enter a message before posting.");
                return;
            }

            var messages = readMessages();
            messages.unshift({
                text: value,
                time: new Date().toLocaleString("en-US")
            });

            writeMessages(messages);
            input.value = "";
            renderMessages();
        }

        addBtn.addEventListener("click", addMessage);
        input.addEventListener("keydown", function (event) {
            if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
                addMessage();
            }
        });

        clearBtn.addEventListener("click", function () {
            if (confirm("Are you sure you want to clear all local messages?")) {
                writeMessages([]);
                renderMessages();
            }
        });

        renderMessages();
    }

    function initProjectSearch() {
        var searchInput = document.getElementById("projectSearch");
        var countLabel = document.getElementById("searchCount");
        var emptyHint = document.getElementById("emptyHint");
        if (!searchInput || !countLabel || !emptyHint) {
            return;
        }

        var items = Array.prototype.slice.call(document.querySelectorAll(".project-item"));

        function filter() {
            var keyword = searchInput.value.trim().toLowerCase();
            var visibleCount = 0;

            items.forEach(function (item) {
                var title = (item.getAttribute("data-title") || "").toLowerCase();
                var tags = (item.getAttribute("data-tags") || "").toLowerCase();
                var match = !keyword || title.indexOf(keyword) > -1 || tags.indexOf(keyword) > -1;

                item.classList.toggle("is-hidden", !match);
                if (match) {
                    visibleCount += 1;
                }
            });

            countLabel.textContent = visibleCount + " matches";
            emptyHint.classList.toggle("is-hidden", visibleCount > 0);
        }

        searchInput.addEventListener("input", filter);
        filter();
    }

    onReady(function () {
        markActiveNav();
        initClock();
        initHelloButton();
        initRandomImage();
        initMessageBoard();
        initProjectSearch();
    });
})();
