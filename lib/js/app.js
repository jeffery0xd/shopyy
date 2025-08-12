$(function () {
    function init() {
      $(document).click(function () {
        $("oem-currency").removeClass("drop_currency_on");
      });
  
      $('oem-currency oem-currency-label').on('click', function (e) {
        e.stopPropagation();
        $(this).parent().toggleClass("drop_currency_on");
      })
  
      $('oem-currency drop_currency').on('click', function (e) {
        e.stopPropagation();
      })
  
      $('oem-currency web-currency').on('click', function (e) {
        e.stopPropagation();
        currencyPath($(this).data("type"));
      })
  
      function currencyPath(val) {
        const currency = moi.getUrlParam("currency");
        if (currency || location.href.indexOf("theme_id") > -1) {
          location.href = moi.changeURLArg(location.href, "currency", val);
        } else {
          location.href = moi.addURLParam(location.href, "currency", val);
        }
      }
    }
    init()
  
    moi.addEvent("updateBlock", function (e) {
      init()
    })
  })

  window.customTemplateFunc = {
    hexToRgba(hex) {
      hex = hex.replace("#", "");
      const red = parseInt(hex.substring(0, 2), 16);
      const green = parseInt(hex.substring(2, 4), 16);
      const blue = parseInt(hex.substring(4, 6), 16);
      return `${red}, ${green}, ${blue}`;
    },
  };
  
  
  window.switchClass = function switchClass(
    dom,
    name,
    hasFunc,
    notFunc,
    finallyFunc
  ) {
    if (dom.hasClass(name)) {
      dom.removeClass(name);
      if (hasFunc) {
        hasFunc();
      }
    } else {
      dom.addClass(name);
      if (notFunc) {
        notFunc();
      }
    }
    if (finallyFunc) {
      finallyFunc();
    }
  };