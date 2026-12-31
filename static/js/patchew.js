function patchew_toggler_onclick(which)
{
    tgt = $(which).parent().find(".card-collapse");
    tgt.collapse("toggle");
    return false;
}
function add_fixed_scroll_events()
{
    $(window).scroll(function() {
        var pre_fixed = $('#pre-fixed');
        var fixed = $('#fixed');
        // add/remove the col-lg-NN attribute to the #fixed element, because
        // "position: fixed" computes the element's width according to the document's
        fixed.toggleClass('fixed ' + fixed.parent().attr('class'),
                          $(window).scrollTop() + 10 >= pre_fixed.offset().top + pre_fixed.height());
    })
}

function copy_to_clipboard(input) {
    if (input.value == '') {
        return;
    }

    var origSelectionStart = input.selectionStart;
    var origSelectionEnd = input.selectionEnd;
    var origFocus = typeof document.activeElement.focus === "function" ? document.activeElement : null;

    // copy the selection.  Note that the old selection is not restored unless
    // an error happens, to give the user feedback that the copy has happened.
    input.focus();
    input.setSelectionRange(0, input.value.length);
    try {
       document.execCommand("copy");
    } catch(e) {
        input.setSelectionRange(origSelectionStart, origSelectionEnd);
        if (origFocus) {
            origFocus.focus();
        }
    }
}

function init_search_help() {
    var toggle = $("#search-help");
    if (!toggle.length) {
        return;
    }

    var content = null;
    var loading = false;

    function hide() {
        toggle.popover("hide");
    }

    function show() {
        var href = toggle.attr("href");
        if (content !== null) {
            toggle.popover("show");
            return;
        }
        if (loading) {
            return;
        }
        loading = true;
        $.get(href, { fragment: 1 }).done(function(html) {
            content = html;
            toggle.popover("show");
        }).fail(function() {
            window.location.href = href;
        }).always(function() {
            loading = false;
        });
    }

    toggle.popover({
        trigger: "manual",
        animation: false,
        html: true,
        placement: "bottom",
        boundary: "viewport",
        container: "body",
        template: '<div class="popover search-help-popover" role="dialog" aria-label="Search help" tabindex="-1">' +
                  '<div class="arrow"></div><div class="popover-body"></div></div>',
        content: function() {
            return content;
        }
    });

    toggle.on("click", function(event) {
        event.preventDefault();
        if (toggle.attr("aria-expanded") === "true") {
            hide();
        } else {
            show();
        }
    }).on("show.bs.popover", function() {
        toggle.attr("aria-expanded", "true");
    }).on("shown.bs.popover", function() {
        var tipId = toggle.attr("aria-describedby");
        toggle.attr("aria-controls", tipId);
        $("#" + tipId).focus();
        $(document).on("keydown.searchHelp", function(event) {
            if (event.key === "Escape" || event.keyCode === 27) {
                hide();
                toggle.focus();
                event.preventDefault();
            }
        }).on("click.searchHelp", function(event) {
            if (!$(event.target).closest(".search-help-popover, #search-help").length) {
                hide();
            }
        });
    }).on("hide.bs.popover", function() {
        toggle.attr("aria-expanded", "false").removeAttr("aria-controls");
        $(document).off(".searchHelp");
    });
}

$(function() {
    init_search_help();
});
