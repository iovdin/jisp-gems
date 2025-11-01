var doc, htmlNS, svgNS, svgTags, htmlTags, prefixable, _attrs, screenWidth, screenHeight, clickCount;

function _once(condition, body) {
  var intervalgEpOAaU;
  return (intervalgEpOAaU = setInterval((function(stop) {
    var _ref;
    if (!!condition()) {
      stop();
      _ref = body();
    } else {
      _ref = undefined;
    }
    return _ref;
  }), 10, (function() {
    return clearInterval(intervalgEpOAaU);
  })));
}
_once;
doc = document;
htmlNS = "http://www.w3.org/1999/xhtml";
svgNS = "http://www.w3.org/2000/svg";

function element(name) {
  var ns, result, _i, _ref;
  var children = 2 <= arguments.length ? [].slice.call(arguments, 1, _i = arguments.length - 0) : (_i = 1, []);
  if ((htmlTags.indexOf(name) >= 0)) {
    _ref = htmlNS;
  } else if (svgTags.indexOf(name) >= 0) {
    _ref = svgNS;
  } else {
    _ref = undefined;
  }
  ns = _ref;
  if ((typeof ns === 'undefined')) throw new Error(("tag is not supported: " + name));
  result = doc.createElementNS(ns, name);
  if (((typeof children[0] === "object") && !(children[0] instanceof doc.defaultView.Element) && !(children[0] instanceof doc.defaultView.Node) && !Array.isArray(children[0]) && !(children[0] instanceof NodeList))) attr(result, children.shift());

  function handleChild() {
    var _ref0;
    if ((typeof arguments[0] === "string" || typeof arguments[0] === "number" || typeof arguments[0] === "boolean")) {
      _ref0 = result.appendChild(doc.createTextNode(String(arguments[0])));
    } else if ((arguments[0] instanceof doc.defaultView.Element) || (arguments[0] instanceof doc.defaultView.Node)) {
      _ref0 = result.appendChild(arguments[0]);
    } else if (Array.isArray(arguments[0]) || (arguments[0] instanceof NodeList)) {
      _ref0 = Array.prototype.slice.call(arguments[0]).forEach(handleChild);
    } else if ((typeof arguments[0] === "undefined") || (arguments[0] === null)) {
      _ref0 = "";
    } else {
      _ref0 = undefined;
      throw new Error(("unknown element: '" + name + "' with children: " + arguments[0]));
    }
    return _ref0;
  }
  handleChild;
  handleChild(children);
  return result;
}
element;

function makeTag(tag) {
  return (function() {
    var _i;
    var params = 1 <= arguments.length ? [].slice.call(arguments, 0, _i = arguments.length - 0) : (_i = 0, []);
    return element.apply(element, [].concat([tag]).concat(params));
  });
}
makeTag;

function defTags(tags, scope) {
  var tag, _i, _res, _ref, _len, _ref0;
  _res = [];
  _ref = tags;
  for (_i = 0, _len = _ref.length; _i < _len; ++_i) {
    tag = _ref[_i];
    if (typeof(_ref0 = (scope[tag] = makeTag(tag))) !== 'undefined') _res.push(_ref0);
  }
  return _res;
}
defTags;
svgTags = "a altGlyph altGlyphDef altGlyphItem animate animateColor animateMotion animateTransform circle clipPath color-profile cursor defs desc ellipse feBlend feColorMatrix feComponentTransfer feComposite feConvolveMatrix feDiffuseLighting feDisplacementMap feDistantLight feFlood feFuncA feFuncB feFuncG feFuncR feGaussianBlur feImage feMerge feMergeNode feMorphology feOffset fePointLight feSpecularLighting feSpotLight feTile feTurbulence filter font font-face font-face-format font-face-name font-face-src font-face-uri foreignObject g glyph glyphRef hkern image line linearGradient marker mask metadata missing-glyph mpath path pattern polygon polyline radialGradient rect script set stop style svg switch symbol text textPath title tref tspan use view vkern".split(" ");
htmlTags = "a abbr address area article aside audio b base bdi bdo big blockquote body br button canvas caption cite code col colgroup data datalist dd del details dfn dialog div dl dt em embed fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hr i img input ins iframe kbd keygen label legend li link main mark menu menuitem meta meter nav noscript object ol optgroup option output p param picture pre progress q rp rt ruby s samp script section select small span source strong style sub summary sup table tbody td textarea tfoot th thead time title tr track u ul var video wbr".split(" ");
defTags(htmlTags, window);
defTags(svgTags, window);

function findElements(selector) {
  var el, _i, _res, _ref, _len, _ref0, _i0, _res0, _ref1, _len0, _ref2;
  if ((typeof selector === "string")) {
    _res = [];
    _ref = doc.querySelectorAll(selector);
    for (_i = 0, _len = _ref.length; _i < _len; ++_i) {
      el = _ref[_i];
      if (typeof el !== 'undefined') _res.push(el);
    }
    _ref0 = _res;
  } else if ((typeof selector === "object") && selector && selector.appendChild) {
    _ref0 = [selector];
  } else if (selector instanceof Array) {
    _res0 = [];
    _ref1 = selector;
    for (_i0 = 0, _len0 = _ref1.length; _i0 < _len0; ++_i0) {
      el = _ref1[_i0];
      if (typeof findElements(el) !== 'undefined') _res0.push(findElements(el));
    }
    _ref0 = (_ref2 = [])["concat"].apply(_ref2, [].concat(_res0)).reduce((function(memo, el) {
      if ((-1 === memo.indexOf(el))) memo.push(el);
      return memo;
    }), []);
  } else {
    _ref0 = [];
  }
  return _ref0;
}
findElements;

function makePairs(array) {
  return array.reduce((function(prev, cur, index, array) {
    if (((index % 2) === 1)) prev.push([array[index - 1], array[index]]);
    return prev;
  }), []);
}
makePairs;
prefixable = "flex flex-direction flex-wrap justify-content align-items flex-grow flex-shrink flex-basis".split(" ");

function cssDeclaration(name, value, prefixed) {
  var _ref, _ref0;
  if (prefixed) {
    if (([].indexOf.call(prefixable, name) >= 0)) {
      _ref = (cssDeclaration(name, value) + cssDeclaration(prefix(name), value));
    } else if ([].indexOf.call(prefixable, value) >= 0) {
      _ref = (cssDeclaration(name, value) + cssDeclaration(name, prefix(value)));
    } else {
      _ref = cssDeclaration(name, value);
    }
    _ref0 = _ref;
  } else {
    _ref0 = ("  " + name + ": " + value + ";\n");
  }
  return _ref0;
}
cssDeclaration;

function setPrefixedStyle(element, name, value) {
  var _ref;
  if (([].indexOf.call(prefixable, name) >= 0)) {
    element.style[dash2camel(name)] = value;
    _ref = (element.style[dash2camel(prefix(name))] = value);
  } else if ([].indexOf.call(prefixable, value) >= 0) {
    element.style[dash2camel(name)] = value;
    _ref = (element.style[dash2camel(name)] = prefix(value));
  } else {
    _ref = (element.style[dash2camel(name)] = value);
  }
  return _ref;
}
setPrefixedStyle;

function getPrefixedStyle(element, name) {
  return (((typeof element !== 'undefined') && (typeof element.style !== 'undefined')) ? ((((typeof element !== 'undefined')(typeof element.style !== 'undefined') && (typeof element.style[name] !== 'undefined')) && element.style[name]) || (((typeof element !== 'undefined')(typeof element.style !== 'undefined') && (typeof element.style[dash2camel(name)] !== 'undefined')) && element.style[dash2camel(name)]) || (((typeof element !== 'undefined')(typeof element.style !== 'undefined') && (typeof element.style[prefix(name)] !== 'undefined')) && element.style[prefix(name)]) || (((typeof element !== 'undefined')(typeof element.style !== 'undefined') && (typeof element.style[dash2camel(prefix(name))] !== 'undefined')) && element.style[dash2camel(prefix(name))])) : undefined);
}
getPrefixedStyle;
_attrs = {};

function attr(selector, params) {
  var _elements, element, _result, handler, _i, _res, _ref, _len, _ref0;
  handler = (function(element) {
    var key, value, _ref, _len;
    if ((typeof params === "string")) return element.getAttribute(camel2dash(key), value);
    _ref = params;
    for (key in _ref) {
      value = _ref[key];
      if ((typeof _attrs[key] === "function")) {
        _attrs[key](element, value);
      } else {
        if (((typeof value === 'undefined') || (value === false || value === null))) {
          element.removeAttribute(camel2dash(key));
        } else if (value === true) {
          element.setAttribute(camel2dash(key), "");
        } else {
          element.setAttribute(camel2dash(key), value);
        }
      }
    }
    element;
    return element;
  });
  _elements = findElements(selector);
  _res = [];
  _ref = _elements;
  for (_i = 0, _len = _ref.length; _i < _len; ++_i) {
    element = _ref[_i];
    handler(element);
    _res.push(undefined);
  }
  _result = _res;
  if ((_elements.length === 0)) {
    _ref0 = undefined;
  } else if (_elements.length === 1) {
    _ref0 = _elements[0];
  } else {
    _ref0 = _elements;
  }
  return _ref0;
}
attr;

function css(selector, value) {
  var _elements, element, _result, handler, _i, _res, _ref, _len, _ref0;
  handler = (function(element) {
    var key, val, pair, _ref, _len, _i, _ref0, _len0;
    if ((typeof value === "object")) {
      _ref = value;
      for (key in _ref) {
        val = _ref[key];
        element.style[key] = val;
      }
    } else if (Array.isArray(value)) {
      _ref0 = makePairs(value);
      for (_i = 0, _len0 = _ref0.length; _i < _len0; ++_i) {
        pair = _ref0[_i];
        element.style[pair[0]] = pair[1];
      }
    } else if (typeof value === "string") {
      css(element, value.split(/\s+/));
    }
    element;
    element;
    return element;
  });
  _elements = findElements(selector);
  _res = [];
  _ref = _elements;
  for (_i = 0, _len = _ref.length; _i < _len; ++_i) {
    element = _ref[_i];
    handler(element);
    _res.push(undefined);
  }
  _result = _res;
  if ((_elements.length === 0)) {
    _ref0 = undefined;
  } else if (_elements.length === 1) {
    _ref0 = _elements[0];
  } else {
    _ref0 = _elements;
  }
  return _ref0;
}
_attrs["css"] = css;

function renderTo(selector) {
  var _elements, element, _result, _i, handler, _i0, _res, _ref, _len, _ref0;
  var elements = 2 <= arguments.length ? [].slice.call(arguments, 1, _i = arguments.length - 0) : (_i = 1, []);
  handler = (function(element) {
    while (element.firstChild) {
      element.removeChild(element.firstChild);
    }

    function handleElement(elements) {
      var _ref;
      if ((typeof elements === "string" || typeof elements === "number")) {
        _ref = element.appendChild(doc.createTextNode(elements));
      } else if ((elements instanceof doc.defaultView.Element) || (elements instanceof doc.defaultView.Node)) {
        _ref = element.appendChild(elements);
      } else if (Array.isArray(elements)) {
        _ref = elements.forEach(handleElement);
      } else if (typeof elements === "undefined") {
        _ref = 0;
      } else {
        _ref = undefined;
        throw new Error(("unknown element: '" + elements));
      }
      return _ref;
    }
    handleElement;
    handleElement(elements);
    return element;
  });
  _elements = findElements(selector);
  _res = [];
  _ref = _elements;
  for (_i0 = 0, _len = _ref.length; _i0 < _len; ++_i0) {
    element = _ref[_i0];
    handler(element);
    _res.push(undefined);
  }
  _result = _res;
  if ((_elements.length === 0)) {
    _ref0 = undefined;
  } else if (_elements.length === 1) {
    _ref0 = _elements[0];
  } else {
    _ref0 = _elements;
  }
  return _ref0;
}
renderTo;

function _getComputedStyle(element, name) {
  var st;
  if ((typeof element === "string")) element = doc.querySelector(element);
  return (((typeof element !== 'undefined') && (typeof element.ownerDocument !== 'undefined') && (typeof element.ownerDocument.defaultView !== 'undefined') && (typeof element.ownerDocument.defaultView.getComputedStyle !== 'undefined')) ? ((st = element.ownerDocument.defaultView.getComputedStyle(element, null)) ? (((typeof st.getPropertyValue(name) !== 'undefined') && st.getPropertyValue(name)) || ((typeof st.getPropertyValue(dash2camel(name)) !== 'undefined') && st.getPropertyValue(dash2camel(name))) || ((typeof st.getPropertyValue(prefix(name)) !== 'undefined') && st.getPropertyValue(prefix(name))) || ((typeof st.getPropertyValue(dash2camel(prefix(name))) !== 'undefined') && st.getPropertyValue(dash2camel(prefix(name))))) : undefined) : undefined);
}
_getComputedStyle;

function _getSpecifiedStyle(element, name) {
  if ((typeof element === "string")) element = doc.querySelector(element);
  return getPrefixedStyle(element, name);
}
_getSpecifiedStyle;

function getStyle(element, name) {
  return (((typeof getSpecifiedStyle(element, name) !== 'undefined') && getSpecifiedStyle(element, name)) || ((typeof _getComputedStyle(element, name) !== 'undefined') && _getComputedStyle(element, name)));
}
getStyle;

function prefix(value) {
  return ("-webkit-" + value);
}
prefix;

function deprefix(value) {
  return (((typeof value === "string") && (value.indexOf("-webkit-") === 0)) ? value.substr(8) : value);
}
deprefix;

function dash2camel(value) {
  return value.replace(/(-\w)/g, (function(match) {
    return match[1].toUpperCase();
  }));
}
dash2camel;

function camel2dash(value) {
  return value.replace(/([A-Z])/g, (function(match) {
    return ("-" + match[0].toLowerCase());
  }));
}
camel2dash;
screenWidth = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
screenHeight = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);

function _on(element, event, callback) {
  element.addEventListener(event, callback);
  return element;
}
_on;

function slugify(str) {
  return str
    .trim()
    .toLowerCase()
    .replace(/\W+/g, " ")
    .trim()
    .replace(/\s+/g, "-");
}
slugify;
clickCount = 0;
_once((function() {
  return (document.readyState === "complete");
}), (function() {
  var tc;
  tc = document.getElementById("tableContents");
  return document.querySelectorAll("h2")
    .forEach((function(it, index) {
      if ((index < 2)) return;
      return tc.appendChild(li(a({
        href: "#" + slugify(it.textContent)
      }, it.textContent)), (it.id = slugify(it.textContent)));
    }));
}));