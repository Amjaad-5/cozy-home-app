$(document).on("pagecreate", "#livingroom", function () {

    $(".lr-filter-btn").on("click", function (e) {
        e.preventDefault();

        var filter = $(this).data("filter");

        $(".lr-filter-btn").removeClass("ui-btn-active");
        $(this).addClass("ui-btn-active");
        $(".lr-product-card").each(function () {

            var category = $(this).data("category");

            if (filter === "all" || category === filter) {
                $(this).show();
            } else {
                $(this).hide();
            }

        });

    });

});

$(document).on("pagecreate", "#bedroom", function () {

    $(".lr-filter-btn").on("click", function (e) {
        e.preventDefault();

        var filter = $(this).data("filter");

        $(".lr-filter-btn").removeClass("ui-btn-active");
        $(this).addClass("ui-btn-active");

        $(".lr-product-card").each(function () {

            var category = $(this).data("category");

            if (filter === "all" || category === filter) {
                $(this).show();
            } else {
                $(this).hide();
            }

        });

    });

});

$(document).on("pagecreate", "#kitchen", function () {

    $(".lr-filter-btn").on("click", function (e) {
        e.preventDefault();

        var filter = $(this).data("filter");

        $(".lr-filter-btn").removeClass("ui-btn-active");
        $(this).addClass("ui-btn-active");

        $(".lr-product-card").each(function () {

            var category = $(this).data("category");

            if (filter === "all" || category === filter) {
                $(this).show();
            } else {
                $(this).hide();
            }

        });

    });

});
$(document).on("pagecreate", "#kids", function () {

    $(".lr-filter-btn").on("click", function (e) {
        e.preventDefault();

        var filter = $(this).data("filter");

        $(".lr-filter-btn").removeClass("ui-btn-active");
        $(this).addClass("ui-btn-active");

        $(".lr-product-card").each(function () {

            var category = $(this).data("category");

            if (filter === "all" || category === filter) {
                $(this).show();
            } else {
                $(this).hide();
            }

        });

    });

});

