(function () {
  const h = document.createElement("link").relList;
  if (h && h.supports && h.supports("modulepreload")) return;
  for (const x of document.querySelectorAll('link[rel="modulepreload"]')) y(x);
  new MutationObserver((x) => {
    for (const w of x)
      if (w.type === "childList")
        for (const z of w.addedNodes)
          z.tagName === "LINK" && z.rel === "modulepreload" && y(z);
  }).observe(document, { childList: !0, subtree: !0 });
  function s(x) {
    const w = {};
    return (
      x.integrity && (w.integrity = x.integrity),
      x.referrerPolicy && (w.referrerPolicy = x.referrerPolicy),
      x.crossOrigin === "use-credentials"
        ? (w.credentials = "include")
        : x.crossOrigin === "anonymous"
        ? (w.credentials = "omit")
        : (w.credentials = "same-origin"),
      w
    );
  }
  function y(x) {
    if (x.ep) return;
    x.ep = !0;
    const w = s(x);
    fetch(x.href, w);
  }
})();
function od(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default")
    ? a.default
    : a;
}
var Mi = { exports: {} },
  Nr = {},
  Oi = { exports: {} },
  b = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Fa;
function id() {
  if (Fa) return b;
  Fa = 1;
  var a = Symbol.for("react.element"),
    h = Symbol.for("react.portal"),
    s = Symbol.for("react.fragment"),
    y = Symbol.for("react.strict_mode"),
    x = Symbol.for("react.profiler"),
    w = Symbol.for("react.provider"),
    z = Symbol.for("react.context"),
    _ = Symbol.for("react.forward_ref"),
    I = Symbol.for("react.suspense"),
    A = Symbol.for("react.memo"),
    $ = Symbol.for("react.lazy"),
    B = Symbol.iterator;
  function Q(d) {
    return d === null || typeof d != "object"
      ? null
      : ((d = (B && d[B]) || d["@@iterator"]),
        typeof d == "function" ? d : null);
  }
  var re = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    se = Object.assign,
    W = {};
  function D(d, S, K) {
    (this.props = d),
      (this.context = S),
      (this.refs = W),
      (this.updater = K || re);
  }
  (D.prototype.isReactComponent = {}),
    (D.prototype.setState = function (d, S) {
      if (typeof d != "object" && typeof d != "function" && d != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, d, S, "setState");
    }),
    (D.prototype.forceUpdate = function (d) {
      this.updater.enqueueForceUpdate(this, d, "forceUpdate");
    });
  function ue() {}
  ue.prototype = D.prototype;
  function fe(d, S, K) {
    (this.props = d),
      (this.context = S),
      (this.refs = W),
      (this.updater = K || re);
  }
  var J = (fe.prototype = new ue());
  (J.constructor = fe), se(J, D.prototype), (J.isPureReactComponent = !0);
  var Y = Array.isArray,
    Oe = Object.prototype.hasOwnProperty,
    je = { current: null },
    Te = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Be(d, S, K) {
    var X,
      ee = {},
      te = null,
      ae = null;
    if (S != null)
      for (X in (S.ref !== void 0 && (ae = S.ref),
      S.key !== void 0 && (te = "" + S.key),
      S))
        Oe.call(S, X) && !Te.hasOwnProperty(X) && (ee[X] = S[X]);
    var oe = arguments.length - 2;
    if (oe === 1) ee.children = K;
    else if (1 < oe) {
      for (var ge = Array(oe), Je = 0; Je < oe; Je++)
        ge[Je] = arguments[Je + 2];
      ee.children = ge;
    }
    if (d && d.defaultProps)
      for (X in ((oe = d.defaultProps), oe))
        ee[X] === void 0 && (ee[X] = oe[X]);
    return {
      $$typeof: a,
      type: d,
      key: te,
      ref: ae,
      props: ee,
      _owner: je.current,
    };
  }
  function rt(d, S) {
    return {
      $$typeof: a,
      type: d.type,
      key: S,
      ref: d.ref,
      props: d.props,
      _owner: d._owner,
    };
  }
  function Ye(d) {
    return typeof d == "object" && d !== null && d.$$typeof === a;
  }
  function ct(d) {
    var S = { "=": "=0", ":": "=2" };
    return (
      "$" +
      d.replace(/[=:]/g, function (K) {
        return S[K];
      })
    );
  }
  var Z = /\/+/g;
  function Ie(d, S) {
    return typeof d == "object" && d !== null && d.key != null
      ? ct("" + d.key)
      : S.toString(36);
  }
  function De(d, S, K, X, ee) {
    var te = typeof d;
    (te === "undefined" || te === "boolean") && (d = null);
    var ae = !1;
    if (d === null) ae = !0;
    else
      switch (te) {
        case "string":
        case "number":
          ae = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case a:
            case h:
              ae = !0;
          }
      }
    if (ae)
      return (
        (ae = d),
        (ee = ee(ae)),
        (d = X === "" ? "." + Ie(ae, 0) : X),
        Y(ee)
          ? ((K = ""),
            d != null && (K = d.replace(Z, "$&/") + "/"),
            De(ee, S, K, "", function (Je) {
              return Je;
            }))
          : ee != null &&
            (Ye(ee) &&
              (ee = rt(
                ee,
                K +
                  (!ee.key || (ae && ae.key === ee.key)
                    ? ""
                    : ("" + ee.key).replace(Z, "$&/") + "/") +
                  d
              )),
            S.push(ee)),
        1
      );
    if (((ae = 0), (X = X === "" ? "." : X + ":"), Y(d)))
      for (var oe = 0; oe < d.length; oe++) {
        te = d[oe];
        var ge = X + Ie(te, oe);
        ae += De(te, S, K, ge, ee);
      }
    else if (((ge = Q(d)), typeof ge == "function"))
      for (d = ge.call(d), oe = 0; !(te = d.next()).done; )
        (te = te.value), (ge = X + Ie(te, oe++)), (ae += De(te, S, K, ge, ee));
    else if (te === "object")
      throw (
        ((S = String(d)),
        Error(
          "Objects are not valid as a React child (found: " +
            (S === "[object Object]"
              ? "object with keys {" + Object.keys(d).join(", ") + "}"
              : S) +
            "). If you meant to render a collection of children, use an array instead."
        ))
      );
    return ae;
  }
  function Ze(d, S, K) {
    if (d == null) return d;
    var X = [],
      ee = 0;
    return (
      De(d, X, "", "", function (te) {
        return S.call(K, te, ee++);
      }),
      X
    );
  }
  function Ee(d) {
    if (d._status === -1) {
      var S = d._result;
      (S = S()),
        S.then(
          function (K) {
            (d._status === 0 || d._status === -1) &&
              ((d._status = 1), (d._result = K));
          },
          function (K) {
            (d._status === 0 || d._status === -1) &&
              ((d._status = 2), (d._result = K));
          }
        ),
        d._status === -1 && ((d._status = 0), (d._result = S));
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var de = { current: null },
    j = { transition: null },
    F = {
      ReactCurrentDispatcher: de,
      ReactCurrentBatchConfig: j,
      ReactCurrentOwner: je,
    };
  function R() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return (
    (b.Children = {
      map: Ze,
      forEach: function (d, S, K) {
        Ze(
          d,
          function () {
            S.apply(this, arguments);
          },
          K
        );
      },
      count: function (d) {
        var S = 0;
        return (
          Ze(d, function () {
            S++;
          }),
          S
        );
      },
      toArray: function (d) {
        return (
          Ze(d, function (S) {
            return S;
          }) || []
        );
      },
      only: function (d) {
        if (!Ye(d))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return d;
      },
    }),
    (b.Component = D),
    (b.Fragment = s),
    (b.Profiler = x),
    (b.PureComponent = fe),
    (b.StrictMode = y),
    (b.Suspense = I),
    (b.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = F),
    (b.act = R),
    (b.cloneElement = function (d, S, K) {
      if (d == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            d +
            "."
        );
      var X = se({}, d.props),
        ee = d.key,
        te = d.ref,
        ae = d._owner;
      if (S != null) {
        if (
          (S.ref !== void 0 && ((te = S.ref), (ae = je.current)),
          S.key !== void 0 && (ee = "" + S.key),
          d.type && d.type.defaultProps)
        )
          var oe = d.type.defaultProps;
        for (ge in S)
          Oe.call(S, ge) &&
            !Te.hasOwnProperty(ge) &&
            (X[ge] = S[ge] === void 0 && oe !== void 0 ? oe[ge] : S[ge]);
      }
      var ge = arguments.length - 2;
      if (ge === 1) X.children = K;
      else if (1 < ge) {
        oe = Array(ge);
        for (var Je = 0; Je < ge; Je++) oe[Je] = arguments[Je + 2];
        X.children = oe;
      }
      return {
        $$typeof: a,
        type: d.type,
        key: ee,
        ref: te,
        props: X,
        _owner: ae,
      };
    }),
    (b.createContext = function (d) {
      return (
        (d = {
          $$typeof: z,
          _currentValue: d,
          _currentValue2: d,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (d.Provider = { $$typeof: w, _context: d }),
        (d.Consumer = d)
      );
    }),
    (b.createElement = Be),
    (b.createFactory = function (d) {
      var S = Be.bind(null, d);
      return (S.type = d), S;
    }),
    (b.createRef = function () {
      return { current: null };
    }),
    (b.forwardRef = function (d) {
      return { $$typeof: _, render: d };
    }),
    (b.isValidElement = Ye),
    (b.lazy = function (d) {
      return { $$typeof: $, _payload: { _status: -1, _result: d }, _init: Ee };
    }),
    (b.memo = function (d, S) {
      return { $$typeof: A, type: d, compare: S === void 0 ? null : S };
    }),
    (b.startTransition = function (d) {
      var S = j.transition;
      j.transition = {};
      try {
        d();
      } finally {
        j.transition = S;
      }
    }),
    (b.unstable_act = R),
    (b.useCallback = function (d, S) {
      return de.current.useCallback(d, S);
    }),
    (b.useContext = function (d) {
      return de.current.useContext(d);
    }),
    (b.useDebugValue = function () {}),
    (b.useDeferredValue = function (d) {
      return de.current.useDeferredValue(d);
    }),
    (b.useEffect = function (d, S) {
      return de.current.useEffect(d, S);
    }),
    (b.useId = function () {
      return de.current.useId();
    }),
    (b.useImperativeHandle = function (d, S, K) {
      return de.current.useImperativeHandle(d, S, K);
    }),
    (b.useInsertionEffect = function (d, S) {
      return de.current.useInsertionEffect(d, S);
    }),
    (b.useLayoutEffect = function (d, S) {
      return de.current.useLayoutEffect(d, S);
    }),
    (b.useMemo = function (d, S) {
      return de.current.useMemo(d, S);
    }),
    (b.useReducer = function (d, S, K) {
      return de.current.useReducer(d, S, K);
    }),
    (b.useRef = function (d) {
      return de.current.useRef(d);
    }),
    (b.useState = function (d) {
      return de.current.useState(d);
    }),
    (b.useSyncExternalStore = function (d, S, K) {
      return de.current.useSyncExternalStore(d, S, K);
    }),
    (b.useTransition = function () {
      return de.current.useTransition();
    }),
    (b.version = "18.3.1"),
    b
  );
}
var Aa;
function Bi() {
  return Aa || ((Aa = 1), (Oi.exports = id())), Oi.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Ua;
function ud() {
  if (Ua) return Nr;
  Ua = 1;
  var a = Bi(),
    h = Symbol.for("react.element"),
    s = Symbol.for("react.fragment"),
    y = Object.prototype.hasOwnProperty,
    x = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    w = { key: !0, ref: !0, __self: !0, __source: !0 };
  function z(_, I, A) {
    var $,
      B = {},
      Q = null,
      re = null;
    A !== void 0 && (Q = "" + A),
      I.key !== void 0 && (Q = "" + I.key),
      I.ref !== void 0 && (re = I.ref);
    for ($ in I) y.call(I, $) && !w.hasOwnProperty($) && (B[$] = I[$]);
    if (_ && _.defaultProps)
      for ($ in ((I = _.defaultProps), I)) B[$] === void 0 && (B[$] = I[$]);
    return {
      $$typeof: h,
      type: _,
      key: Q,
      ref: re,
      props: B,
      _owner: x.current,
    };
  }
  return (Nr.Fragment = s), (Nr.jsx = z), (Nr.jsxs = z), Nr;
}
var Va;
function sd() {
  return Va || ((Va = 1), (Mi.exports = ud())), Mi.exports;
}
var v = sd(),
  le = Bi();
const ad = od(le);
var Al = {},
  Ii = { exports: {} },
  Xe = {},
  Di = { exports: {} },
  Fi = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Ba;
function cd() {
  return (
    Ba ||
      ((Ba = 1),
      (function (a) {
        function h(j, F) {
          var R = j.length;
          j.push(F);
          e: for (; 0 < R; ) {
            var d = (R - 1) >>> 1,
              S = j[d];
            if (0 < x(S, F)) (j[d] = F), (j[R] = S), (R = d);
            else break e;
          }
        }
        function s(j) {
          return j.length === 0 ? null : j[0];
        }
        function y(j) {
          if (j.length === 0) return null;
          var F = j[0],
            R = j.pop();
          if (R !== F) {
            j[0] = R;
            e: for (var d = 0, S = j.length, K = S >>> 1; d < K; ) {
              var X = 2 * (d + 1) - 1,
                ee = j[X],
                te = X + 1,
                ae = j[te];
              if (0 > x(ee, R))
                te < S && 0 > x(ae, ee)
                  ? ((j[d] = ae), (j[te] = R), (d = te))
                  : ((j[d] = ee), (j[X] = R), (d = X));
              else if (te < S && 0 > x(ae, R))
                (j[d] = ae), (j[te] = R), (d = te);
              else break e;
            }
          }
          return F;
        }
        function x(j, F) {
          var R = j.sortIndex - F.sortIndex;
          return R !== 0 ? R : j.id - F.id;
        }
        if (
          typeof performance == "object" &&
          typeof performance.now == "function"
        ) {
          var w = performance;
          a.unstable_now = function () {
            return w.now();
          };
        } else {
          var z = Date,
            _ = z.now();
          a.unstable_now = function () {
            return z.now() - _;
          };
        }
        var I = [],
          A = [],
          $ = 1,
          B = null,
          Q = 3,
          re = !1,
          se = !1,
          W = !1,
          D = typeof setTimeout == "function" ? setTimeout : null,
          ue = typeof clearTimeout == "function" ? clearTimeout : null,
          fe = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" &&
          navigator.scheduling !== void 0 &&
          navigator.scheduling.isInputPending !== void 0 &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function J(j) {
          for (var F = s(A); F !== null; ) {
            if (F.callback === null) y(A);
            else if (F.startTime <= j)
              y(A), (F.sortIndex = F.expirationTime), h(I, F);
            else break;
            F = s(A);
          }
        }
        function Y(j) {
          if (((W = !1), J(j), !se))
            if (s(I) !== null) (se = !0), Ee(Oe);
            else {
              var F = s(A);
              F !== null && de(Y, F.startTime - j);
            }
        }
        function Oe(j, F) {
          (se = !1), W && ((W = !1), ue(Be), (Be = -1)), (re = !0);
          var R = Q;
          try {
            for (
              J(F), B = s(I);
              B !== null && (!(B.expirationTime > F) || (j && !ct()));

            ) {
              var d = B.callback;
              if (typeof d == "function") {
                (B.callback = null), (Q = B.priorityLevel);
                var S = d(B.expirationTime <= F);
                (F = a.unstable_now()),
                  typeof S == "function"
                    ? (B.callback = S)
                    : B === s(I) && y(I),
                  J(F);
              } else y(I);
              B = s(I);
            }
            if (B !== null) var K = !0;
            else {
              var X = s(A);
              X !== null && de(Y, X.startTime - F), (K = !1);
            }
            return K;
          } finally {
            (B = null), (Q = R), (re = !1);
          }
        }
        var je = !1,
          Te = null,
          Be = -1,
          rt = 5,
          Ye = -1;
        function ct() {
          return !(a.unstable_now() - Ye < rt);
        }
        function Z() {
          if (Te !== null) {
            var j = a.unstable_now();
            Ye = j;
            var F = !0;
            try {
              F = Te(!0, j);
            } finally {
              F ? Ie() : ((je = !1), (Te = null));
            }
          } else je = !1;
        }
        var Ie;
        if (typeof fe == "function")
          Ie = function () {
            fe(Z);
          };
        else if (typeof MessageChannel < "u") {
          var De = new MessageChannel(),
            Ze = De.port2;
          (De.port1.onmessage = Z),
            (Ie = function () {
              Ze.postMessage(null);
            });
        } else
          Ie = function () {
            D(Z, 0);
          };
        function Ee(j) {
          (Te = j), je || ((je = !0), Ie());
        }
        function de(j, F) {
          Be = D(function () {
            j(a.unstable_now());
          }, F);
        }
        (a.unstable_IdlePriority = 5),
          (a.unstable_ImmediatePriority = 1),
          (a.unstable_LowPriority = 4),
          (a.unstable_NormalPriority = 3),
          (a.unstable_Profiling = null),
          (a.unstable_UserBlockingPriority = 2),
          (a.unstable_cancelCallback = function (j) {
            j.callback = null;
          }),
          (a.unstable_continueExecution = function () {
            se || re || ((se = !0), Ee(Oe));
          }),
          (a.unstable_forceFrameRate = function (j) {
            0 > j || 125 < j
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
                )
              : (rt = 0 < j ? Math.floor(1e3 / j) : 5);
          }),
          (a.unstable_getCurrentPriorityLevel = function () {
            return Q;
          }),
          (a.unstable_getFirstCallbackNode = function () {
            return s(I);
          }),
          (a.unstable_next = function (j) {
            switch (Q) {
              case 1:
              case 2:
              case 3:
                var F = 3;
                break;
              default:
                F = Q;
            }
            var R = Q;
            Q = F;
            try {
              return j();
            } finally {
              Q = R;
            }
          }),
          (a.unstable_pauseExecution = function () {}),
          (a.unstable_requestPaint = function () {}),
          (a.unstable_runWithPriority = function (j, F) {
            switch (j) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                j = 3;
            }
            var R = Q;
            Q = j;
            try {
              return F();
            } finally {
              Q = R;
            }
          }),
          (a.unstable_scheduleCallback = function (j, F, R) {
            var d = a.unstable_now();
            switch (
              (typeof R == "object" && R !== null
                ? ((R = R.delay),
                  (R = typeof R == "number" && 0 < R ? d + R : d))
                : (R = d),
              j)
            ) {
              case 1:
                var S = -1;
                break;
              case 2:
                S = 250;
                break;
              case 5:
                S = 1073741823;
                break;
              case 4:
                S = 1e4;
                break;
              default:
                S = 5e3;
            }
            return (
              (S = R + S),
              (j = {
                id: $++,
                callback: F,
                priorityLevel: j,
                startTime: R,
                expirationTime: S,
                sortIndex: -1,
              }),
              R > d
                ? ((j.sortIndex = R),
                  h(A, j),
                  s(I) === null &&
                    j === s(A) &&
                    (W ? (ue(Be), (Be = -1)) : (W = !0), de(Y, R - d)))
                : ((j.sortIndex = S), h(I, j), se || re || ((se = !0), Ee(Oe))),
              j
            );
          }),
          (a.unstable_shouldYield = ct),
          (a.unstable_wrapCallback = function (j) {
            var F = Q;
            return function () {
              var R = Q;
              Q = F;
              try {
                return j.apply(this, arguments);
              } finally {
                Q = R;
              }
            };
          });
      })(Fi)),
    Fi
  );
}
var $a;
function fd() {
  return $a || (($a = 1), (Di.exports = cd())), Di.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Wa;
function dd() {
  if (Wa) return Xe;
  Wa = 1;
  var a = Bi(),
    h = fd();
  function s(e) {
    for (
      var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
        n = 1;
      n < arguments.length;
      n++
    )
      t += "&args[]=" + encodeURIComponent(arguments[n]);
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var y = new Set(),
    x = {};
  function w(e, t) {
    z(e, t), z(e + "Capture", t);
  }
  function z(e, t) {
    for (x[e] = t, e = 0; e < t.length; e++) y.add(t[e]);
  }
  var _ = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    I = Object.prototype.hasOwnProperty,
    A =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    $ = {},
    B = {};
  function Q(e) {
    return I.call(B, e)
      ? !0
      : I.call($, e)
      ? !1
      : A.test(e)
      ? (B[e] = !0)
      : (($[e] = !0), !1);
  }
  function re(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r
          ? !1
          : n !== null
          ? !n.acceptsBooleans
          : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function se(e, t, n, r) {
    if (t === null || typeof t > "u" || re(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null)
      switch (n.type) {
        case 3:
          return !t;
        case 4:
          return t === !1;
        case 5:
          return isNaN(t);
        case 6:
          return isNaN(t) || 1 > t;
      }
    return !1;
  }
  function W(e, t, n, r, l, o, i) {
    (this.acceptsBooleans = t === 2 || t === 3 || t === 4),
      (this.attributeName = r),
      (this.attributeNamespace = l),
      (this.mustUseProperty = n),
      (this.propertyName = e),
      (this.type = t),
      (this.sanitizeURL = o),
      (this.removeEmptyString = i);
  }
  var D = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (e) {
      D[e] = new W(e, 0, !1, e, null, !1, !1);
    }),
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (e) {
      var t = e[0];
      D[t] = new W(t, 1, !1, e[1], null, !1, !1);
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(function (
      e
    ) {
      D[e] = new W(e, 2, !1, e.toLowerCase(), null, !1, !1);
    }),
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (e) {
      D[e] = new W(e, 2, !1, e, null, !1, !1);
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (e) {
        D[e] = new W(e, 3, !1, e.toLowerCase(), null, !1, !1);
      }),
    ["checked", "multiple", "muted", "selected"].forEach(function (e) {
      D[e] = new W(e, 3, !0, e, null, !1, !1);
    }),
    ["capture", "download"].forEach(function (e) {
      D[e] = new W(e, 4, !1, e, null, !1, !1);
    }),
    ["cols", "rows", "size", "span"].forEach(function (e) {
      D[e] = new W(e, 6, !1, e, null, !1, !1);
    }),
    ["rowSpan", "start"].forEach(function (e) {
      D[e] = new W(e, 5, !1, e.toLowerCase(), null, !1, !1);
    });
  var ue = /[\-:]([a-z])/g;
  function fe(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (e) {
      var t = e.replace(ue, fe);
      D[t] = new W(t, 1, !1, e, null, !1, !1);
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (e) {
        var t = e.replace(ue, fe);
        D[t] = new W(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
      }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
      var t = e.replace(ue, fe);
      D[t] = new W(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
    }),
    ["tabIndex", "crossOrigin"].forEach(function (e) {
      D[e] = new W(e, 1, !1, e.toLowerCase(), null, !1, !1);
    }),
    (D.xlinkHref = new W(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1
    )),
    ["src", "href", "action", "formAction"].forEach(function (e) {
      D[e] = new W(e, 1, !1, e.toLowerCase(), null, !0, !0);
    });
  function J(e, t, n, r) {
    var l = D.hasOwnProperty(t) ? D[t] : null;
    (l !== null
      ? l.type !== 0
      : r ||
        !(2 < t.length) ||
        (t[0] !== "o" && t[0] !== "O") ||
        (t[1] !== "n" && t[1] !== "N")) &&
      (se(t, n, l, r) && (n = null),
      r || l === null
        ? Q(t) &&
          (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
        : l.mustUseProperty
        ? (e[l.propertyName] = n === null ? (l.type === 3 ? !1 : "") : n)
        : ((t = l.attributeName),
          (r = l.attributeNamespace),
          n === null
            ? e.removeAttribute(t)
            : ((l = l.type),
              (n = l === 3 || (l === 4 && n === !0) ? "" : "" + n),
              r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var Y = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    Oe = Symbol.for("react.element"),
    je = Symbol.for("react.portal"),
    Te = Symbol.for("react.fragment"),
    Be = Symbol.for("react.strict_mode"),
    rt = Symbol.for("react.profiler"),
    Ye = Symbol.for("react.provider"),
    ct = Symbol.for("react.context"),
    Z = Symbol.for("react.forward_ref"),
    Ie = Symbol.for("react.suspense"),
    De = Symbol.for("react.suspense_list"),
    Ze = Symbol.for("react.memo"),
    Ee = Symbol.for("react.lazy"),
    de = Symbol.for("react.offscreen"),
    j = Symbol.iterator;
  function F(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (j && e[j]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var R = Object.assign,
    d;
  function S(e) {
    if (d === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        d = (t && t[1]) || "";
      }
    return (
      `
` +
      d +
      e
    );
  }
  var K = !1;
  function X(e, t) {
    if (!e || K) return "";
    K = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t)
        if (
          ((t = function () {
            throw Error();
          }),
          Object.defineProperty(t.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(t, []);
          } catch (g) {
            var r = g;
          }
          Reflect.construct(e, [], t);
        } else {
          try {
            t.call();
          } catch (g) {
            r = g;
          }
          e.call(t.prototype);
        }
      else {
        try {
          throw Error();
        } catch (g) {
          r = g;
        }
        e();
      }
    } catch (g) {
      if (g && r && typeof g.stack == "string") {
        for (
          var l = g.stack.split(`
`),
            o = r.stack.split(`
`),
            i = l.length - 1,
            u = o.length - 1;
          1 <= i && 0 <= u && l[i] !== o[u];

        )
          u--;
        for (; 1 <= i && 0 <= u; i--, u--)
          if (l[i] !== o[u]) {
            if (i !== 1 || u !== 1)
              do
                if ((i--, u--, 0 > u || l[i] !== o[u])) {
                  var c =
                    `
` + l[i].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      c.includes("<anonymous>") &&
                      (c = c.replace("<anonymous>", e.displayName)),
                    c
                  );
                }
              while (1 <= i && 0 <= u);
            break;
          }
      }
    } finally {
      (K = !1), (Error.prepareStackTrace = n);
    }
    return (e = e ? e.displayName || e.name : "") ? S(e) : "";
  }
  function ee(e) {
    switch (e.tag) {
      case 5:
        return S(e.type);
      case 16:
        return S("Lazy");
      case 13:
        return S("Suspense");
      case 19:
        return S("SuspenseList");
      case 0:
      case 2:
      case 15:
        return (e = X(e.type, !1)), e;
      case 11:
        return (e = X(e.type.render, !1)), e;
      case 1:
        return (e = X(e.type, !0)), e;
      default:
        return "";
    }
  }
  function te(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Te:
        return "Fragment";
      case je:
        return "Portal";
      case rt:
        return "Profiler";
      case Be:
        return "StrictMode";
      case Ie:
        return "Suspense";
      case De:
        return "SuspenseList";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ct:
          return (e.displayName || "Context") + ".Consumer";
        case Ye:
          return (e._context.displayName || "Context") + ".Provider";
        case Z:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case Ze:
          return (
            (t = e.displayName || null), t !== null ? t : te(e.type) || "Memo"
          );
        case Ee:
          (t = e._payload), (e = e._init);
          try {
            return te(e(t));
          } catch {}
      }
    return null;
  }
  function ae(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (e = t.render),
          (e = e.displayName || e.name || ""),
          t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
        );
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return te(t);
      case 8:
        return t === Be ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function oe(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function ge(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function Je(e) {
    var t = ge(e) ? "checked" : "value",
      n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
      r = "" + e[t];
    if (
      !e.hasOwnProperty(t) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var l = n.get,
        o = n.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return l.call(this);
          },
          set: function (i) {
            (r = "" + i), o.call(this, i);
          },
        }),
        Object.defineProperty(e, t, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return r;
          },
          setValue: function (i) {
            r = "" + i;
          },
          stopTracking: function () {
            (e._valueTracker = null), delete e[t];
          },
        }
      );
    }
  }
  function zr(e) {
    e._valueTracker || (e._valueTracker = Je(e));
  }
  function Wi(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
      r = "";
    return (
      e && (r = ge(e) ? (e.checked ? "true" : "false") : e.value),
      (e = r),
      e !== n ? (t.setValue(e), !0) : !1
    );
  }
  function Pr(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Ul(e, t) {
    var n = t.checked;
    return R({}, t, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: n ?? e._wrapperState.initialChecked,
    });
  }
  function Hi(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue,
      r = t.checked != null ? t.checked : t.defaultChecked;
    (n = oe(t.value != null ? t.value : n)),
      (e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled:
          t.type === "checkbox" || t.type === "radio"
            ? t.checked != null
            : t.value != null,
      });
  }
  function Qi(e, t) {
    (t = t.checked), t != null && J(e, "checked", t, !1);
  }
  function Vl(e, t) {
    Qi(e, t);
    var n = oe(t.value),
      r = t.type;
    if (n != null)
      r === "number"
        ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
        : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value")
      ? Bl(e, t.type, n)
      : t.hasOwnProperty("defaultValue") && Bl(e, t.type, oe(t.defaultValue)),
      t.checked == null &&
        t.defaultChecked != null &&
        (e.defaultChecked = !!t.defaultChecked);
  }
  function Gi(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (
        !(
          (r !== "submit" && r !== "reset") ||
          (t.value !== void 0 && t.value !== null)
        )
      )
        return;
      (t = "" + e._wrapperState.initialValue),
        n || t === e.value || (e.value = t),
        (e.defaultValue = t);
    }
    (n = e.name),
      n !== "" && (e.name = ""),
      (e.defaultChecked = !!e._wrapperState.initialChecked),
      n !== "" && (e.name = n);
  }
  function Bl(e, t, n) {
    (t !== "number" || Pr(e.ownerDocument) !== e) &&
      (n == null
        ? (e.defaultValue = "" + e._wrapperState.initialValue)
        : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Vn = Array.isArray;
  function pn(e, t, n, r) {
    if (((e = e.options), t)) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++)
        (l = t.hasOwnProperty("$" + e[n].value)),
          e[n].selected !== l && (e[n].selected = l),
          l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + oe(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          (e[l].selected = !0), r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function $l(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(s(91));
    return R({}, t, {
      value: void 0,
      defaultValue: void 0,
      children: "" + e._wrapperState.initialValue,
    });
  }
  function Ki(e, t) {
    var n = t.value;
    if (n == null) {
      if (((n = t.children), (t = t.defaultValue), n != null)) {
        if (t != null) throw Error(s(92));
        if (Vn(n)) {
          if (1 < n.length) throw Error(s(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), (n = t);
    }
    e._wrapperState = { initialValue: oe(n) };
  }
  function bi(e, t) {
    var n = oe(t.value),
      r = oe(t.defaultValue);
    n != null &&
      ((n = "" + n),
      n !== e.value && (e.value = n),
      t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
      r != null && (e.defaultValue = "" + r);
  }
  function Xi(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue &&
      t !== "" &&
      t !== null &&
      (e.value = t);
  }
  function Yi(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Wl(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml"
      ? Yi(t)
      : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : e;
  }
  var Rr,
    Zi = (function (e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (t, n, r, l) {
            MSApp.execUnsafeLocalFunction(function () {
              return e(t, n, r, l);
            });
          }
        : e;
    })(function (e, t) {
      if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
        e.innerHTML = t;
      else {
        for (
          Rr = Rr || document.createElement("div"),
            Rr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
            t = Rr.firstChild;
          e.firstChild;

        )
          e.removeChild(e.firstChild);
        for (; t.firstChild; ) e.appendChild(t.firstChild);
      }
    });
  function Bn(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var $n = {
      animationIterationCount: !0,
      aspectRatio: !0,
      borderImageOutset: !0,
      borderImageSlice: !0,
      borderImageWidth: !0,
      boxFlex: !0,
      boxFlexGroup: !0,
      boxOrdinalGroup: !0,
      columnCount: !0,
      columns: !0,
      flex: !0,
      flexGrow: !0,
      flexPositive: !0,
      flexShrink: !0,
      flexNegative: !0,
      flexOrder: !0,
      gridArea: !0,
      gridRow: !0,
      gridRowEnd: !0,
      gridRowSpan: !0,
      gridRowStart: !0,
      gridColumn: !0,
      gridColumnEnd: !0,
      gridColumnSpan: !0,
      gridColumnStart: !0,
      fontWeight: !0,
      lineClamp: !0,
      lineHeight: !0,
      opacity: !0,
      order: !0,
      orphans: !0,
      tabSize: !0,
      widows: !0,
      zIndex: !0,
      zoom: !0,
      fillOpacity: !0,
      floodOpacity: !0,
      stopOpacity: !0,
      strokeDasharray: !0,
      strokeDashoffset: !0,
      strokeMiterlimit: !0,
      strokeOpacity: !0,
      strokeWidth: !0,
    },
    sc = ["Webkit", "ms", "Moz", "O"];
  Object.keys($n).forEach(function (e) {
    sc.forEach(function (t) {
      (t = t + e.charAt(0).toUpperCase() + e.substring(1)), ($n[t] = $n[e]);
    });
  });
  function Ji(e, t, n) {
    return t == null || typeof t == "boolean" || t === ""
      ? ""
      : n || typeof t != "number" || t === 0 || ($n.hasOwnProperty(e) && $n[e])
      ? ("" + t).trim()
      : t + "px";
  }
  function qi(e, t) {
    e = e.style;
    for (var n in t)
      if (t.hasOwnProperty(n)) {
        var r = n.indexOf("--") === 0,
          l = Ji(n, t[n], r);
        n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : (e[n] = l);
      }
  }
  var ac = R(
    { menuitem: !0 },
    {
      area: !0,
      base: !0,
      br: !0,
      col: !0,
      embed: !0,
      hr: !0,
      img: !0,
      input: !0,
      keygen: !0,
      link: !0,
      meta: !0,
      param: !0,
      source: !0,
      track: !0,
      wbr: !0,
    }
  );
  function Hl(e, t) {
    if (t) {
      if (ac[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
        throw Error(s(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(s(60));
        if (
          typeof t.dangerouslySetInnerHTML != "object" ||
          !("__html" in t.dangerouslySetInnerHTML)
        )
          throw Error(s(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(s(62));
    }
  }
  function Ql(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Gl = null;
  function Kl(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var bl = null,
    mn = null,
    hn = null;
  function eu(e) {
    if ((e = cr(e))) {
      if (typeof bl != "function") throw Error(s(280));
      var t = e.stateNode;
      t && ((t = qr(t)), bl(e.stateNode, e.type, t));
    }
  }
  function tu(e) {
    mn ? (hn ? hn.push(e) : (hn = [e])) : (mn = e);
  }
  function nu() {
    if (mn) {
      var e = mn,
        t = hn;
      if (((hn = mn = null), eu(e), t)) for (e = 0; e < t.length; e++) eu(t[e]);
    }
  }
  function ru(e, t) {
    return e(t);
  }
  function lu() {}
  var Xl = !1;
  function ou(e, t, n) {
    if (Xl) return e(t, n);
    Xl = !0;
    try {
      return ru(e, t, n);
    } finally {
      (Xl = !1), (mn !== null || hn !== null) && (lu(), nu());
    }
  }
  function Wn(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = qr(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) ||
          ((e = e.type),
          (r = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !r);
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(s(231, t, typeof n));
    return n;
  }
  var Yl = !1;
  if (_)
    try {
      var Hn = {};
      Object.defineProperty(Hn, "passive", {
        get: function () {
          Yl = !0;
        },
      }),
        window.addEventListener("test", Hn, Hn),
        window.removeEventListener("test", Hn, Hn);
    } catch {
      Yl = !1;
    }
  function cc(e, t, n, r, l, o, i, u, c) {
    var g = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, g);
    } catch (C) {
      this.onError(C);
    }
  }
  var Qn = !1,
    Tr = null,
    Lr = !1,
    Zl = null,
    fc = {
      onError: function (e) {
        (Qn = !0), (Tr = e);
      },
    };
  function dc(e, t, n, r, l, o, i, u, c) {
    (Qn = !1), (Tr = null), cc.apply(fc, arguments);
  }
  function pc(e, t, n, r, l, o, i, u, c) {
    if ((dc.apply(this, arguments), Qn)) {
      if (Qn) {
        var g = Tr;
        (Qn = !1), (Tr = null);
      } else throw Error(s(198));
      Lr || ((Lr = !0), (Zl = g));
    }
  }
  function qt(e) {
    var t = e,
      n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do (t = e), t.flags & 4098 && (n = t.return), (e = t.return);
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function iu(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function uu(e) {
    if (qt(e) !== e) throw Error(s(188));
  }
  function mc(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = qt(e)), t === null)) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var o = l.alternate;
      if (o === null) {
        if (((r = l.return), r !== null)) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === o.child) {
        for (o = l.child; o; ) {
          if (o === n) return uu(l), e;
          if (o === r) return uu(l), t;
          o = o.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== r.return) (n = l), (r = o);
      else {
        for (var i = !1, u = l.child; u; ) {
          if (u === n) {
            (i = !0), (n = l), (r = o);
            break;
          }
          if (u === r) {
            (i = !0), (r = l), (n = o);
            break;
          }
          u = u.sibling;
        }
        if (!i) {
          for (u = o.child; u; ) {
            if (u === n) {
              (i = !0), (n = o), (r = l);
              break;
            }
            if (u === r) {
              (i = !0), (r = o), (n = l);
              break;
            }
            u = u.sibling;
          }
          if (!i) throw Error(s(189));
        }
      }
      if (n.alternate !== r) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? e : t;
  }
  function su(e) {
    return (e = mc(e)), e !== null ? au(e) : null;
  }
  function au(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = au(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var cu = h.unstable_scheduleCallback,
    fu = h.unstable_cancelCallback,
    hc = h.unstable_shouldYield,
    gc = h.unstable_requestPaint,
    ke = h.unstable_now,
    vc = h.unstable_getCurrentPriorityLevel,
    Jl = h.unstable_ImmediatePriority,
    du = h.unstable_UserBlockingPriority,
    Mr = h.unstable_NormalPriority,
    yc = h.unstable_LowPriority,
    pu = h.unstable_IdlePriority,
    Or = null,
    yt = null;
  function xc(e) {
    if (yt && typeof yt.onCommitFiberRoot == "function")
      try {
        yt.onCommitFiberRoot(Or, e, void 0, (e.current.flags & 128) === 128);
      } catch {}
  }
  var ft = Math.clz32 ? Math.clz32 : Sc,
    wc = Math.log,
    kc = Math.LN2;
  function Sc(e) {
    return (e >>>= 0), e === 0 ? 32 : (31 - ((wc(e) / kc) | 0)) | 0;
  }
  var Ir = 64,
    Dr = 4194304;
  function Gn(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function Fr(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0,
      l = e.suspendedLanes,
      o = e.pingedLanes,
      i = n & 268435455;
    if (i !== 0) {
      var u = i & ~l;
      u !== 0 ? (r = Gn(u)) : ((o &= i), o !== 0 && (r = Gn(o)));
    } else (i = n & ~l), i !== 0 ? (r = Gn(i)) : o !== 0 && (r = Gn(o));
    if (r === 0) return 0;
    if (
      t !== 0 &&
      t !== r &&
      !(t & l) &&
      ((l = r & -r), (o = t & -t), l >= o || (l === 16 && (o & 4194240) !== 0))
    )
      return t;
    if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
      for (e = e.entanglements, t &= r; 0 < t; )
        (n = 31 - ft(t)), (l = 1 << n), (r |= e[n]), (t &= ~l);
    return r;
  }
  function Cc(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Ec(e, t) {
    for (
      var n = e.suspendedLanes,
        r = e.pingedLanes,
        l = e.expirationTimes,
        o = e.pendingLanes;
      0 < o;

    ) {
      var i = 31 - ft(o),
        u = 1 << i,
        c = l[i];
      c === -1
        ? (!(u & n) || u & r) && (l[i] = Cc(u, t))
        : c <= t && (e.expiredLanes |= u),
        (o &= ~u);
    }
  }
  function ql(e) {
    return (
      (e = e.pendingLanes & -1073741825),
      e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
    );
  }
  function mu() {
    var e = Ir;
    return (Ir <<= 1), !(Ir & 4194240) && (Ir = 64), e;
  }
  function eo(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Kn(e, t, n) {
    (e.pendingLanes |= t),
      t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
      (e = e.eventTimes),
      (t = 31 - ft(t)),
      (e[t] = n);
  }
  function Nc(e, t) {
    var n = e.pendingLanes & ~t;
    (e.pendingLanes = t),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.expiredLanes &= t),
      (e.mutableReadLanes &= t),
      (e.entangledLanes &= t),
      (t = e.entanglements);
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - ft(n),
        o = 1 << l;
      (t[l] = 0), (r[l] = -1), (e[l] = -1), (n &= ~o);
    }
  }
  function to(e, t) {
    var n = (e.entangledLanes |= t);
    for (e = e.entanglements; n; ) {
      var r = 31 - ft(n),
        l = 1 << r;
      (l & t) | (e[r] & t) && (e[r] |= t), (n &= ~l);
    }
  }
  var ie = 0;
  function hu(e) {
    return (
      (e &= -e), 1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1
    );
  }
  var gu,
    no,
    vu,
    yu,
    xu,
    ro = !1,
    Ar = [],
    Lt = null,
    Mt = null,
    Ot = null,
    bn = new Map(),
    Xn = new Map(),
    It = [],
    _c =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " "
      );
  function wu(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Lt = null;
        break;
      case "dragenter":
      case "dragleave":
        Mt = null;
        break;
      case "mouseover":
      case "mouseout":
        Ot = null;
        break;
      case "pointerover":
      case "pointerout":
        bn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Xn.delete(t.pointerId);
    }
  }
  function Yn(e, t, n, r, l, o) {
    return e === null || e.nativeEvent !== o
      ? ((e = {
          blockedOn: t,
          domEventName: n,
          eventSystemFlags: r,
          nativeEvent: o,
          targetContainers: [l],
        }),
        t !== null && ((t = cr(t)), t !== null && no(t)),
        e)
      : ((e.eventSystemFlags |= r),
        (t = e.targetContainers),
        l !== null && t.indexOf(l) === -1 && t.push(l),
        e);
  }
  function jc(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return (Lt = Yn(Lt, e, t, n, r, l)), !0;
      case "dragenter":
        return (Mt = Yn(Mt, e, t, n, r, l)), !0;
      case "mouseover":
        return (Ot = Yn(Ot, e, t, n, r, l)), !0;
      case "pointerover":
        var o = l.pointerId;
        return bn.set(o, Yn(bn.get(o) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return (
          (o = l.pointerId), Xn.set(o, Yn(Xn.get(o) || null, e, t, n, r, l)), !0
        );
    }
    return !1;
  }
  function ku(e) {
    var t = en(e.target);
    if (t !== null) {
      var n = qt(t);
      if (n !== null) {
        if (((t = n.tag), t === 13)) {
          if (((t = iu(n)), t !== null)) {
            (e.blockedOn = t),
              xu(e.priority, function () {
                vu(n);
              });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Ur(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = oo(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        (Gl = r), n.target.dispatchEvent(r), (Gl = null);
      } else return (t = cr(n)), t !== null && no(t), (e.blockedOn = n), !1;
      t.shift();
    }
    return !0;
  }
  function Su(e, t, n) {
    Ur(e) && n.delete(t);
  }
  function zc() {
    (ro = !1),
      Lt !== null && Ur(Lt) && (Lt = null),
      Mt !== null && Ur(Mt) && (Mt = null),
      Ot !== null && Ur(Ot) && (Ot = null),
      bn.forEach(Su),
      Xn.forEach(Su);
  }
  function Zn(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      ro ||
        ((ro = !0),
        h.unstable_scheduleCallback(h.unstable_NormalPriority, zc)));
  }
  function Jn(e) {
    function t(l) {
      return Zn(l, e);
    }
    if (0 < Ar.length) {
      Zn(Ar[0], e);
      for (var n = 1; n < Ar.length; n++) {
        var r = Ar[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (
      Lt !== null && Zn(Lt, e),
        Mt !== null && Zn(Mt, e),
        Ot !== null && Zn(Ot, e),
        bn.forEach(t),
        Xn.forEach(t),
        n = 0;
      n < It.length;
      n++
    )
      (r = It[n]), r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < It.length && ((n = It[0]), n.blockedOn === null); )
      ku(n), n.blockedOn === null && It.shift();
  }
  var gn = Y.ReactCurrentBatchConfig,
    Vr = !0;
  function Pc(e, t, n, r) {
    var l = ie,
      o = gn.transition;
    gn.transition = null;
    try {
      (ie = 1), lo(e, t, n, r);
    } finally {
      (ie = l), (gn.transition = o);
    }
  }
  function Rc(e, t, n, r) {
    var l = ie,
      o = gn.transition;
    gn.transition = null;
    try {
      (ie = 4), lo(e, t, n, r);
    } finally {
      (ie = l), (gn.transition = o);
    }
  }
  function lo(e, t, n, r) {
    if (Vr) {
      var l = oo(e, t, n, r);
      if (l === null) Co(e, t, r, Br, n), wu(e, r);
      else if (jc(l, e, t, n, r)) r.stopPropagation();
      else if ((wu(e, r), t & 4 && -1 < _c.indexOf(e))) {
        for (; l !== null; ) {
          var o = cr(l);
          if (
            (o !== null && gu(o),
            (o = oo(e, t, n, r)),
            o === null && Co(e, t, r, Br, n),
            o === l)
          )
            break;
          l = o;
        }
        l !== null && r.stopPropagation();
      } else Co(e, t, r, null, n);
    }
  }
  var Br = null;
  function oo(e, t, n, r) {
    if (((Br = null), (e = Kl(r)), (e = en(e)), e !== null))
      if (((t = qt(e)), t === null)) e = null;
      else if (((n = t.tag), n === 13)) {
        if (((e = iu(t)), e !== null)) return e;
        e = null;
      } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated)
          return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null;
      } else t !== e && (e = null);
    return (Br = e), null;
  }
  function Cu(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (vc()) {
          case Jl:
            return 1;
          case du:
            return 4;
          case Mr:
          case yc:
            return 16;
          case pu:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Dt = null,
    io = null,
    $r = null;
  function Eu() {
    if ($r) return $r;
    var e,
      t = io,
      n = t.length,
      r,
      l = "value" in Dt ? Dt.value : Dt.textContent,
      o = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++);
    var i = n - e;
    for (r = 1; r <= i && t[n - r] === l[o - r]; r++);
    return ($r = l.slice(e, 1 < r ? 1 - r : void 0));
  }
  function Wr(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function Hr() {
    return !0;
  }
  function Nu() {
    return !1;
  }
  function qe(e) {
    function t(n, r, l, o, i) {
      (this._reactName = n),
        (this._targetInst = l),
        (this.type = r),
        (this.nativeEvent = o),
        (this.target = i),
        (this.currentTarget = null);
      for (var u in e)
        e.hasOwnProperty(u) && ((n = e[u]), (this[u] = n ? n(o) : o[u]));
      return (
        (this.isDefaultPrevented = (
          o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1
        )
          ? Hr
          : Nu),
        (this.isPropagationStopped = Nu),
        this
      );
    }
    return (
      R(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            (this.isDefaultPrevented = Hr));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            (this.isPropagationStopped = Hr));
        },
        persist: function () {},
        isPersistent: Hr,
      }),
      t
    );
  }
  var vn = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    uo = qe(vn),
    qn = R({}, vn, { view: 0, detail: 0 }),
    Tc = qe(qn),
    so,
    ao,
    er,
    Qr = R({}, qn, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: fo,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== er &&
              (er && e.type === "mousemove"
                ? ((so = e.screenX - er.screenX), (ao = e.screenY - er.screenY))
                : (ao = so = 0),
              (er = e)),
            so);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : ao;
      },
    }),
    _u = qe(Qr),
    Lc = R({}, Qr, { dataTransfer: 0 }),
    Mc = qe(Lc),
    Oc = R({}, qn, { relatedTarget: 0 }),
    co = qe(Oc),
    Ic = R({}, vn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Dc = qe(Ic),
    Fc = R({}, vn, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    Ac = qe(Fc),
    Uc = R({}, vn, { data: 0 }),
    ju = qe(Uc),
    Vc = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    Bc = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    $c = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Wc(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = $c[e])
      ? !!t[e]
      : !1;
  }
  function fo() {
    return Wc;
  }
  var Hc = R({}, qn, {
      key: function (e) {
        if (e.key) {
          var t = Vc[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = Wr(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
          ? Bc[e.keyCode] || "Unidentified"
          : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: fo,
      charCode: function (e) {
        return e.type === "keypress" ? Wr(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? Wr(e)
          : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
      },
    }),
    Qc = qe(Hc),
    Gc = R({}, Qr, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    zu = qe(Gc),
    Kc = R({}, qn, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: fo,
    }),
    bc = qe(Kc),
    Xc = R({}, vn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Yc = qe(Xc),
    Zc = R({}, Qr, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
          ? -e.wheelDeltaX
          : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
          ? -e.wheelDelta
          : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Jc = qe(Zc),
    qc = [9, 13, 27, 32],
    po = _ && "CompositionEvent" in window,
    tr = null;
  _ && "documentMode" in document && (tr = document.documentMode);
  var ef = _ && "TextEvent" in window && !tr,
    Pu = _ && (!po || (tr && 8 < tr && 11 >= tr)),
    Ru = " ",
    Tu = !1;
  function Lu(e, t) {
    switch (e) {
      case "keyup":
        return qc.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Mu(e) {
    return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
  }
  var yn = !1;
  function tf(e, t) {
    switch (e) {
      case "compositionend":
        return Mu(t);
      case "keypress":
        return t.which !== 32 ? null : ((Tu = !0), Ru);
      case "textInput":
        return (e = t.data), e === Ru && Tu ? null : e;
      default:
        return null;
    }
  }
  function nf(e, t) {
    if (yn)
      return e === "compositionend" || (!po && Lu(e, t))
        ? ((e = Eu()), ($r = io = Dt = null), (yn = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Pu && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var rf = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Ou(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!rf[e.type] : t === "textarea";
  }
  function Iu(e, t, n, r) {
    tu(r),
      (t = Yr(t, "onChange")),
      0 < t.length &&
        ((n = new uo("onChange", "change", null, n, r)),
        e.push({ event: n, listeners: t }));
  }
  var nr = null,
    rr = null;
  function lf(e) {
    qu(e, 0);
  }
  function Gr(e) {
    var t = Cn(e);
    if (Wi(t)) return e;
  }
  function of(e, t) {
    if (e === "change") return t;
  }
  var Du = !1;
  if (_) {
    var mo;
    if (_) {
      var ho = "oninput" in document;
      if (!ho) {
        var Fu = document.createElement("div");
        Fu.setAttribute("oninput", "return;"),
          (ho = typeof Fu.oninput == "function");
      }
      mo = ho;
    } else mo = !1;
    Du = mo && (!document.documentMode || 9 < document.documentMode);
  }
  function Au() {
    nr && (nr.detachEvent("onpropertychange", Uu), (rr = nr = null));
  }
  function Uu(e) {
    if (e.propertyName === "value" && Gr(rr)) {
      var t = [];
      Iu(t, rr, e, Kl(e)), ou(lf, t);
    }
  }
  function uf(e, t, n) {
    e === "focusin"
      ? (Au(), (nr = t), (rr = n), nr.attachEvent("onpropertychange", Uu))
      : e === "focusout" && Au();
  }
  function sf(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Gr(rr);
  }
  function af(e, t) {
    if (e === "click") return Gr(t);
  }
  function cf(e, t) {
    if (e === "input" || e === "change") return Gr(t);
  }
  function ff(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var dt = typeof Object.is == "function" ? Object.is : ff;
  function lr(e, t) {
    if (dt(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var n = Object.keys(e),
      r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!I.call(t, l) || !dt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Vu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Bu(e, t) {
    var n = Vu(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (((r = e + n.textContent.length), e <= t && r >= t))
          return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Vu(n);
    }
  }
  function $u(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
        ? $u(e, t.parentNode)
        : "contains" in e
        ? e.contains(t)
        : e.compareDocumentPosition
        ? !!(e.compareDocumentPosition(t) & 16)
        : !1
      : !1;
  }
  function Wu() {
    for (var e = window, t = Pr(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Pr(e.document);
    }
    return t;
  }
  function go(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  function df(e) {
    var t = Wu(),
      n = e.focusedElem,
      r = e.selectionRange;
    if (
      t !== n &&
      n &&
      n.ownerDocument &&
      $u(n.ownerDocument.documentElement, n)
    ) {
      if (r !== null && go(n)) {
        if (
          ((t = r.start),
          (e = r.end),
          e === void 0 && (e = t),
          "selectionStart" in n)
        )
          (n.selectionStart = t),
            (n.selectionEnd = Math.min(e, n.value.length));
        else if (
          ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
          e.getSelection)
        ) {
          e = e.getSelection();
          var l = n.textContent.length,
            o = Math.min(r.start, l);
          (r = r.end === void 0 ? o : Math.min(r.end, l)),
            !e.extend && o > r && ((l = r), (r = o), (o = l)),
            (l = Bu(n, o));
          var i = Bu(n, r);
          l &&
            i &&
            (e.rangeCount !== 1 ||
              e.anchorNode !== l.node ||
              e.anchorOffset !== l.offset ||
              e.focusNode !== i.node ||
              e.focusOffset !== i.offset) &&
            ((t = t.createRange()),
            t.setStart(l.node, l.offset),
            e.removeAllRanges(),
            o > r
              ? (e.addRange(t), e.extend(i.node, i.offset))
              : (t.setEnd(i.node, i.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; (e = e.parentNode); )
        e.nodeType === 1 &&
          t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
        (e = t[n]),
          (e.element.scrollLeft = e.left),
          (e.element.scrollTop = e.top);
    }
  }
  var pf = _ && "documentMode" in document && 11 >= document.documentMode,
    xn = null,
    vo = null,
    or = null,
    yo = !1;
  function Hu(e, t, n) {
    var r =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    yo ||
      xn == null ||
      xn !== Pr(r) ||
      ((r = xn),
      "selectionStart" in r && go(r)
        ? (r = { start: r.selectionStart, end: r.selectionEnd })
        : ((r = (
            (r.ownerDocument && r.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (r = {
            anchorNode: r.anchorNode,
            anchorOffset: r.anchorOffset,
            focusNode: r.focusNode,
            focusOffset: r.focusOffset,
          })),
      (or && lr(or, r)) ||
        ((or = r),
        (r = Yr(vo, "onSelect")),
        0 < r.length &&
          ((t = new uo("onSelect", "select", null, t, n)),
          e.push({ event: t, listeners: r }),
          (t.target = xn))));
  }
  function Kr(e, t) {
    var n = {};
    return (
      (n[e.toLowerCase()] = t.toLowerCase()),
      (n["Webkit" + e] = "webkit" + t),
      (n["Moz" + e] = "moz" + t),
      n
    );
  }
  var wn = {
      animationend: Kr("Animation", "AnimationEnd"),
      animationiteration: Kr("Animation", "AnimationIteration"),
      animationstart: Kr("Animation", "AnimationStart"),
      transitionend: Kr("Transition", "TransitionEnd"),
    },
    xo = {},
    Qu = {};
  _ &&
    ((Qu = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete wn.animationend.animation,
      delete wn.animationiteration.animation,
      delete wn.animationstart.animation),
    "TransitionEvent" in window || delete wn.transitionend.transition);
  function br(e) {
    if (xo[e]) return xo[e];
    if (!wn[e]) return e;
    var t = wn[e],
      n;
    for (n in t) if (t.hasOwnProperty(n) && n in Qu) return (xo[e] = t[n]);
    return e;
  }
  var Gu = br("animationend"),
    Ku = br("animationiteration"),
    bu = br("animationstart"),
    Xu = br("transitionend"),
    Yu = new Map(),
    Zu =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
  function Ft(e, t) {
    Yu.set(e, t), w(t, [e]);
  }
  for (var wo = 0; wo < Zu.length; wo++) {
    var ko = Zu[wo],
      mf = ko.toLowerCase(),
      hf = ko[0].toUpperCase() + ko.slice(1);
    Ft(mf, "on" + hf);
  }
  Ft(Gu, "onAnimationEnd"),
    Ft(Ku, "onAnimationIteration"),
    Ft(bu, "onAnimationStart"),
    Ft("dblclick", "onDoubleClick"),
    Ft("focusin", "onFocus"),
    Ft("focusout", "onBlur"),
    Ft(Xu, "onTransitionEnd"),
    z("onMouseEnter", ["mouseout", "mouseover"]),
    z("onMouseLeave", ["mouseout", "mouseover"]),
    z("onPointerEnter", ["pointerout", "pointerover"]),
    z("onPointerLeave", ["pointerout", "pointerover"]),
    w(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    ),
    w(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    ),
    w("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    w(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    ),
    w(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    ),
    w(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
  var ir =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " "
      ),
    gf = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(ir)
    );
  function Ju(e, t, n) {
    var r = e.type || "unknown-event";
    (e.currentTarget = n), pc(r, t, void 0, e), (e.currentTarget = null);
  }
  function qu(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n],
        l = r.event;
      r = r.listeners;
      e: {
        var o = void 0;
        if (t)
          for (var i = r.length - 1; 0 <= i; i--) {
            var u = r[i],
              c = u.instance,
              g = u.currentTarget;
            if (((u = u.listener), c !== o && l.isPropagationStopped()))
              break e;
            Ju(l, u, g), (o = c);
          }
        else
          for (i = 0; i < r.length; i++) {
            if (
              ((u = r[i]),
              (c = u.instance),
              (g = u.currentTarget),
              (u = u.listener),
              c !== o && l.isPropagationStopped())
            )
              break e;
            Ju(l, u, g), (o = c);
          }
      }
    }
    if (Lr) throw ((e = Zl), (Lr = !1), (Zl = null), e);
  }
  function pe(e, t) {
    var n = t[Po];
    n === void 0 && (n = t[Po] = new Set());
    var r = e + "__bubble";
    n.has(r) || (es(t, e, 2, !1), n.add(r));
  }
  function So(e, t, n) {
    var r = 0;
    t && (r |= 4), es(n, e, r, t);
  }
  var Xr = "_reactListening" + Math.random().toString(36).slice(2);
  function ur(e) {
    if (!e[Xr]) {
      (e[Xr] = !0),
        y.forEach(function (n) {
          n !== "selectionchange" && (gf.has(n) || So(n, !1, e), So(n, !0, e));
        });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Xr] || ((t[Xr] = !0), So("selectionchange", !1, t));
    }
  }
  function es(e, t, n, r) {
    switch (Cu(t)) {
      case 1:
        var l = Pc;
        break;
      case 4:
        l = Rc;
        break;
      default:
        l = lo;
    }
    (n = l.bind(null, t, n, e)),
      (l = void 0),
      !Yl ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (l = !0),
      r
        ? l !== void 0
          ? e.addEventListener(t, n, { capture: !0, passive: l })
          : e.addEventListener(t, n, !0)
        : l !== void 0
        ? e.addEventListener(t, n, { passive: l })
        : e.addEventListener(t, n, !1);
  }
  function Co(e, t, n, r, l) {
    var o = r;
    if (!(t & 1) && !(t & 2) && r !== null)
      e: for (;;) {
        if (r === null) return;
        var i = r.tag;
        if (i === 3 || i === 4) {
          var u = r.stateNode.containerInfo;
          if (u === l || (u.nodeType === 8 && u.parentNode === l)) break;
          if (i === 4)
            for (i = r.return; i !== null; ) {
              var c = i.tag;
              if (
                (c === 3 || c === 4) &&
                ((c = i.stateNode.containerInfo),
                c === l || (c.nodeType === 8 && c.parentNode === l))
              )
                return;
              i = i.return;
            }
          for (; u !== null; ) {
            if (((i = en(u)), i === null)) return;
            if (((c = i.tag), c === 5 || c === 6)) {
              r = o = i;
              continue e;
            }
            u = u.parentNode;
          }
        }
        r = r.return;
      }
    ou(function () {
      var g = o,
        C = Kl(n),
        E = [];
      e: {
        var k = Yu.get(e);
        if (k !== void 0) {
          var P = uo,
            L = e;
          switch (e) {
            case "keypress":
              if (Wr(n) === 0) break e;
            case "keydown":
            case "keyup":
              P = Qc;
              break;
            case "focusin":
              (L = "focus"), (P = co);
              break;
            case "focusout":
              (L = "blur"), (P = co);
              break;
            case "beforeblur":
            case "afterblur":
              P = co;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              P = _u;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              P = Mc;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              P = bc;
              break;
            case Gu:
            case Ku:
            case bu:
              P = Dc;
              break;
            case Xu:
              P = Yc;
              break;
            case "scroll":
              P = Tc;
              break;
            case "wheel":
              P = Jc;
              break;
            case "copy":
            case "cut":
            case "paste":
              P = Ac;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              P = zu;
          }
          var M = (t & 4) !== 0,
            Se = !M && e === "scroll",
            p = M ? (k !== null ? k + "Capture" : null) : k;
          M = [];
          for (var f = g, m; f !== null; ) {
            m = f;
            var N = m.stateNode;
            if (
              (m.tag === 5 &&
                N !== null &&
                ((m = N),
                p !== null &&
                  ((N = Wn(f, p)), N != null && M.push(sr(f, N, m)))),
              Se)
            )
              break;
            f = f.return;
          }
          0 < M.length &&
            ((k = new P(k, L, null, n, C)), E.push({ event: k, listeners: M }));
        }
      }
      if (!(t & 7)) {
        e: {
          if (
            ((k = e === "mouseover" || e === "pointerover"),
            (P = e === "mouseout" || e === "pointerout"),
            k &&
              n !== Gl &&
              (L = n.relatedTarget || n.fromElement) &&
              (en(L) || L[Ct]))
          )
            break e;
          if (
            (P || k) &&
            ((k =
              C.window === C
                ? C
                : (k = C.ownerDocument)
                ? k.defaultView || k.parentWindow
                : window),
            P
              ? ((L = n.relatedTarget || n.toElement),
                (P = g),
                (L = L ? en(L) : null),
                L !== null &&
                  ((Se = qt(L)), L !== Se || (L.tag !== 5 && L.tag !== 6)) &&
                  (L = null))
              : ((P = null), (L = g)),
            P !== L)
          ) {
            if (
              ((M = _u),
              (N = "onMouseLeave"),
              (p = "onMouseEnter"),
              (f = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((M = zu),
                (N = "onPointerLeave"),
                (p = "onPointerEnter"),
                (f = "pointer")),
              (Se = P == null ? k : Cn(P)),
              (m = L == null ? k : Cn(L)),
              (k = new M(N, f + "leave", P, n, C)),
              (k.target = Se),
              (k.relatedTarget = m),
              (N = null),
              en(C) === g &&
                ((M = new M(p, f + "enter", L, n, C)),
                (M.target = m),
                (M.relatedTarget = Se),
                (N = M)),
              (Se = N),
              P && L)
            )
              t: {
                for (M = P, p = L, f = 0, m = M; m; m = kn(m)) f++;
                for (m = 0, N = p; N; N = kn(N)) m++;
                for (; 0 < f - m; ) (M = kn(M)), f--;
                for (; 0 < m - f; ) (p = kn(p)), m--;
                for (; f--; ) {
                  if (M === p || (p !== null && M === p.alternate)) break t;
                  (M = kn(M)), (p = kn(p));
                }
                M = null;
              }
            else M = null;
            P !== null && ts(E, k, P, M, !1),
              L !== null && Se !== null && ts(E, Se, L, M, !0);
          }
        }
        e: {
          if (
            ((k = g ? Cn(g) : window),
            (P = k.nodeName && k.nodeName.toLowerCase()),
            P === "select" || (P === "input" && k.type === "file"))
          )
            var O = of;
          else if (Ou(k))
            if (Du) O = cf;
            else {
              O = sf;
              var U = uf;
            }
          else
            (P = k.nodeName) &&
              P.toLowerCase() === "input" &&
              (k.type === "checkbox" || k.type === "radio") &&
              (O = af);
          if (O && (O = O(e, g))) {
            Iu(E, O, n, C);
            break e;
          }
          U && U(e, k, g),
            e === "focusout" &&
              (U = k._wrapperState) &&
              U.controlled &&
              k.type === "number" &&
              Bl(k, "number", k.value);
        }
        switch (((U = g ? Cn(g) : window), e)) {
          case "focusin":
            (Ou(U) || U.contentEditable === "true") &&
              ((xn = U), (vo = g), (or = null));
            break;
          case "focusout":
            or = vo = xn = null;
            break;
          case "mousedown":
            yo = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (yo = !1), Hu(E, n, C);
            break;
          case "selectionchange":
            if (pf) break;
          case "keydown":
          case "keyup":
            Hu(E, n, C);
        }
        var V;
        if (po)
          e: {
            switch (e) {
              case "compositionstart":
                var H = "onCompositionStart";
                break e;
              case "compositionend":
                H = "onCompositionEnd";
                break e;
              case "compositionupdate":
                H = "onCompositionUpdate";
                break e;
            }
            H = void 0;
          }
        else
          yn
            ? Lu(e, n) && (H = "onCompositionEnd")
            : e === "keydown" &&
              n.keyCode === 229 &&
              (H = "onCompositionStart");
        H &&
          (Pu &&
            n.locale !== "ko" &&
            (yn || H !== "onCompositionStart"
              ? H === "onCompositionEnd" && yn && (V = Eu())
              : ((Dt = C),
                (io = "value" in Dt ? Dt.value : Dt.textContent),
                (yn = !0))),
          (U = Yr(g, H)),
          0 < U.length &&
            ((H = new ju(H, e, null, n, C)),
            E.push({ event: H, listeners: U }),
            V ? (H.data = V) : ((V = Mu(n)), V !== null && (H.data = V)))),
          (V = ef ? tf(e, n) : nf(e, n)) &&
            ((g = Yr(g, "onBeforeInput")),
            0 < g.length &&
              ((C = new ju("onBeforeInput", "beforeinput", null, n, C)),
              E.push({ event: C, listeners: g }),
              (C.data = V)));
      }
      qu(E, t);
    });
  }
  function sr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Yr(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e,
        o = l.stateNode;
      l.tag === 5 &&
        o !== null &&
        ((l = o),
        (o = Wn(e, n)),
        o != null && r.unshift(sr(e, o, l)),
        (o = Wn(e, t)),
        o != null && r.push(sr(e, o, l))),
        (e = e.return);
    }
    return r;
  }
  function kn(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function ts(e, t, n, r, l) {
    for (var o = t._reactName, i = []; n !== null && n !== r; ) {
      var u = n,
        c = u.alternate,
        g = u.stateNode;
      if (c !== null && c === r) break;
      u.tag === 5 &&
        g !== null &&
        ((u = g),
        l
          ? ((c = Wn(n, o)), c != null && i.unshift(sr(n, c, u)))
          : l || ((c = Wn(n, o)), c != null && i.push(sr(n, c, u)))),
        (n = n.return);
    }
    i.length !== 0 && e.push({ event: t, listeners: i });
  }
  var vf = /\r\n?/g,
    yf = /\u0000|\uFFFD/g;
  function ns(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        vf,
        `
`
      )
      .replace(yf, "");
  }
  function Zr(e, t, n) {
    if (((t = ns(t)), ns(e) !== t && n)) throw Error(s(425));
  }
  function Jr() {}
  var Eo = null,
    No = null;
  function _o(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var jo = typeof setTimeout == "function" ? setTimeout : void 0,
    xf = typeof clearTimeout == "function" ? clearTimeout : void 0,
    rs = typeof Promise == "function" ? Promise : void 0,
    wf =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof rs < "u"
        ? function (e) {
            return rs.resolve(null).then(e).catch(kf);
          }
        : jo;
  function kf(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function zo(e, t) {
    var n = t,
      r = 0;
    do {
      var l = n.nextSibling;
      if ((e.removeChild(n), l && l.nodeType === 8))
        if (((n = l.data), n === "/$")) {
          if (r === 0) {
            e.removeChild(l), Jn(t);
            return;
          }
          r--;
        } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
      n = l;
    } while (n);
    Jn(t);
  }
  function At(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function ls(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var Sn = Math.random().toString(36).slice(2),
    xt = "__reactFiber$" + Sn,
    ar = "__reactProps$" + Sn,
    Ct = "__reactContainer$" + Sn,
    Po = "__reactEvents$" + Sn,
    Sf = "__reactListeners$" + Sn,
    Cf = "__reactHandles$" + Sn;
  function en(e) {
    var t = e[xt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if ((t = n[Ct] || n[xt])) {
        if (
          ((n = t.alternate),
          t.child !== null || (n !== null && n.child !== null))
        )
          for (e = ls(e); e !== null; ) {
            if ((n = e[xt])) return n;
            e = ls(e);
          }
        return t;
      }
      (e = n), (n = e.parentNode);
    }
    return null;
  }
  function cr(e) {
    return (
      (e = e[xt] || e[Ct]),
      !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3)
        ? null
        : e
    );
  }
  function Cn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(s(33));
  }
  function qr(e) {
    return e[ar] || null;
  }
  var Ro = [],
    En = -1;
  function Ut(e) {
    return { current: e };
  }
  function me(e) {
    0 > En || ((e.current = Ro[En]), (Ro[En] = null), En--);
  }
  function ce(e, t) {
    En++, (Ro[En] = e.current), (e.current = t);
  }
  var Vt = {},
    Fe = Ut(Vt),
    He = Ut(!1),
    tn = Vt;
  function Nn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Vt;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
      return r.__reactInternalMemoizedMaskedChildContext;
    var l = {},
      o;
    for (o in n) l[o] = t[o];
    return (
      r &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = t),
        (e.__reactInternalMemoizedMaskedChildContext = l)),
      l
    );
  }
  function Qe(e) {
    return (e = e.childContextTypes), e != null;
  }
  function el() {
    me(He), me(Fe);
  }
  function os(e, t, n) {
    if (Fe.current !== Vt) throw Error(s(168));
    ce(Fe, t), ce(He, n);
  }
  function is(e, t, n) {
    var r = e.stateNode;
    if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
      return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(s(108, ae(e) || "Unknown", l));
    return R({}, n, r);
  }
  function tl(e) {
    return (
      (e =
        ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) ||
        Vt),
      (tn = Fe.current),
      ce(Fe, e),
      ce(He, He.current),
      !0
    );
  }
  function us(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(s(169));
    n
      ? ((e = is(e, t, tn)),
        (r.__reactInternalMemoizedMergedChildContext = e),
        me(He),
        me(Fe),
        ce(Fe, e))
      : me(He),
      ce(He, n);
  }
  var Et = null,
    nl = !1,
    To = !1;
  function ss(e) {
    Et === null ? (Et = [e]) : Et.push(e);
  }
  function Ef(e) {
    (nl = !0), ss(e);
  }
  function Bt() {
    if (!To && Et !== null) {
      To = !0;
      var e = 0,
        t = ie;
      try {
        var n = Et;
        for (ie = 1; e < n.length; e++) {
          var r = n[e];
          do r = r(!0);
          while (r !== null);
        }
        (Et = null), (nl = !1);
      } catch (l) {
        throw (Et !== null && (Et = Et.slice(e + 1)), cu(Jl, Bt), l);
      } finally {
        (ie = t), (To = !1);
      }
    }
    return null;
  }
  var _n = [],
    jn = 0,
    rl = null,
    ll = 0,
    lt = [],
    ot = 0,
    nn = null,
    Nt = 1,
    _t = "";
  function rn(e, t) {
    (_n[jn++] = ll), (_n[jn++] = rl), (rl = e), (ll = t);
  }
  function as(e, t, n) {
    (lt[ot++] = Nt), (lt[ot++] = _t), (lt[ot++] = nn), (nn = e);
    var r = Nt;
    e = _t;
    var l = 32 - ft(r) - 1;
    (r &= ~(1 << l)), (n += 1);
    var o = 32 - ft(t) + l;
    if (30 < o) {
      var i = l - (l % 5);
      (o = (r & ((1 << i) - 1)).toString(32)),
        (r >>= i),
        (l -= i),
        (Nt = (1 << (32 - ft(t) + l)) | (n << l) | r),
        (_t = o + e);
    } else (Nt = (1 << o) | (n << l) | r), (_t = e);
  }
  function Lo(e) {
    e.return !== null && (rn(e, 1), as(e, 1, 0));
  }
  function Mo(e) {
    for (; e === rl; )
      (rl = _n[--jn]), (_n[jn] = null), (ll = _n[--jn]), (_n[jn] = null);
    for (; e === nn; )
      (nn = lt[--ot]),
        (lt[ot] = null),
        (_t = lt[--ot]),
        (lt[ot] = null),
        (Nt = lt[--ot]),
        (lt[ot] = null);
  }
  var et = null,
    tt = null,
    ve = !1,
    pt = null;
  function cs(e, t) {
    var n = at(5, null, null, 0);
    (n.elementType = "DELETED"),
      (n.stateNode = t),
      (n.return = e),
      (t = e.deletions),
      t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n);
  }
  function fs(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return (
          (t =
            t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
              ? null
              : t),
          t !== null
            ? ((e.stateNode = t), (et = e), (tt = At(t.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
          t !== null ? ((e.stateNode = t), (et = e), (tt = null), !0) : !1
        );
      case 13:
        return (
          (t = t.nodeType !== 8 ? null : t),
          t !== null
            ? ((n = nn !== null ? { id: Nt, overflow: _t } : null),
              (e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824,
              }),
              (n = at(18, null, null, 0)),
              (n.stateNode = t),
              (n.return = e),
              (e.child = n),
              (et = e),
              (tt = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function Oo(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Io(e) {
    if (ve) {
      var t = tt;
      if (t) {
        var n = t;
        if (!fs(e, t)) {
          if (Oo(e)) throw Error(s(418));
          t = At(n.nextSibling);
          var r = et;
          t && fs(e, t)
            ? cs(r, n)
            : ((e.flags = (e.flags & -4097) | 2), (ve = !1), (et = e));
        }
      } else {
        if (Oo(e)) throw Error(s(418));
        (e.flags = (e.flags & -4097) | 2), (ve = !1), (et = e);
      }
    }
  }
  function ds(e) {
    for (
      e = e.return;
      e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;

    )
      e = e.return;
    et = e;
  }
  function ol(e) {
    if (e !== et) return !1;
    if (!ve) return ds(e), (ve = !0), !1;
    var t;
    if (
      ((t = e.tag !== 3) &&
        !(t = e.tag !== 5) &&
        ((t = e.type),
        (t = t !== "head" && t !== "body" && !_o(e.type, e.memoizedProps))),
      t && (t = tt))
    ) {
      if (Oo(e)) throw (ps(), Error(s(418)));
      for (; t; ) cs(e, t), (t = At(t.nextSibling));
    }
    if ((ds(e), e.tag === 13)) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(s(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                tt = At(e.nextSibling);
                break e;
              }
              t--;
            } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
          }
          e = e.nextSibling;
        }
        tt = null;
      }
    } else tt = et ? At(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ps() {
    for (var e = tt; e; ) e = At(e.nextSibling);
  }
  function zn() {
    (tt = et = null), (ve = !1);
  }
  function Do(e) {
    pt === null ? (pt = [e]) : pt.push(e);
  }
  var Nf = Y.ReactCurrentBatchConfig;
  function fr(e, t, n) {
    if (
      ((e = n.ref),
      e !== null && typeof e != "function" && typeof e != "object")
    ) {
      if (n._owner) {
        if (((n = n._owner), n)) {
          if (n.tag !== 1) throw Error(s(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(s(147, e));
        var l = r,
          o = "" + e;
        return t !== null &&
          t.ref !== null &&
          typeof t.ref == "function" &&
          t.ref._stringRef === o
          ? t.ref
          : ((t = function (i) {
              var u = l.refs;
              i === null ? delete u[o] : (u[o] = i);
            }),
            (t._stringRef = o),
            t);
      }
      if (typeof e != "string") throw Error(s(284));
      if (!n._owner) throw Error(s(290, e));
    }
    return e;
  }
  function il(e, t) {
    throw (
      ((e = Object.prototype.toString.call(t)),
      Error(
        s(
          31,
          e === "[object Object]"
            ? "object with keys {" + Object.keys(t).join(", ") + "}"
            : e
        )
      ))
    );
  }
  function ms(e) {
    var t = e._init;
    return t(e._payload);
  }
  function hs(e) {
    function t(p, f) {
      if (e) {
        var m = p.deletions;
        m === null ? ((p.deletions = [f]), (p.flags |= 16)) : m.push(f);
      }
    }
    function n(p, f) {
      if (!e) return null;
      for (; f !== null; ) t(p, f), (f = f.sibling);
      return null;
    }
    function r(p, f) {
      for (p = new Map(); f !== null; )
        f.key !== null ? p.set(f.key, f) : p.set(f.index, f), (f = f.sibling);
      return p;
    }
    function l(p, f) {
      return (p = Xt(p, f)), (p.index = 0), (p.sibling = null), p;
    }
    function o(p, f, m) {
      return (
        (p.index = m),
        e
          ? ((m = p.alternate),
            m !== null
              ? ((m = m.index), m < f ? ((p.flags |= 2), f) : m)
              : ((p.flags |= 2), f))
          : ((p.flags |= 1048576), f)
      );
    }
    function i(p) {
      return e && p.alternate === null && (p.flags |= 2), p;
    }
    function u(p, f, m, N) {
      return f === null || f.tag !== 6
        ? ((f = ji(m, p.mode, N)), (f.return = p), f)
        : ((f = l(f, m)), (f.return = p), f);
    }
    function c(p, f, m, N) {
      var O = m.type;
      return O === Te
        ? C(p, f, m.props.children, N, m.key)
        : f !== null &&
          (f.elementType === O ||
            (typeof O == "object" &&
              O !== null &&
              O.$$typeof === Ee &&
              ms(O) === f.type))
        ? ((N = l(f, m.props)), (N.ref = fr(p, f, m)), (N.return = p), N)
        : ((N = Rl(m.type, m.key, m.props, null, p.mode, N)),
          (N.ref = fr(p, f, m)),
          (N.return = p),
          N);
    }
    function g(p, f, m, N) {
      return f === null ||
        f.tag !== 4 ||
        f.stateNode.containerInfo !== m.containerInfo ||
        f.stateNode.implementation !== m.implementation
        ? ((f = zi(m, p.mode, N)), (f.return = p), f)
        : ((f = l(f, m.children || [])), (f.return = p), f);
    }
    function C(p, f, m, N, O) {
      return f === null || f.tag !== 7
        ? ((f = dn(m, p.mode, N, O)), (f.return = p), f)
        : ((f = l(f, m)), (f.return = p), f);
    }
    function E(p, f, m) {
      if ((typeof f == "string" && f !== "") || typeof f == "number")
        return (f = ji("" + f, p.mode, m)), (f.return = p), f;
      if (typeof f == "object" && f !== null) {
        switch (f.$$typeof) {
          case Oe:
            return (
              (m = Rl(f.type, f.key, f.props, null, p.mode, m)),
              (m.ref = fr(p, null, f)),
              (m.return = p),
              m
            );
          case je:
            return (f = zi(f, p.mode, m)), (f.return = p), f;
          case Ee:
            var N = f._init;
            return E(p, N(f._payload), m);
        }
        if (Vn(f) || F(f))
          return (f = dn(f, p.mode, m, null)), (f.return = p), f;
        il(p, f);
      }
      return null;
    }
    function k(p, f, m, N) {
      var O = f !== null ? f.key : null;
      if ((typeof m == "string" && m !== "") || typeof m == "number")
        return O !== null ? null : u(p, f, "" + m, N);
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case Oe:
            return m.key === O ? c(p, f, m, N) : null;
          case je:
            return m.key === O ? g(p, f, m, N) : null;
          case Ee:
            return (O = m._init), k(p, f, O(m._payload), N);
        }
        if (Vn(m) || F(m)) return O !== null ? null : C(p, f, m, N, null);
        il(p, m);
      }
      return null;
    }
    function P(p, f, m, N, O) {
      if ((typeof N == "string" && N !== "") || typeof N == "number")
        return (p = p.get(m) || null), u(f, p, "" + N, O);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case Oe:
            return (
              (p = p.get(N.key === null ? m : N.key) || null), c(f, p, N, O)
            );
          case je:
            return (
              (p = p.get(N.key === null ? m : N.key) || null), g(f, p, N, O)
            );
          case Ee:
            var U = N._init;
            return P(p, f, m, U(N._payload), O);
        }
        if (Vn(N) || F(N)) return (p = p.get(m) || null), C(f, p, N, O, null);
        il(f, N);
      }
      return null;
    }
    function L(p, f, m, N) {
      for (
        var O = null, U = null, V = f, H = (f = 0), Re = null;
        V !== null && H < m.length;
        H++
      ) {
        V.index > H ? ((Re = V), (V = null)) : (Re = V.sibling);
        var ne = k(p, V, m[H], N);
        if (ne === null) {
          V === null && (V = Re);
          break;
        }
        e && V && ne.alternate === null && t(p, V),
          (f = o(ne, f, H)),
          U === null ? (O = ne) : (U.sibling = ne),
          (U = ne),
          (V = Re);
      }
      if (H === m.length) return n(p, V), ve && rn(p, H), O;
      if (V === null) {
        for (; H < m.length; H++)
          (V = E(p, m[H], N)),
            V !== null &&
              ((f = o(V, f, H)),
              U === null ? (O = V) : (U.sibling = V),
              (U = V));
        return ve && rn(p, H), O;
      }
      for (V = r(p, V); H < m.length; H++)
        (Re = P(V, p, H, m[H], N)),
          Re !== null &&
            (e &&
              Re.alternate !== null &&
              V.delete(Re.key === null ? H : Re.key),
            (f = o(Re, f, H)),
            U === null ? (O = Re) : (U.sibling = Re),
            (U = Re));
      return (
        e &&
          V.forEach(function (Yt) {
            return t(p, Yt);
          }),
        ve && rn(p, H),
        O
      );
    }
    function M(p, f, m, N) {
      var O = F(m);
      if (typeof O != "function") throw Error(s(150));
      if (((m = O.call(m)), m == null)) throw Error(s(151));
      for (
        var U = (O = null), V = f, H = (f = 0), Re = null, ne = m.next();
        V !== null && !ne.done;
        H++, ne = m.next()
      ) {
        V.index > H ? ((Re = V), (V = null)) : (Re = V.sibling);
        var Yt = k(p, V, ne.value, N);
        if (Yt === null) {
          V === null && (V = Re);
          break;
        }
        e && V && Yt.alternate === null && t(p, V),
          (f = o(Yt, f, H)),
          U === null ? (O = Yt) : (U.sibling = Yt),
          (U = Yt),
          (V = Re);
      }
      if (ne.done) return n(p, V), ve && rn(p, H), O;
      if (V === null) {
        for (; !ne.done; H++, ne = m.next())
          (ne = E(p, ne.value, N)),
            ne !== null &&
              ((f = o(ne, f, H)),
              U === null ? (O = ne) : (U.sibling = ne),
              (U = ne));
        return ve && rn(p, H), O;
      }
      for (V = r(p, V); !ne.done; H++, ne = m.next())
        (ne = P(V, p, H, ne.value, N)),
          ne !== null &&
            (e &&
              ne.alternate !== null &&
              V.delete(ne.key === null ? H : ne.key),
            (f = o(ne, f, H)),
            U === null ? (O = ne) : (U.sibling = ne),
            (U = ne));
      return (
        e &&
          V.forEach(function (ld) {
            return t(p, ld);
          }),
        ve && rn(p, H),
        O
      );
    }
    function Se(p, f, m, N) {
      if (
        (typeof m == "object" &&
          m !== null &&
          m.type === Te &&
          m.key === null &&
          (m = m.props.children),
        typeof m == "object" && m !== null)
      ) {
        switch (m.$$typeof) {
          case Oe:
            e: {
              for (var O = m.key, U = f; U !== null; ) {
                if (U.key === O) {
                  if (((O = m.type), O === Te)) {
                    if (U.tag === 7) {
                      n(p, U.sibling),
                        (f = l(U, m.props.children)),
                        (f.return = p),
                        (p = f);
                      break e;
                    }
                  } else if (
                    U.elementType === O ||
                    (typeof O == "object" &&
                      O !== null &&
                      O.$$typeof === Ee &&
                      ms(O) === U.type)
                  ) {
                    n(p, U.sibling),
                      (f = l(U, m.props)),
                      (f.ref = fr(p, U, m)),
                      (f.return = p),
                      (p = f);
                    break e;
                  }
                  n(p, U);
                  break;
                } else t(p, U);
                U = U.sibling;
              }
              m.type === Te
                ? ((f = dn(m.props.children, p.mode, N, m.key)),
                  (f.return = p),
                  (p = f))
                : ((N = Rl(m.type, m.key, m.props, null, p.mode, N)),
                  (N.ref = fr(p, f, m)),
                  (N.return = p),
                  (p = N));
            }
            return i(p);
          case je:
            e: {
              for (U = m.key; f !== null; ) {
                if (f.key === U)
                  if (
                    f.tag === 4 &&
                    f.stateNode.containerInfo === m.containerInfo &&
                    f.stateNode.implementation === m.implementation
                  ) {
                    n(p, f.sibling),
                      (f = l(f, m.children || [])),
                      (f.return = p),
                      (p = f);
                    break e;
                  } else {
                    n(p, f);
                    break;
                  }
                else t(p, f);
                f = f.sibling;
              }
              (f = zi(m, p.mode, N)), (f.return = p), (p = f);
            }
            return i(p);
          case Ee:
            return (U = m._init), Se(p, f, U(m._payload), N);
        }
        if (Vn(m)) return L(p, f, m, N);
        if (F(m)) return M(p, f, m, N);
        il(p, m);
      }
      return (typeof m == "string" && m !== "") || typeof m == "number"
        ? ((m = "" + m),
          f !== null && f.tag === 6
            ? (n(p, f.sibling), (f = l(f, m)), (f.return = p), (p = f))
            : (n(p, f), (f = ji(m, p.mode, N)), (f.return = p), (p = f)),
          i(p))
        : n(p, f);
    }
    return Se;
  }
  var Pn = hs(!0),
    gs = hs(!1),
    ul = Ut(null),
    sl = null,
    Rn = null,
    Fo = null;
  function Ao() {
    Fo = Rn = sl = null;
  }
  function Uo(e) {
    var t = ul.current;
    me(ul), (e._currentValue = t);
  }
  function Vo(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
          : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
      )
        break;
      e = e.return;
    }
  }
  function Tn(e, t) {
    (sl = e),
      (Fo = Rn = null),
      (e = e.dependencies),
      e !== null &&
        e.firstContext !== null &&
        (e.lanes & t && (Ge = !0), (e.firstContext = null));
  }
  function it(e) {
    var t = e._currentValue;
    if (Fo !== e)
      if (((e = { context: e, memoizedValue: t, next: null }), Rn === null)) {
        if (sl === null) throw Error(s(308));
        (Rn = e), (sl.dependencies = { lanes: 0, firstContext: e });
      } else Rn = Rn.next = e;
    return t;
  }
  var ln = null;
  function Bo(e) {
    ln === null ? (ln = [e]) : ln.push(e);
  }
  function vs(e, t, n, r) {
    var l = t.interleaved;
    return (
      l === null ? ((n.next = n), Bo(t)) : ((n.next = l.next), (l.next = n)),
      (t.interleaved = n),
      jt(e, r)
    );
  }
  function jt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
      (e.childLanes |= t),
        (n = e.alternate),
        n !== null && (n.childLanes |= t),
        (n = e),
        (e = e.return);
    return n.tag === 3 ? n.stateNode : null;
  }
  var $t = !1;
  function $o(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function ys(e, t) {
    (e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          effects: e.effects,
        });
  }
  function zt(e, t) {
    return {
      eventTime: e,
      lane: t,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function Wt(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (((r = r.shared), q & 2)) {
      var l = r.pending;
      return (
        l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
        (r.pending = t),
        jt(e, n)
      );
    }
    return (
      (l = r.interleaved),
      l === null ? ((t.next = t), Bo(r)) : ((t.next = l.next), (l.next = t)),
      (r.interleaved = t),
      jt(e, n)
    );
  }
  function al(e, t, n) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
    ) {
      var r = t.lanes;
      (r &= e.pendingLanes), (n |= r), (t.lanes = n), to(e, n);
    }
  }
  function xs(e, t) {
    var n = e.updateQueue,
      r = e.alternate;
    if (r !== null && ((r = r.updateQueue), n === r)) {
      var l = null,
        o = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var i = {
            eventTime: n.eventTime,
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: n.callback,
            next: null,
          };
          o === null ? (l = o = i) : (o = o.next = i), (n = n.next);
        } while (n !== null);
        o === null ? (l = o = t) : (o = o.next = t);
      } else l = o = t;
      (n = {
        baseState: r.baseState,
        firstBaseUpdate: l,
        lastBaseUpdate: o,
        shared: r.shared,
        effects: r.effects,
      }),
        (e.updateQueue = n);
      return;
    }
    (e = n.lastBaseUpdate),
      e === null ? (n.firstBaseUpdate = t) : (e.next = t),
      (n.lastBaseUpdate = t);
  }
  function cl(e, t, n, r) {
    var l = e.updateQueue;
    $t = !1;
    var o = l.firstBaseUpdate,
      i = l.lastBaseUpdate,
      u = l.shared.pending;
    if (u !== null) {
      l.shared.pending = null;
      var c = u,
        g = c.next;
      (c.next = null), i === null ? (o = g) : (i.next = g), (i = c);
      var C = e.alternate;
      C !== null &&
        ((C = C.updateQueue),
        (u = C.lastBaseUpdate),
        u !== i &&
          (u === null ? (C.firstBaseUpdate = g) : (u.next = g),
          (C.lastBaseUpdate = c)));
    }
    if (o !== null) {
      var E = l.baseState;
      (i = 0), (C = g = c = null), (u = o);
      do {
        var k = u.lane,
          P = u.eventTime;
        if ((r & k) === k) {
          C !== null &&
            (C = C.next =
              {
                eventTime: P,
                lane: 0,
                tag: u.tag,
                payload: u.payload,
                callback: u.callback,
                next: null,
              });
          e: {
            var L = e,
              M = u;
            switch (((k = t), (P = n), M.tag)) {
              case 1:
                if (((L = M.payload), typeof L == "function")) {
                  E = L.call(P, E, k);
                  break e;
                }
                E = L;
                break e;
              case 3:
                L.flags = (L.flags & -65537) | 128;
              case 0:
                if (
                  ((L = M.payload),
                  (k = typeof L == "function" ? L.call(P, E, k) : L),
                  k == null)
                )
                  break e;
                E = R({}, E, k);
                break e;
              case 2:
                $t = !0;
            }
          }
          u.callback !== null &&
            u.lane !== 0 &&
            ((e.flags |= 64),
            (k = l.effects),
            k === null ? (l.effects = [u]) : k.push(u));
        } else
          (P = {
            eventTime: P,
            lane: k,
            tag: u.tag,
            payload: u.payload,
            callback: u.callback,
            next: null,
          }),
            C === null ? ((g = C = P), (c = E)) : (C = C.next = P),
            (i |= k);
        if (((u = u.next), u === null)) {
          if (((u = l.shared.pending), u === null)) break;
          (k = u),
            (u = k.next),
            (k.next = null),
            (l.lastBaseUpdate = k),
            (l.shared.pending = null);
        }
      } while (!0);
      if (
        (C === null && (c = E),
        (l.baseState = c),
        (l.firstBaseUpdate = g),
        (l.lastBaseUpdate = C),
        (t = l.shared.interleaved),
        t !== null)
      ) {
        l = t;
        do (i |= l.lane), (l = l.next);
        while (l !== t);
      } else o === null && (l.shared.lanes = 0);
      (sn |= i), (e.lanes = i), (e.memoizedState = E);
    }
  }
  function ws(e, t, n) {
    if (((e = t.effects), (t.effects = null), e !== null))
      for (t = 0; t < e.length; t++) {
        var r = e[t],
          l = r.callback;
        if (l !== null) {
          if (((r.callback = null), (r = n), typeof l != "function"))
            throw Error(s(191, l));
          l.call(r);
        }
      }
  }
  var dr = {},
    wt = Ut(dr),
    pr = Ut(dr),
    mr = Ut(dr);
  function on(e) {
    if (e === dr) throw Error(s(174));
    return e;
  }
  function Wo(e, t) {
    switch ((ce(mr, t), ce(pr, e), ce(wt, dr), (e = t.nodeType), e)) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Wl(null, "");
        break;
      default:
        (e = e === 8 ? t.parentNode : t),
          (t = e.namespaceURI || null),
          (e = e.tagName),
          (t = Wl(t, e));
    }
    me(wt), ce(wt, t);
  }
  function Ln() {
    me(wt), me(pr), me(mr);
  }
  function ks(e) {
    on(mr.current);
    var t = on(wt.current),
      n = Wl(t, e.type);
    t !== n && (ce(pr, e), ce(wt, n));
  }
  function Ho(e) {
    pr.current === e && (me(wt), me(pr));
  }
  var ye = Ut(0);
  function fl(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (
          n !== null &&
          ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
        )
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if (t.flags & 128) return t;
      } else if (t.child !== null) {
        (t.child.return = t), (t = t.child);
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      (t.sibling.return = t.return), (t = t.sibling);
    }
    return null;
  }
  var Qo = [];
  function Go() {
    for (var e = 0; e < Qo.length; e++)
      Qo[e]._workInProgressVersionPrimary = null;
    Qo.length = 0;
  }
  var dl = Y.ReactCurrentDispatcher,
    Ko = Y.ReactCurrentBatchConfig,
    un = 0,
    xe = null,
    Ne = null,
    ze = null,
    pl = !1,
    hr = !1,
    gr = 0,
    _f = 0;
  function Ae() {
    throw Error(s(321));
  }
  function bo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!dt(e[n], t[n])) return !1;
    return !0;
  }
  function Xo(e, t, n, r, l, o) {
    if (
      ((un = o),
      (xe = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (dl.current = e === null || e.memoizedState === null ? Rf : Tf),
      (e = n(r, l)),
      hr)
    ) {
      o = 0;
      do {
        if (((hr = !1), (gr = 0), 25 <= o)) throw Error(s(301));
        (o += 1),
          (ze = Ne = null),
          (t.updateQueue = null),
          (dl.current = Lf),
          (e = n(r, l));
      } while (hr);
    }
    if (
      ((dl.current = gl),
      (t = Ne !== null && Ne.next !== null),
      (un = 0),
      (ze = Ne = xe = null),
      (pl = !1),
      t)
    )
      throw Error(s(300));
    return e;
  }
  function Yo() {
    var e = gr !== 0;
    return (gr = 0), e;
  }
  function kt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return ze === null ? (xe.memoizedState = ze = e) : (ze = ze.next = e), ze;
  }
  function ut() {
    if (Ne === null) {
      var e = xe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ne.next;
    var t = ze === null ? xe.memoizedState : ze.next;
    if (t !== null) (ze = t), (Ne = e);
    else {
      if (e === null) throw Error(s(310));
      (Ne = e),
        (e = {
          memoizedState: Ne.memoizedState,
          baseState: Ne.baseState,
          baseQueue: Ne.baseQueue,
          queue: Ne.queue,
          next: null,
        }),
        ze === null ? (xe.memoizedState = ze = e) : (ze = ze.next = e);
    }
    return ze;
  }
  function vr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Zo(e) {
    var t = ut(),
      n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = Ne,
      l = r.baseQueue,
      o = n.pending;
    if (o !== null) {
      if (l !== null) {
        var i = l.next;
        (l.next = o.next), (o.next = i);
      }
      (r.baseQueue = l = o), (n.pending = null);
    }
    if (l !== null) {
      (o = l.next), (r = r.baseState);
      var u = (i = null),
        c = null,
        g = o;
      do {
        var C = g.lane;
        if ((un & C) === C)
          c !== null &&
            (c = c.next =
              {
                lane: 0,
                action: g.action,
                hasEagerState: g.hasEagerState,
                eagerState: g.eagerState,
                next: null,
              }),
            (r = g.hasEagerState ? g.eagerState : e(r, g.action));
        else {
          var E = {
            lane: C,
            action: g.action,
            hasEagerState: g.hasEagerState,
            eagerState: g.eagerState,
            next: null,
          };
          c === null ? ((u = c = E), (i = r)) : (c = c.next = E),
            (xe.lanes |= C),
            (sn |= C);
        }
        g = g.next;
      } while (g !== null && g !== o);
      c === null ? (i = r) : (c.next = u),
        dt(r, t.memoizedState) || (Ge = !0),
        (t.memoizedState = r),
        (t.baseState = i),
        (t.baseQueue = c),
        (n.lastRenderedState = r);
    }
    if (((e = n.interleaved), e !== null)) {
      l = e;
      do (o = l.lane), (xe.lanes |= o), (sn |= o), (l = l.next);
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Jo(e) {
    var t = ut(),
      n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch,
      l = n.pending,
      o = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var i = (l = l.next);
      do (o = e(o, i.action)), (i = i.next);
      while (i !== l);
      dt(o, t.memoizedState) || (Ge = !0),
        (t.memoizedState = o),
        t.baseQueue === null && (t.baseState = o),
        (n.lastRenderedState = o);
    }
    return [o, r];
  }
  function Ss() {}
  function Cs(e, t) {
    var n = xe,
      r = ut(),
      l = t(),
      o = !dt(r.memoizedState, l);
    if (
      (o && ((r.memoizedState = l), (Ge = !0)),
      (r = r.queue),
      qo(_s.bind(null, n, r, e), [e]),
      r.getSnapshot !== t || o || (ze !== null && ze.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        yr(9, Ns.bind(null, n, r, l, t), void 0, null),
        Pe === null)
      )
        throw Error(s(349));
      un & 30 || Es(n, t, l);
    }
    return l;
  }
  function Es(e, t, n) {
    (e.flags |= 16384),
      (e = { getSnapshot: t, value: n }),
      (t = xe.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (xe.updateQueue = t),
          (t.stores = [e]))
        : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e));
  }
  function Ns(e, t, n, r) {
    (t.value = n), (t.getSnapshot = r), js(t) && zs(e);
  }
  function _s(e, t, n) {
    return n(function () {
      js(t) && zs(e);
    });
  }
  function js(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !dt(e, n);
    } catch {
      return !0;
    }
  }
  function zs(e) {
    var t = jt(e, 1);
    t !== null && vt(t, e, 1, -1);
  }
  function Ps(e) {
    var t = kt();
    return (
      typeof e == "function" && (e = e()),
      (t.memoizedState = t.baseState = e),
      (e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: vr,
        lastRenderedState: e,
      }),
      (t.queue = e),
      (e = e.dispatch = Pf.bind(null, xe, e)),
      [t.memoizedState, e]
    );
  }
  function yr(e, t, n, r) {
    return (
      (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
      (t = xe.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (xe.updateQueue = t),
          (t.lastEffect = e.next = e))
        : ((n = t.lastEffect),
          n === null
            ? (t.lastEffect = e.next = e)
            : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
      e
    );
  }
  function Rs() {
    return ut().memoizedState;
  }
  function ml(e, t, n, r) {
    var l = kt();
    (xe.flags |= e),
      (l.memoizedState = yr(1 | t, n, void 0, r === void 0 ? null : r));
  }
  function hl(e, t, n, r) {
    var l = ut();
    r = r === void 0 ? null : r;
    var o = void 0;
    if (Ne !== null) {
      var i = Ne.memoizedState;
      if (((o = i.destroy), r !== null && bo(r, i.deps))) {
        l.memoizedState = yr(t, n, o, r);
        return;
      }
    }
    (xe.flags |= e), (l.memoizedState = yr(1 | t, n, o, r));
  }
  function Ts(e, t) {
    return ml(8390656, 8, e, t);
  }
  function qo(e, t) {
    return hl(2048, 8, e, t);
  }
  function Ls(e, t) {
    return hl(4, 2, e, t);
  }
  function Ms(e, t) {
    return hl(4, 4, e, t);
  }
  function Os(e, t) {
    if (typeof t == "function")
      return (
        (e = e()),
        t(e),
        function () {
          t(null);
        }
      );
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function Is(e, t, n) {
    return (
      (n = n != null ? n.concat([e]) : null), hl(4, 4, Os.bind(null, t, e), n)
    );
  }
  function ei() {}
  function Ds(e, t) {
    var n = ut();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && bo(t, r[1])
      ? r[0]
      : ((n.memoizedState = [e, t]), e);
  }
  function Fs(e, t) {
    var n = ut();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && bo(t, r[1])
      ? r[0]
      : ((e = e()), (n.memoizedState = [e, t]), e);
  }
  function As(e, t, n) {
    return un & 21
      ? (dt(n, t) ||
          ((n = mu()), (xe.lanes |= n), (sn |= n), (e.baseState = !0)),
        t)
      : (e.baseState && ((e.baseState = !1), (Ge = !0)), (e.memoizedState = n));
  }
  function jf(e, t) {
    var n = ie;
    (ie = n !== 0 && 4 > n ? n : 4), e(!0);
    var r = Ko.transition;
    Ko.transition = {};
    try {
      e(!1), t();
    } finally {
      (ie = n), (Ko.transition = r);
    }
  }
  function Us() {
    return ut().memoizedState;
  }
  function zf(e, t, n) {
    var r = Kt(e);
    if (
      ((n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Vs(e))
    )
      Bs(t, n);
    else if (((n = vs(e, t, n, r)), n !== null)) {
      var l = We();
      vt(n, e, r, l), $s(n, t, r);
    }
  }
  function Pf(e, t, n) {
    var r = Kt(e),
      l = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (Vs(e)) Bs(t, l);
    else {
      var o = e.alternate;
      if (
        e.lanes === 0 &&
        (o === null || o.lanes === 0) &&
        ((o = t.lastRenderedReducer), o !== null)
      )
        try {
          var i = t.lastRenderedState,
            u = o(i, n);
          if (((l.hasEagerState = !0), (l.eagerState = u), dt(u, i))) {
            var c = t.interleaved;
            c === null
              ? ((l.next = l), Bo(t))
              : ((l.next = c.next), (c.next = l)),
              (t.interleaved = l);
            return;
          }
        } catch {
        } finally {
        }
      (n = vs(e, t, l, r)),
        n !== null && ((l = We()), vt(n, e, r, l), $s(n, t, r));
    }
  }
  function Vs(e) {
    var t = e.alternate;
    return e === xe || (t !== null && t === xe);
  }
  function Bs(e, t) {
    hr = pl = !0;
    var n = e.pending;
    n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
      (e.pending = t);
  }
  function $s(e, t, n) {
    if (n & 4194240) {
      var r = t.lanes;
      (r &= e.pendingLanes), (n |= r), (t.lanes = n), to(e, n);
    }
  }
  var gl = {
      readContext: it,
      useCallback: Ae,
      useContext: Ae,
      useEffect: Ae,
      useImperativeHandle: Ae,
      useInsertionEffect: Ae,
      useLayoutEffect: Ae,
      useMemo: Ae,
      useReducer: Ae,
      useRef: Ae,
      useState: Ae,
      useDebugValue: Ae,
      useDeferredValue: Ae,
      useTransition: Ae,
      useMutableSource: Ae,
      useSyncExternalStore: Ae,
      useId: Ae,
      unstable_isNewReconciler: !1,
    },
    Rf = {
      readContext: it,
      useCallback: function (e, t) {
        return (kt().memoizedState = [e, t === void 0 ? null : t]), e;
      },
      useContext: it,
      useEffect: Ts,
      useImperativeHandle: function (e, t, n) {
        return (
          (n = n != null ? n.concat([e]) : null),
          ml(4194308, 4, Os.bind(null, t, e), n)
        );
      },
      useLayoutEffect: function (e, t) {
        return ml(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        return ml(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var n = kt();
        return (
          (t = t === void 0 ? null : t),
          (e = e()),
          (n.memoizedState = [e, t]),
          e
        );
      },
      useReducer: function (e, t, n) {
        var r = kt();
        return (
          (t = n !== void 0 ? n(t) : t),
          (r.memoizedState = r.baseState = t),
          (e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t,
          }),
          (r.queue = e),
          (e = e.dispatch = zf.bind(null, xe, e)),
          [r.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = kt();
        return (e = { current: e }), (t.memoizedState = e);
      },
      useState: Ps,
      useDebugValue: ei,
      useDeferredValue: function (e) {
        return (kt().memoizedState = e);
      },
      useTransition: function () {
        var e = Ps(!1),
          t = e[0];
        return (e = jf.bind(null, e[1])), (kt().memoizedState = e), [t, e];
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (e, t, n) {
        var r = xe,
          l = kt();
        if (ve) {
          if (n === void 0) throw Error(s(407));
          n = n();
        } else {
          if (((n = t()), Pe === null)) throw Error(s(349));
          un & 30 || Es(r, t, n);
        }
        l.memoizedState = n;
        var o = { value: n, getSnapshot: t };
        return (
          (l.queue = o),
          Ts(_s.bind(null, r, o, e), [e]),
          (r.flags |= 2048),
          yr(9, Ns.bind(null, r, o, n, t), void 0, null),
          n
        );
      },
      useId: function () {
        var e = kt(),
          t = Pe.identifierPrefix;
        if (ve) {
          var n = _t,
            r = Nt;
          (n = (r & ~(1 << (32 - ft(r) - 1))).toString(32) + n),
            (t = ":" + t + "R" + n),
            (n = gr++),
            0 < n && (t += "H" + n.toString(32)),
            (t += ":");
        } else (n = _f++), (t = ":" + t + "r" + n.toString(32) + ":");
        return (e.memoizedState = t);
      },
      unstable_isNewReconciler: !1,
    },
    Tf = {
      readContext: it,
      useCallback: Ds,
      useContext: it,
      useEffect: qo,
      useImperativeHandle: Is,
      useInsertionEffect: Ls,
      useLayoutEffect: Ms,
      useMemo: Fs,
      useReducer: Zo,
      useRef: Rs,
      useState: function () {
        return Zo(vr);
      },
      useDebugValue: ei,
      useDeferredValue: function (e) {
        var t = ut();
        return As(t, Ne.memoizedState, e);
      },
      useTransition: function () {
        var e = Zo(vr)[0],
          t = ut().memoizedState;
        return [e, t];
      },
      useMutableSource: Ss,
      useSyncExternalStore: Cs,
      useId: Us,
      unstable_isNewReconciler: !1,
    },
    Lf = {
      readContext: it,
      useCallback: Ds,
      useContext: it,
      useEffect: qo,
      useImperativeHandle: Is,
      useInsertionEffect: Ls,
      useLayoutEffect: Ms,
      useMemo: Fs,
      useReducer: Jo,
      useRef: Rs,
      useState: function () {
        return Jo(vr);
      },
      useDebugValue: ei,
      useDeferredValue: function (e) {
        var t = ut();
        return Ne === null ? (t.memoizedState = e) : As(t, Ne.memoizedState, e);
      },
      useTransition: function () {
        var e = Jo(vr)[0],
          t = ut().memoizedState;
        return [e, t];
      },
      useMutableSource: Ss,
      useSyncExternalStore: Cs,
      useId: Us,
      unstable_isNewReconciler: !1,
    };
  function mt(e, t) {
    if (e && e.defaultProps) {
      (t = R({}, t)), (e = e.defaultProps);
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function ti(e, t, n, r) {
    (t = e.memoizedState),
      (n = n(r, t)),
      (n = n == null ? t : R({}, t, n)),
      (e.memoizedState = n),
      e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var vl = {
    isMounted: function (e) {
      return (e = e._reactInternals) ? qt(e) === e : !1;
    },
    enqueueSetState: function (e, t, n) {
      e = e._reactInternals;
      var r = We(),
        l = Kt(e),
        o = zt(r, l);
      (o.payload = t),
        n != null && (o.callback = n),
        (t = Wt(e, o, l)),
        t !== null && (vt(t, e, l, r), al(t, e, l));
    },
    enqueueReplaceState: function (e, t, n) {
      e = e._reactInternals;
      var r = We(),
        l = Kt(e),
        o = zt(r, l);
      (o.tag = 1),
        (o.payload = t),
        n != null && (o.callback = n),
        (t = Wt(e, o, l)),
        t !== null && (vt(t, e, l, r), al(t, e, l));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var n = We(),
        r = Kt(e),
        l = zt(n, r);
      (l.tag = 2),
        t != null && (l.callback = t),
        (t = Wt(e, l, r)),
        t !== null && (vt(t, e, r, n), al(t, e, r));
    },
  };
  function Ws(e, t, n, r, l, o, i) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(r, o, i)
        : t.prototype && t.prototype.isPureReactComponent
        ? !lr(n, r) || !lr(l, o)
        : !0
    );
  }
  function Hs(e, t, n) {
    var r = !1,
      l = Vt,
      o = t.contextType;
    return (
      typeof o == "object" && o !== null
        ? (o = it(o))
        : ((l = Qe(t) ? tn : Fe.current),
          (r = t.contextTypes),
          (o = (r = r != null) ? Nn(e, l) : Vt)),
      (t = new t(n, o)),
      (e.memoizedState =
        t.state !== null && t.state !== void 0 ? t.state : null),
      (t.updater = vl),
      (e.stateNode = t),
      (t._reactInternals = e),
      r &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = l),
        (e.__reactInternalMemoizedMaskedChildContext = o)),
      t
    );
  }
  function Qs(e, t, n, r) {
    (e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(n, r),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(n, r),
      t.state !== e && vl.enqueueReplaceState(t, t.state, null);
  }
  function ni(e, t, n, r) {
    var l = e.stateNode;
    (l.props = n), (l.state = e.memoizedState), (l.refs = {}), $o(e);
    var o = t.contextType;
    typeof o == "object" && o !== null
      ? (l.context = it(o))
      : ((o = Qe(t) ? tn : Fe.current), (l.context = Nn(e, o))),
      (l.state = e.memoizedState),
      (o = t.getDerivedStateFromProps),
      typeof o == "function" && (ti(e, t, o, n), (l.state = e.memoizedState)),
      typeof t.getDerivedStateFromProps == "function" ||
        typeof l.getSnapshotBeforeUpdate == "function" ||
        (typeof l.UNSAFE_componentWillMount != "function" &&
          typeof l.componentWillMount != "function") ||
        ((t = l.state),
        typeof l.componentWillMount == "function" && l.componentWillMount(),
        typeof l.UNSAFE_componentWillMount == "function" &&
          l.UNSAFE_componentWillMount(),
        t !== l.state && vl.enqueueReplaceState(l, l.state, null),
        cl(e, n, l, r),
        (l.state = e.memoizedState)),
      typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Mn(e, t) {
    try {
      var n = "",
        r = t;
      do (n += ee(r)), (r = r.return);
      while (r);
      var l = n;
    } catch (o) {
      l =
        `
Error generating stack: ` +
        o.message +
        `
` +
        o.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function ri(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function li(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  var Mf = typeof WeakMap == "function" ? WeakMap : Map;
  function Gs(e, t, n) {
    (n = zt(-1, n)), (n.tag = 3), (n.payload = { element: null });
    var r = t.value;
    return (
      (n.callback = function () {
        El || ((El = !0), (xi = r)), li(e, t);
      }),
      n
    );
  }
  function Ks(e, t, n) {
    (n = zt(-1, n)), (n.tag = 3);
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      (n.payload = function () {
        return r(l);
      }),
        (n.callback = function () {
          li(e, t);
        });
    }
    var o = e.stateNode;
    return (
      o !== null &&
        typeof o.componentDidCatch == "function" &&
        (n.callback = function () {
          li(e, t),
            typeof r != "function" &&
              (Qt === null ? (Qt = new Set([this])) : Qt.add(this));
          var i = t.stack;
          this.componentDidCatch(t.value, {
            componentStack: i !== null ? i : "",
          });
        }),
      n
    );
  }
  function bs(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Mf();
      var l = new Set();
      r.set(t, l);
    } else (l = r.get(t)), l === void 0 && ((l = new Set()), r.set(t, l));
    l.has(n) || (l.add(n), (e = Kf.bind(null, e, t, n)), t.then(e, e));
  }
  function Xs(e) {
    do {
      var t;
      if (
        ((t = e.tag === 13) &&
          ((t = e.memoizedState),
          (t = t !== null ? t.dehydrated !== null : !0)),
        t)
      )
        return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Ys(e, t, n, r, l) {
    return e.mode & 1
      ? ((e.flags |= 65536), (e.lanes = l), e)
      : (e === t
          ? (e.flags |= 65536)
          : ((e.flags |= 128),
            (n.flags |= 131072),
            (n.flags &= -52805),
            n.tag === 1 &&
              (n.alternate === null
                ? (n.tag = 17)
                : ((t = zt(-1, 1)), (t.tag = 2), Wt(n, t, 1))),
            (n.lanes |= 1)),
        e);
  }
  var Of = Y.ReactCurrentOwner,
    Ge = !1;
  function $e(e, t, n, r) {
    t.child = e === null ? gs(t, null, n, r) : Pn(t, e.child, n, r);
  }
  function Zs(e, t, n, r, l) {
    n = n.render;
    var o = t.ref;
    return (
      Tn(t, l),
      (r = Xo(e, t, n, r, o, l)),
      (n = Yo()),
      e !== null && !Ge
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~l),
          Pt(e, t, l))
        : (ve && n && Lo(t), (t.flags |= 1), $e(e, t, r, l), t.child)
    );
  }
  function Js(e, t, n, r, l) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" &&
        !_i(o) &&
        o.defaultProps === void 0 &&
        n.compare === null &&
        n.defaultProps === void 0
        ? ((t.tag = 15), (t.type = o), qs(e, t, o, r, l))
        : ((e = Rl(n.type, null, r, t, t.mode, l)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((o = e.child), !(e.lanes & l))) {
      var i = o.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : lr), n(i, r) && e.ref === t.ref)
      )
        return Pt(e, t, l);
    }
    return (
      (t.flags |= 1),
      (e = Xt(o, r)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function qs(e, t, n, r, l) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (lr(o, r) && e.ref === t.ref)
        if (((Ge = !1), (t.pendingProps = r = o), (e.lanes & l) !== 0))
          e.flags & 131072 && (Ge = !0);
        else return (t.lanes = e.lanes), Pt(e, t, l);
    }
    return oi(e, t, n, r, l);
  }
  function ea(e, t, n) {
    var r = t.pendingProps,
      l = r.children,
      o = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
      if (!(t.mode & 1))
        (t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          ce(In, nt),
          (nt |= n);
      else {
        if (!(n & 1073741824))
          return (
            (e = o !== null ? o.baseLanes | n : n),
            (t.lanes = t.childLanes = 1073741824),
            (t.memoizedState = {
              baseLanes: e,
              cachePool: null,
              transitions: null,
            }),
            (t.updateQueue = null),
            ce(In, nt),
            (nt |= e),
            null
          );
        (t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (r = o !== null ? o.baseLanes : n),
          ce(In, nt),
          (nt |= r);
      }
    else
      o !== null ? ((r = o.baseLanes | n), (t.memoizedState = null)) : (r = n),
        ce(In, nt),
        (nt |= r);
    return $e(e, t, l, n), t.child;
  }
  function ta(e, t) {
    var n = t.ref;
    ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
      ((t.flags |= 512), (t.flags |= 2097152));
  }
  function oi(e, t, n, r, l) {
    var o = Qe(n) ? tn : Fe.current;
    return (
      (o = Nn(t, o)),
      Tn(t, l),
      (n = Xo(e, t, n, r, o, l)),
      (r = Yo()),
      e !== null && !Ge
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~l),
          Pt(e, t, l))
        : (ve && r && Lo(t), (t.flags |= 1), $e(e, t, n, l), t.child)
    );
  }
  function na(e, t, n, r, l) {
    if (Qe(n)) {
      var o = !0;
      tl(t);
    } else o = !1;
    if ((Tn(t, l), t.stateNode === null))
      xl(e, t), Hs(t, n, r), ni(t, n, r, l), (r = !0);
    else if (e === null) {
      var i = t.stateNode,
        u = t.memoizedProps;
      i.props = u;
      var c = i.context,
        g = n.contextType;
      typeof g == "object" && g !== null
        ? (g = it(g))
        : ((g = Qe(n) ? tn : Fe.current), (g = Nn(t, g)));
      var C = n.getDerivedStateFromProps,
        E =
          typeof C == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function";
      E ||
        (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
          typeof i.componentWillReceiveProps != "function") ||
        ((u !== r || c !== g) && Qs(t, i, r, g)),
        ($t = !1);
      var k = t.memoizedState;
      (i.state = k),
        cl(t, r, i, l),
        (c = t.memoizedState),
        u !== r || k !== c || He.current || $t
          ? (typeof C == "function" && (ti(t, n, C, r), (c = t.memoizedState)),
            (u = $t || Ws(t, n, u, r, k, c, g))
              ? (E ||
                  (typeof i.UNSAFE_componentWillMount != "function" &&
                    typeof i.componentWillMount != "function") ||
                  (typeof i.componentWillMount == "function" &&
                    i.componentWillMount(),
                  typeof i.UNSAFE_componentWillMount == "function" &&
                    i.UNSAFE_componentWillMount()),
                typeof i.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof i.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = r),
                (t.memoizedState = c)),
            (i.props = r),
            (i.state = c),
            (i.context = g),
            (r = u))
          : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
            (r = !1));
    } else {
      (i = t.stateNode),
        ys(e, t),
        (u = t.memoizedProps),
        (g = t.type === t.elementType ? u : mt(t.type, u)),
        (i.props = g),
        (E = t.pendingProps),
        (k = i.context),
        (c = n.contextType),
        typeof c == "object" && c !== null
          ? (c = it(c))
          : ((c = Qe(n) ? tn : Fe.current), (c = Nn(t, c)));
      var P = n.getDerivedStateFromProps;
      (C =
        typeof P == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function") ||
        (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
          typeof i.componentWillReceiveProps != "function") ||
        ((u !== E || k !== c) && Qs(t, i, r, c)),
        ($t = !1),
        (k = t.memoizedState),
        (i.state = k),
        cl(t, r, i, l);
      var L = t.memoizedState;
      u !== E || k !== L || He.current || $t
        ? (typeof P == "function" && (ti(t, n, P, r), (L = t.memoizedState)),
          (g = $t || Ws(t, n, g, r, k, L, c) || !1)
            ? (C ||
                (typeof i.UNSAFE_componentWillUpdate != "function" &&
                  typeof i.componentWillUpdate != "function") ||
                (typeof i.componentWillUpdate == "function" &&
                  i.componentWillUpdate(r, L, c),
                typeof i.UNSAFE_componentWillUpdate == "function" &&
                  i.UNSAFE_componentWillUpdate(r, L, c)),
              typeof i.componentDidUpdate == "function" && (t.flags |= 4),
              typeof i.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof i.componentDidUpdate != "function" ||
                (u === e.memoizedProps && k === e.memoizedState) ||
                (t.flags |= 4),
              typeof i.getSnapshotBeforeUpdate != "function" ||
                (u === e.memoizedProps && k === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = r),
              (t.memoizedState = L)),
          (i.props = r),
          (i.state = L),
          (i.context = c),
          (r = g))
        : (typeof i.componentDidUpdate != "function" ||
            (u === e.memoizedProps && k === e.memoizedState) ||
            (t.flags |= 4),
          typeof i.getSnapshotBeforeUpdate != "function" ||
            (u === e.memoizedProps && k === e.memoizedState) ||
            (t.flags |= 1024),
          (r = !1));
    }
    return ii(e, t, n, r, o, l);
  }
  function ii(e, t, n, r, l, o) {
    ta(e, t);
    var i = (t.flags & 128) !== 0;
    if (!r && !i) return l && us(t, n, !1), Pt(e, t, o);
    (r = t.stateNode), (Of.current = t);
    var u =
      i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return (
      (t.flags |= 1),
      e !== null && i
        ? ((t.child = Pn(t, e.child, null, o)), (t.child = Pn(t, null, u, o)))
        : $e(e, t, u, o),
      (t.memoizedState = r.state),
      l && us(t, n, !0),
      t.child
    );
  }
  function ra(e) {
    var t = e.stateNode;
    t.pendingContext
      ? os(e, t.pendingContext, t.pendingContext !== t.context)
      : t.context && os(e, t.context, !1),
      Wo(e, t.containerInfo);
  }
  function la(e, t, n, r, l) {
    return zn(), Do(l), (t.flags |= 256), $e(e, t, n, r), t.child;
  }
  var ui = { dehydrated: null, treeContext: null, retryLane: 0 };
  function si(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function oa(e, t, n) {
    var r = t.pendingProps,
      l = ye.current,
      o = !1,
      i = (t.flags & 128) !== 0,
      u;
    if (
      ((u = i) ||
        (u = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0),
      u
        ? ((o = !0), (t.flags &= -129))
        : (e === null || e.memoizedState !== null) && (l |= 1),
      ce(ye, l & 1),
      e === null)
    )
      return (
        Io(t),
        (e = t.memoizedState),
        e !== null && ((e = e.dehydrated), e !== null)
          ? (t.mode & 1
              ? e.data === "$!"
                ? (t.lanes = 8)
                : (t.lanes = 1073741824)
              : (t.lanes = 1),
            null)
          : ((i = r.children),
            (e = r.fallback),
            o
              ? ((r = t.mode),
                (o = t.child),
                (i = { mode: "hidden", children: i }),
                !(r & 1) && o !== null
                  ? ((o.childLanes = 0), (o.pendingProps = i))
                  : (o = Tl(i, r, 0, null)),
                (e = dn(e, r, n, null)),
                (o.return = t),
                (e.return = t),
                (o.sibling = e),
                (t.child = o),
                (t.child.memoizedState = si(n)),
                (t.memoizedState = ui),
                e)
              : ai(t, i))
      );
    if (((l = e.memoizedState), l !== null && ((u = l.dehydrated), u !== null)))
      return If(e, t, i, r, u, l, n);
    if (o) {
      (o = r.fallback), (i = t.mode), (l = e.child), (u = l.sibling);
      var c = { mode: "hidden", children: r.children };
      return (
        !(i & 1) && t.child !== l
          ? ((r = t.child),
            (r.childLanes = 0),
            (r.pendingProps = c),
            (t.deletions = null))
          : ((r = Xt(l, c)), (r.subtreeFlags = l.subtreeFlags & 14680064)),
        u !== null ? (o = Xt(u, o)) : ((o = dn(o, i, n, null)), (o.flags |= 2)),
        (o.return = t),
        (r.return = t),
        (r.sibling = o),
        (t.child = r),
        (r = o),
        (o = t.child),
        (i = e.child.memoizedState),
        (i =
          i === null
            ? si(n)
            : {
                baseLanes: i.baseLanes | n,
                cachePool: null,
                transitions: i.transitions,
              }),
        (o.memoizedState = i),
        (o.childLanes = e.childLanes & ~n),
        (t.memoizedState = ui),
        r
      );
    }
    return (
      (o = e.child),
      (e = o.sibling),
      (r = Xt(o, { mode: "visible", children: r.children })),
      !(t.mode & 1) && (r.lanes = n),
      (r.return = t),
      (r.sibling = null),
      e !== null &&
        ((n = t.deletions),
        n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
      (t.child = r),
      (t.memoizedState = null),
      r
    );
  }
  function ai(e, t) {
    return (
      (t = Tl({ mode: "visible", children: t }, e.mode, 0, null)),
      (t.return = e),
      (e.child = t)
    );
  }
  function yl(e, t, n, r) {
    return (
      r !== null && Do(r),
      Pn(t, e.child, null, n),
      (e = ai(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function If(e, t, n, r, l, o, i) {
    if (n)
      return t.flags & 256
        ? ((t.flags &= -257), (r = ri(Error(s(422)))), yl(e, t, i, r))
        : t.memoizedState !== null
        ? ((t.child = e.child), (t.flags |= 128), null)
        : ((o = r.fallback),
          (l = t.mode),
          (r = Tl({ mode: "visible", children: r.children }, l, 0, null)),
          (o = dn(o, l, i, null)),
          (o.flags |= 2),
          (r.return = t),
          (o.return = t),
          (r.sibling = o),
          (t.child = r),
          t.mode & 1 && Pn(t, e.child, null, i),
          (t.child.memoizedState = si(i)),
          (t.memoizedState = ui),
          o);
    if (!(t.mode & 1)) return yl(e, t, i, null);
    if (l.data === "$!") {
      if (((r = l.nextSibling && l.nextSibling.dataset), r)) var u = r.dgst;
      return (
        (r = u), (o = Error(s(419))), (r = ri(o, r, void 0)), yl(e, t, i, r)
      );
    }
    if (((u = (i & e.childLanes) !== 0), Ge || u)) {
      if (((r = Pe), r !== null)) {
        switch (i & -i) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        (l = l & (r.suspendedLanes | i) ? 0 : l),
          l !== 0 &&
            l !== o.retryLane &&
            ((o.retryLane = l), jt(e, l), vt(r, e, l, -1));
      }
      return Ni(), (r = ri(Error(s(421)))), yl(e, t, i, r);
    }
    return l.data === "$?"
      ? ((t.flags |= 128),
        (t.child = e.child),
        (t = bf.bind(null, e)),
        (l._reactRetry = t),
        null)
      : ((e = o.treeContext),
        (tt = At(l.nextSibling)),
        (et = t),
        (ve = !0),
        (pt = null),
        e !== null &&
          ((lt[ot++] = Nt),
          (lt[ot++] = _t),
          (lt[ot++] = nn),
          (Nt = e.id),
          (_t = e.overflow),
          (nn = t)),
        (t = ai(t, r.children)),
        (t.flags |= 4096),
        t);
  }
  function ia(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Vo(e.return, t, n);
  }
  function ci(e, t, n, r, l) {
    var o = e.memoizedState;
    o === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: r,
          tail: n,
          tailMode: l,
        })
      : ((o.isBackwards = t),
        (o.rendering = null),
        (o.renderingStartTime = 0),
        (o.last = r),
        (o.tail = n),
        (o.tailMode = l));
  }
  function ua(e, t, n) {
    var r = t.pendingProps,
      l = r.revealOrder,
      o = r.tail;
    if (($e(e, t, r.children, n), (r = ye.current), r & 2))
      (r = (r & 1) | 2), (t.flags |= 128);
    else {
      if (e !== null && e.flags & 128)
        e: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && ia(e, n, t);
          else if (e.tag === 19) ia(e, n, t);
          else if (e.child !== null) {
            (e.child.return = e), (e = e.child);
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          (e.sibling.return = e.return), (e = e.sibling);
        }
      r &= 1;
    }
    if ((ce(ye, r), !(t.mode & 1))) t.memoizedState = null;
    else
      switch (l) {
        case "forwards":
          for (n = t.child, l = null; n !== null; )
            (e = n.alternate),
              e !== null && fl(e) === null && (l = n),
              (n = n.sibling);
          (n = l),
            n === null
              ? ((l = t.child), (t.child = null))
              : ((l = n.sibling), (n.sibling = null)),
            ci(t, !1, l, n, o);
          break;
        case "backwards":
          for (n = null, l = t.child, t.child = null; l !== null; ) {
            if (((e = l.alternate), e !== null && fl(e) === null)) {
              t.child = l;
              break;
            }
            (e = l.sibling), (l.sibling = n), (n = l), (l = e);
          }
          ci(t, !0, n, null, o);
          break;
        case "together":
          ci(t, !1, null, null, void 0);
          break;
        default:
          t.memoizedState = null;
      }
    return t.child;
  }
  function xl(e, t) {
    !(t.mode & 1) &&
      e !== null &&
      ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
  }
  function Pt(e, t, n) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (sn |= t.lanes),
      !(n & t.childLanes))
    )
      return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (
        e = t.child, n = Xt(e, e.pendingProps), t.child = n, n.return = t;
        e.sibling !== null;

      )
        (e = e.sibling),
          (n = n.sibling = Xt(e, e.pendingProps)),
          (n.return = t);
      n.sibling = null;
    }
    return t.child;
  }
  function Df(e, t, n) {
    switch (t.tag) {
      case 3:
        ra(t), zn();
        break;
      case 5:
        ks(t);
        break;
      case 1:
        Qe(t.type) && tl(t);
        break;
      case 4:
        Wo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context,
          l = t.memoizedProps.value;
        ce(ul, r._currentValue), (r._currentValue = l);
        break;
      case 13:
        if (((r = t.memoizedState), r !== null))
          return r.dehydrated !== null
            ? (ce(ye, ye.current & 1), (t.flags |= 128), null)
            : n & t.child.childLanes
            ? oa(e, t, n)
            : (ce(ye, ye.current & 1),
              (e = Pt(e, t, n)),
              e !== null ? e.sibling : null);
        ce(ye, ye.current & 1);
        break;
      case 19:
        if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
          if (r) return ua(e, t, n);
          t.flags |= 128;
        }
        if (
          ((l = t.memoizedState),
          l !== null &&
            ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
          ce(ye, ye.current),
          r)
        )
          break;
        return null;
      case 22:
      case 23:
        return (t.lanes = 0), ea(e, t, n);
    }
    return Pt(e, t, n);
  }
  var sa, fi, aa, ca;
  (sa = function (e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        (n.child.return = n), (n = n.child);
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      (n.sibling.return = n.return), (n = n.sibling);
    }
  }),
    (fi = function () {}),
    (aa = function (e, t, n, r) {
      var l = e.memoizedProps;
      if (l !== r) {
        (e = t.stateNode), on(wt.current);
        var o = null;
        switch (n) {
          case "input":
            (l = Ul(e, l)), (r = Ul(e, r)), (o = []);
            break;
          case "select":
            (l = R({}, l, { value: void 0 })),
              (r = R({}, r, { value: void 0 })),
              (o = []);
            break;
          case "textarea":
            (l = $l(e, l)), (r = $l(e, r)), (o = []);
            break;
          default:
            typeof l.onClick != "function" &&
              typeof r.onClick == "function" &&
              (e.onclick = Jr);
        }
        Hl(n, r);
        var i;
        n = null;
        for (g in l)
          if (!r.hasOwnProperty(g) && l.hasOwnProperty(g) && l[g] != null)
            if (g === "style") {
              var u = l[g];
              for (i in u) u.hasOwnProperty(i) && (n || (n = {}), (n[i] = ""));
            } else
              g !== "dangerouslySetInnerHTML" &&
                g !== "children" &&
                g !== "suppressContentEditableWarning" &&
                g !== "suppressHydrationWarning" &&
                g !== "autoFocus" &&
                (x.hasOwnProperty(g)
                  ? o || (o = [])
                  : (o = o || []).push(g, null));
        for (g in r) {
          var c = r[g];
          if (
            ((u = l != null ? l[g] : void 0),
            r.hasOwnProperty(g) && c !== u && (c != null || u != null))
          )
            if (g === "style")
              if (u) {
                for (i in u)
                  !u.hasOwnProperty(i) ||
                    (c && c.hasOwnProperty(i)) ||
                    (n || (n = {}), (n[i] = ""));
                for (i in c)
                  c.hasOwnProperty(i) &&
                    u[i] !== c[i] &&
                    (n || (n = {}), (n[i] = c[i]));
              } else n || (o || (o = []), o.push(g, n)), (n = c);
            else
              g === "dangerouslySetInnerHTML"
                ? ((c = c ? c.__html : void 0),
                  (u = u ? u.__html : void 0),
                  c != null && u !== c && (o = o || []).push(g, c))
                : g === "children"
                ? (typeof c != "string" && typeof c != "number") ||
                  (o = o || []).push(g, "" + c)
                : g !== "suppressContentEditableWarning" &&
                  g !== "suppressHydrationWarning" &&
                  (x.hasOwnProperty(g)
                    ? (c != null && g === "onScroll" && pe("scroll", e),
                      o || u === c || (o = []))
                    : (o = o || []).push(g, c));
        }
        n && (o = o || []).push("style", n);
        var g = o;
        (t.updateQueue = g) && (t.flags |= 4);
      }
    }),
    (ca = function (e, t, n, r) {
      n !== r && (t.flags |= 4);
    });
  function xr(e, t) {
    if (!ve)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var n = null; t !== null; )
            t.alternate !== null && (n = t), (t = t.sibling);
          n === null ? (e.tail = null) : (n.sibling = null);
          break;
        case "collapsed":
          n = e.tail;
          for (var r = null; n !== null; )
            n.alternate !== null && (r = n), (n = n.sibling);
          r === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (r.sibling = null);
      }
  }
  function Ue(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      n = 0,
      r = 0;
    if (t)
      for (var l = e.child; l !== null; )
        (n |= l.lanes | l.childLanes),
          (r |= l.subtreeFlags & 14680064),
          (r |= l.flags & 14680064),
          (l.return = e),
          (l = l.sibling);
    else
      for (l = e.child; l !== null; )
        (n |= l.lanes | l.childLanes),
          (r |= l.subtreeFlags),
          (r |= l.flags),
          (l.return = e),
          (l = l.sibling);
    return (e.subtreeFlags |= r), (e.childLanes = n), t;
  }
  function Ff(e, t, n) {
    var r = t.pendingProps;
    switch ((Mo(t), t.tag)) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ue(t), null;
      case 1:
        return Qe(t.type) && el(), Ue(t), null;
      case 3:
        return (
          (r = t.stateNode),
          Ln(),
          me(He),
          me(Fe),
          Go(),
          r.pendingContext &&
            ((r.context = r.pendingContext), (r.pendingContext = null)),
          (e === null || e.child === null) &&
            (ol(t)
              ? (t.flags |= 4)
              : e === null ||
                (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
                ((t.flags |= 1024), pt !== null && (Si(pt), (pt = null)))),
          fi(e, t),
          Ue(t),
          null
        );
      case 5:
        Ho(t);
        var l = on(mr.current);
        if (((n = t.type), e !== null && t.stateNode != null))
          aa(e, t, n, r, l),
            e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152));
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(s(166));
            return Ue(t), null;
          }
          if (((e = on(wt.current)), ol(t))) {
            (r = t.stateNode), (n = t.type);
            var o = t.memoizedProps;
            switch (((r[xt] = t), (r[ar] = o), (e = (t.mode & 1) !== 0), n)) {
              case "dialog":
                pe("cancel", r), pe("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                pe("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < ir.length; l++) pe(ir[l], r);
                break;
              case "source":
                pe("error", r);
                break;
              case "img":
              case "image":
              case "link":
                pe("error", r), pe("load", r);
                break;
              case "details":
                pe("toggle", r);
                break;
              case "input":
                Hi(r, o), pe("invalid", r);
                break;
              case "select":
                (r._wrapperState = { wasMultiple: !!o.multiple }),
                  pe("invalid", r);
                break;
              case "textarea":
                Ki(r, o), pe("invalid", r);
            }
            Hl(n, o), (l = null);
            for (var i in o)
              if (o.hasOwnProperty(i)) {
                var u = o[i];
                i === "children"
                  ? typeof u == "string"
                    ? r.textContent !== u &&
                      (o.suppressHydrationWarning !== !0 &&
                        Zr(r.textContent, u, e),
                      (l = ["children", u]))
                    : typeof u == "number" &&
                      r.textContent !== "" + u &&
                      (o.suppressHydrationWarning !== !0 &&
                        Zr(r.textContent, u, e),
                      (l = ["children", "" + u]))
                  : x.hasOwnProperty(i) &&
                    u != null &&
                    i === "onScroll" &&
                    pe("scroll", r);
              }
            switch (n) {
              case "input":
                zr(r), Gi(r, o, !0);
                break;
              case "textarea":
                zr(r), Xi(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof o.onClick == "function" && (r.onclick = Jr);
            }
            (r = l), (t.updateQueue = r), r !== null && (t.flags |= 4);
          } else {
            (i = l.nodeType === 9 ? l : l.ownerDocument),
              e === "http://www.w3.org/1999/xhtml" && (e = Yi(n)),
              e === "http://www.w3.org/1999/xhtml"
                ? n === "script"
                  ? ((e = i.createElement("div")),
                    (e.innerHTML = "<script></script>"),
                    (e = e.removeChild(e.firstChild)))
                  : typeof r.is == "string"
                  ? (e = i.createElement(n, { is: r.is }))
                  : ((e = i.createElement(n)),
                    n === "select" &&
                      ((i = e),
                      r.multiple
                        ? (i.multiple = !0)
                        : r.size && (i.size = r.size)))
                : (e = i.createElementNS(e, n)),
              (e[xt] = t),
              (e[ar] = r),
              sa(e, t, !1, !1),
              (t.stateNode = e);
            e: {
              switch (((i = Ql(n, r)), n)) {
                case "dialog":
                  pe("cancel", e), pe("close", e), (l = r);
                  break;
                case "iframe":
                case "object":
                case "embed":
                  pe("load", e), (l = r);
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < ir.length; l++) pe(ir[l], e);
                  l = r;
                  break;
                case "source":
                  pe("error", e), (l = r);
                  break;
                case "img":
                case "image":
                case "link":
                  pe("error", e), pe("load", e), (l = r);
                  break;
                case "details":
                  pe("toggle", e), (l = r);
                  break;
                case "input":
                  Hi(e, r), (l = Ul(e, r)), pe("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  (e._wrapperState = { wasMultiple: !!r.multiple }),
                    (l = R({}, r, { value: void 0 })),
                    pe("invalid", e);
                  break;
                case "textarea":
                  Ki(e, r), (l = $l(e, r)), pe("invalid", e);
                  break;
                default:
                  l = r;
              }
              Hl(n, l), (u = l);
              for (o in u)
                if (u.hasOwnProperty(o)) {
                  var c = u[o];
                  o === "style"
                    ? qi(e, c)
                    : o === "dangerouslySetInnerHTML"
                    ? ((c = c ? c.__html : void 0), c != null && Zi(e, c))
                    : o === "children"
                    ? typeof c == "string"
                      ? (n !== "textarea" || c !== "") && Bn(e, c)
                      : typeof c == "number" && Bn(e, "" + c)
                    : o !== "suppressContentEditableWarning" &&
                      o !== "suppressHydrationWarning" &&
                      o !== "autoFocus" &&
                      (x.hasOwnProperty(o)
                        ? c != null && o === "onScroll" && pe("scroll", e)
                        : c != null && J(e, o, c, i));
                }
              switch (n) {
                case "input":
                  zr(e), Gi(e, r, !1);
                  break;
                case "textarea":
                  zr(e), Xi(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + oe(r.value));
                  break;
                case "select":
                  (e.multiple = !!r.multiple),
                    (o = r.value),
                    o != null
                      ? pn(e, !!r.multiple, o, !1)
                      : r.defaultValue != null &&
                        pn(e, !!r.multiple, r.defaultValue, !0);
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Jr);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
        }
        return Ue(t), null;
      case 6:
        if (e && t.stateNode != null) ca(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
          if (((n = on(mr.current)), on(wt.current), ol(t))) {
            if (
              ((r = t.stateNode),
              (n = t.memoizedProps),
              (r[xt] = t),
              (o = r.nodeValue !== n) && ((e = et), e !== null))
            )
              switch (e.tag) {
                case 3:
                  Zr(r.nodeValue, n, (e.mode & 1) !== 0);
                  break;
                case 5:
                  e.memoizedProps.suppressHydrationWarning !== !0 &&
                    Zr(r.nodeValue, n, (e.mode & 1) !== 0);
              }
            o && (t.flags |= 4);
          } else
            (r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
              (r[xt] = t),
              (t.stateNode = r);
        }
        return Ue(t), null;
      case 13:
        if (
          (me(ye),
          (r = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (ve && tt !== null && t.mode & 1 && !(t.flags & 128))
            ps(), zn(), (t.flags |= 98560), (o = !1);
          else if (((o = ol(t)), r !== null && r.dehydrated !== null)) {
            if (e === null) {
              if (!o) throw Error(s(318));
              if (
                ((o = t.memoizedState),
                (o = o !== null ? o.dehydrated : null),
                !o)
              )
                throw Error(s(317));
              o[xt] = t;
            } else
              zn(),
                !(t.flags & 128) && (t.memoizedState = null),
                (t.flags |= 4);
            Ue(t), (o = !1);
          } else pt !== null && (Si(pt), (pt = null)), (o = !0);
          if (!o) return t.flags & 65536 ? t : null;
        }
        return t.flags & 128
          ? ((t.lanes = n), t)
          : ((r = r !== null),
            r !== (e !== null && e.memoizedState !== null) &&
              r &&
              ((t.child.flags |= 8192),
              t.mode & 1 &&
                (e === null || ye.current & 1 ? _e === 0 && (_e = 3) : Ni())),
            t.updateQueue !== null && (t.flags |= 4),
            Ue(t),
            null);
      case 4:
        return (
          Ln(),
          fi(e, t),
          e === null && ur(t.stateNode.containerInfo),
          Ue(t),
          null
        );
      case 10:
        return Uo(t.type._context), Ue(t), null;
      case 17:
        return Qe(t.type) && el(), Ue(t), null;
      case 19:
        if ((me(ye), (o = t.memoizedState), o === null)) return Ue(t), null;
        if (((r = (t.flags & 128) !== 0), (i = o.rendering), i === null))
          if (r) xr(o, !1);
          else {
            if (_e !== 0 || (e !== null && e.flags & 128))
              for (e = t.child; e !== null; ) {
                if (((i = fl(e)), i !== null)) {
                  for (
                    t.flags |= 128,
                      xr(o, !1),
                      r = i.updateQueue,
                      r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                      t.subtreeFlags = 0,
                      r = n,
                      n = t.child;
                    n !== null;

                  )
                    (o = n),
                      (e = r),
                      (o.flags &= 14680066),
                      (i = o.alternate),
                      i === null
                        ? ((o.childLanes = 0),
                          (o.lanes = e),
                          (o.child = null),
                          (o.subtreeFlags = 0),
                          (o.memoizedProps = null),
                          (o.memoizedState = null),
                          (o.updateQueue = null),
                          (o.dependencies = null),
                          (o.stateNode = null))
                        : ((o.childLanes = i.childLanes),
                          (o.lanes = i.lanes),
                          (o.child = i.child),
                          (o.subtreeFlags = 0),
                          (o.deletions = null),
                          (o.memoizedProps = i.memoizedProps),
                          (o.memoizedState = i.memoizedState),
                          (o.updateQueue = i.updateQueue),
                          (o.type = i.type),
                          (e = i.dependencies),
                          (o.dependencies =
                            e === null
                              ? null
                              : {
                                  lanes: e.lanes,
                                  firstContext: e.firstContext,
                                })),
                      (n = n.sibling);
                  return ce(ye, (ye.current & 1) | 2), t.child;
                }
                e = e.sibling;
              }
            o.tail !== null &&
              ke() > Dn &&
              ((t.flags |= 128), (r = !0), xr(o, !1), (t.lanes = 4194304));
          }
        else {
          if (!r)
            if (((e = fl(i)), e !== null)) {
              if (
                ((t.flags |= 128),
                (r = !0),
                (n = e.updateQueue),
                n !== null && ((t.updateQueue = n), (t.flags |= 4)),
                xr(o, !0),
                o.tail === null &&
                  o.tailMode === "hidden" &&
                  !i.alternate &&
                  !ve)
              )
                return Ue(t), null;
            } else
              2 * ke() - o.renderingStartTime > Dn &&
                n !== 1073741824 &&
                ((t.flags |= 128), (r = !0), xr(o, !1), (t.lanes = 4194304));
          o.isBackwards
            ? ((i.sibling = t.child), (t.child = i))
            : ((n = o.last),
              n !== null ? (n.sibling = i) : (t.child = i),
              (o.last = i));
        }
        return o.tail !== null
          ? ((t = o.tail),
            (o.rendering = t),
            (o.tail = t.sibling),
            (o.renderingStartTime = ke()),
            (t.sibling = null),
            (n = ye.current),
            ce(ye, r ? (n & 1) | 2 : n & 1),
            t)
          : (Ue(t), null);
      case 22:
      case 23:
        return (
          Ei(),
          (r = t.memoizedState !== null),
          e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
          r && t.mode & 1
            ? nt & 1073741824 &&
              (Ue(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : Ue(t),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function Af(e, t) {
    switch ((Mo(t), t.tag)) {
      case 1:
        return (
          Qe(t.type) && el(),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          Ln(),
          me(He),
          me(Fe),
          Go(),
          (e = t.flags),
          e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 5:
        return Ho(t), null;
      case 13:
        if (
          (me(ye), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(s(340));
          zn();
        }
        return (
          (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return me(ye), null;
      case 4:
        return Ln(), null;
      case 10:
        return Uo(t.type._context), null;
      case 22:
      case 23:
        return Ei(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var wl = !1,
    Ve = !1,
    Uf = typeof WeakSet == "function" ? WeakSet : Set,
    T = null;
  function On(e, t) {
    var n = e.ref;
    if (n !== null)
      if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          we(e, t, r);
        }
      else n.current = null;
  }
  function di(e, t, n) {
    try {
      n();
    } catch (r) {
      we(e, t, r);
    }
  }
  var fa = !1;
  function Vf(e, t) {
    if (((Eo = Vr), (e = Wu()), go(e))) {
      if ("selectionStart" in e)
        var n = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          n = ((n = e.ownerDocument) && n.defaultView) || window;
          var r = n.getSelection && n.getSelection();
          if (r && r.rangeCount !== 0) {
            n = r.anchorNode;
            var l = r.anchorOffset,
              o = r.focusNode;
            r = r.focusOffset;
            try {
              n.nodeType, o.nodeType;
            } catch {
              n = null;
              break e;
            }
            var i = 0,
              u = -1,
              c = -1,
              g = 0,
              C = 0,
              E = e,
              k = null;
            t: for (;;) {
              for (
                var P;
                E !== n || (l !== 0 && E.nodeType !== 3) || (u = i + l),
                  E !== o || (r !== 0 && E.nodeType !== 3) || (c = i + r),
                  E.nodeType === 3 && (i += E.nodeValue.length),
                  (P = E.firstChild) !== null;

              )
                (k = E), (E = P);
              for (;;) {
                if (E === e) break t;
                if (
                  (k === n && ++g === l && (u = i),
                  k === o && ++C === r && (c = i),
                  (P = E.nextSibling) !== null)
                )
                  break;
                (E = k), (k = E.parentNode);
              }
              E = P;
            }
            n = u === -1 || c === -1 ? null : { start: u, end: c };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      No = { focusedElem: e, selectionRange: n }, Vr = !1, T = t;
      T !== null;

    )
      if (((t = T), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
        (e.return = t), (T = e);
      else
        for (; T !== null; ) {
          t = T;
          try {
            var L = t.alternate;
            if (t.flags & 1024)
              switch (t.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (L !== null) {
                    var M = L.memoizedProps,
                      Se = L.memoizedState,
                      p = t.stateNode,
                      f = p.getSnapshotBeforeUpdate(
                        t.elementType === t.type ? M : mt(t.type, M),
                        Se
                      );
                    p.__reactInternalSnapshotBeforeUpdate = f;
                  }
                  break;
                case 3:
                  var m = t.stateNode.containerInfo;
                  m.nodeType === 1
                    ? (m.textContent = "")
                    : m.nodeType === 9 &&
                      m.documentElement &&
                      m.removeChild(m.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(s(163));
              }
          } catch (N) {
            we(t, t.return, N);
          }
          if (((e = t.sibling), e !== null)) {
            (e.return = t.return), (T = e);
            break;
          }
          T = t.return;
        }
    return (L = fa), (fa = !1), L;
  }
  function wr(e, t, n) {
    var r = t.updateQueue;
    if (((r = r !== null ? r.lastEffect : null), r !== null)) {
      var l = (r = r.next);
      do {
        if ((l.tag & e) === e) {
          var o = l.destroy;
          (l.destroy = void 0), o !== void 0 && di(t, n, o);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function kl(e, t) {
    if (
      ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
    ) {
      var n = (t = t.next);
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function pi(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : (t.current = e);
    }
  }
  function da(e) {
    var t = e.alternate;
    t !== null && ((e.alternate = null), da(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 &&
        ((t = e.stateNode),
        t !== null &&
          (delete t[xt],
          delete t[ar],
          delete t[Po],
          delete t[Sf],
          delete t[Cf])),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null);
  }
  function pa(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function ma(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || pa(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

      ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        (e.child.return = e), (e = e.child);
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function mi(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      (e = e.stateNode),
        t
          ? n.nodeType === 8
            ? n.parentNode.insertBefore(e, t)
            : n.insertBefore(e, t)
          : (n.nodeType === 8
              ? ((t = n.parentNode), t.insertBefore(e, n))
              : ((t = n), t.appendChild(e)),
            (n = n._reactRootContainer),
            n != null || t.onclick !== null || (t.onclick = Jr));
    else if (r !== 4 && ((e = e.child), e !== null))
      for (mi(e, t, n), e = e.sibling; e !== null; )
        mi(e, t, n), (e = e.sibling);
  }
  function hi(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      (e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && ((e = e.child), e !== null))
      for (hi(e, t, n), e = e.sibling; e !== null; )
        hi(e, t, n), (e = e.sibling);
  }
  var Le = null,
    ht = !1;
  function Ht(e, t, n) {
    for (n = n.child; n !== null; ) ha(e, t, n), (n = n.sibling);
  }
  function ha(e, t, n) {
    if (yt && typeof yt.onCommitFiberUnmount == "function")
      try {
        yt.onCommitFiberUnmount(Or, n);
      } catch {}
    switch (n.tag) {
      case 5:
        Ve || On(n, t);
      case 6:
        var r = Le,
          l = ht;
        (Le = null),
          Ht(e, t, n),
          (Le = r),
          (ht = l),
          Le !== null &&
            (ht
              ? ((e = Le),
                (n = n.stateNode),
                e.nodeType === 8
                  ? e.parentNode.removeChild(n)
                  : e.removeChild(n))
              : Le.removeChild(n.stateNode));
        break;
      case 18:
        Le !== null &&
          (ht
            ? ((e = Le),
              (n = n.stateNode),
              e.nodeType === 8
                ? zo(e.parentNode, n)
                : e.nodeType === 1 && zo(e, n),
              Jn(e))
            : zo(Le, n.stateNode));
        break;
      case 4:
        (r = Le),
          (l = ht),
          (Le = n.stateNode.containerInfo),
          (ht = !0),
          Ht(e, t, n),
          (Le = r),
          (ht = l);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !Ve &&
          ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
        ) {
          l = r = r.next;
          do {
            var o = l,
              i = o.destroy;
            (o = o.tag),
              i !== void 0 && (o & 2 || o & 4) && di(n, t, i),
              (l = l.next);
          } while (l !== r);
        }
        Ht(e, t, n);
        break;
      case 1:
        if (
          !Ve &&
          (On(n, t),
          (r = n.stateNode),
          typeof r.componentWillUnmount == "function")
        )
          try {
            (r.props = n.memoizedProps),
              (r.state = n.memoizedState),
              r.componentWillUnmount();
          } catch (u) {
            we(n, t, u);
          }
        Ht(e, t, n);
        break;
      case 21:
        Ht(e, t, n);
        break;
      case 22:
        n.mode & 1
          ? ((Ve = (r = Ve) || n.memoizedState !== null), Ht(e, t, n), (Ve = r))
          : Ht(e, t, n);
        break;
      default:
        Ht(e, t, n);
    }
  }
  function ga(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Uf()),
        t.forEach(function (r) {
          var l = Xf.bind(null, e, r);
          n.has(r) || (n.add(r), r.then(l, l));
        });
    }
  }
  function gt(e, t) {
    var n = t.deletions;
    if (n !== null)
      for (var r = 0; r < n.length; r++) {
        var l = n[r];
        try {
          var o = e,
            i = t,
            u = i;
          e: for (; u !== null; ) {
            switch (u.tag) {
              case 5:
                (Le = u.stateNode), (ht = !1);
                break e;
              case 3:
                (Le = u.stateNode.containerInfo), (ht = !0);
                break e;
              case 4:
                (Le = u.stateNode.containerInfo), (ht = !0);
                break e;
            }
            u = u.return;
          }
          if (Le === null) throw Error(s(160));
          ha(o, i, l), (Le = null), (ht = !1);
          var c = l.alternate;
          c !== null && (c.return = null), (l.return = null);
        } catch (g) {
          we(l, t, g);
        }
      }
    if (t.subtreeFlags & 12854)
      for (t = t.child; t !== null; ) va(t, e), (t = t.sibling);
  }
  function va(e, t) {
    var n = e.alternate,
      r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((gt(t, e), St(e), r & 4)) {
          try {
            wr(3, e, e.return), kl(3, e);
          } catch (M) {
            we(e, e.return, M);
          }
          try {
            wr(5, e, e.return);
          } catch (M) {
            we(e, e.return, M);
          }
        }
        break;
      case 1:
        gt(t, e), St(e), r & 512 && n !== null && On(n, n.return);
        break;
      case 5:
        if (
          (gt(t, e),
          St(e),
          r & 512 && n !== null && On(n, n.return),
          e.flags & 32)
        ) {
          var l = e.stateNode;
          try {
            Bn(l, "");
          } catch (M) {
            we(e, e.return, M);
          }
        }
        if (r & 4 && ((l = e.stateNode), l != null)) {
          var o = e.memoizedProps,
            i = n !== null ? n.memoizedProps : o,
            u = e.type,
            c = e.updateQueue;
          if (((e.updateQueue = null), c !== null))
            try {
              u === "input" && o.type === "radio" && o.name != null && Qi(l, o),
                Ql(u, i);
              var g = Ql(u, o);
              for (i = 0; i < c.length; i += 2) {
                var C = c[i],
                  E = c[i + 1];
                C === "style"
                  ? qi(l, E)
                  : C === "dangerouslySetInnerHTML"
                  ? Zi(l, E)
                  : C === "children"
                  ? Bn(l, E)
                  : J(l, C, E, g);
              }
              switch (u) {
                case "input":
                  Vl(l, o);
                  break;
                case "textarea":
                  bi(l, o);
                  break;
                case "select":
                  var k = l._wrapperState.wasMultiple;
                  l._wrapperState.wasMultiple = !!o.multiple;
                  var P = o.value;
                  P != null
                    ? pn(l, !!o.multiple, P, !1)
                    : k !== !!o.multiple &&
                      (o.defaultValue != null
                        ? pn(l, !!o.multiple, o.defaultValue, !0)
                        : pn(l, !!o.multiple, o.multiple ? [] : "", !1));
              }
              l[ar] = o;
            } catch (M) {
              we(e, e.return, M);
            }
        }
        break;
      case 6:
        if ((gt(t, e), St(e), r & 4)) {
          if (e.stateNode === null) throw Error(s(162));
          (l = e.stateNode), (o = e.memoizedProps);
          try {
            l.nodeValue = o;
          } catch (M) {
            we(e, e.return, M);
          }
        }
        break;
      case 3:
        if (
          (gt(t, e), St(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            Jn(t.containerInfo);
          } catch (M) {
            we(e, e.return, M);
          }
        break;
      case 4:
        gt(t, e), St(e);
        break;
      case 13:
        gt(t, e),
          St(e),
          (l = e.child),
          l.flags & 8192 &&
            ((o = l.memoizedState !== null),
            (l.stateNode.isHidden = o),
            !o ||
              (l.alternate !== null && l.alternate.memoizedState !== null) ||
              (yi = ke())),
          r & 4 && ga(e);
        break;
      case 22:
        if (
          ((C = n !== null && n.memoizedState !== null),
          e.mode & 1 ? ((Ve = (g = Ve) || C), gt(t, e), (Ve = g)) : gt(t, e),
          St(e),
          r & 8192)
        ) {
          if (
            ((g = e.memoizedState !== null),
            (e.stateNode.isHidden = g) && !C && e.mode & 1)
          )
            for (T = e, C = e.child; C !== null; ) {
              for (E = T = C; T !== null; ) {
                switch (((k = T), (P = k.child), k.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    wr(4, k, k.return);
                    break;
                  case 1:
                    On(k, k.return);
                    var L = k.stateNode;
                    if (typeof L.componentWillUnmount == "function") {
                      (r = k), (n = k.return);
                      try {
                        (t = r),
                          (L.props = t.memoizedProps),
                          (L.state = t.memoizedState),
                          L.componentWillUnmount();
                      } catch (M) {
                        we(r, n, M);
                      }
                    }
                    break;
                  case 5:
                    On(k, k.return);
                    break;
                  case 22:
                    if (k.memoizedState !== null) {
                      wa(E);
                      continue;
                    }
                }
                P !== null ? ((P.return = k), (T = P)) : wa(E);
              }
              C = C.sibling;
            }
          e: for (C = null, E = e; ; ) {
            if (E.tag === 5) {
              if (C === null) {
                C = E;
                try {
                  (l = E.stateNode),
                    g
                      ? ((o = l.style),
                        typeof o.setProperty == "function"
                          ? o.setProperty("display", "none", "important")
                          : (o.display = "none"))
                      : ((u = E.stateNode),
                        (c = E.memoizedProps.style),
                        (i =
                          c != null && c.hasOwnProperty("display")
                            ? c.display
                            : null),
                        (u.style.display = Ji("display", i)));
                } catch (M) {
                  we(e, e.return, M);
                }
              }
            } else if (E.tag === 6) {
              if (C === null)
                try {
                  E.stateNode.nodeValue = g ? "" : E.memoizedProps;
                } catch (M) {
                  we(e, e.return, M);
                }
            } else if (
              ((E.tag !== 22 && E.tag !== 23) ||
                E.memoizedState === null ||
                E === e) &&
              E.child !== null
            ) {
              (E.child.return = E), (E = E.child);
              continue;
            }
            if (E === e) break e;
            for (; E.sibling === null; ) {
              if (E.return === null || E.return === e) break e;
              C === E && (C = null), (E = E.return);
            }
            C === E && (C = null),
              (E.sibling.return = E.return),
              (E = E.sibling);
          }
        }
        break;
      case 19:
        gt(t, e), St(e), r & 4 && ga(e);
        break;
      case 21:
        break;
      default:
        gt(t, e), St(e);
    }
  }
  function St(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (pa(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(s(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && (Bn(l, ""), (r.flags &= -33));
            var o = ma(e);
            hi(e, o, l);
            break;
          case 3:
          case 4:
            var i = r.stateNode.containerInfo,
              u = ma(e);
            mi(e, u, i);
            break;
          default:
            throw Error(s(161));
        }
      } catch (c) {
        we(e, e.return, c);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Bf(e, t, n) {
    (T = e), ya(e);
  }
  function ya(e, t, n) {
    for (var r = (e.mode & 1) !== 0; T !== null; ) {
      var l = T,
        o = l.child;
      if (l.tag === 22 && r) {
        var i = l.memoizedState !== null || wl;
        if (!i) {
          var u = l.alternate,
            c = (u !== null && u.memoizedState !== null) || Ve;
          u = wl;
          var g = Ve;
          if (((wl = i), (Ve = c) && !g))
            for (T = l; T !== null; )
              (i = T),
                (c = i.child),
                i.tag === 22 && i.memoizedState !== null
                  ? ka(l)
                  : c !== null
                  ? ((c.return = i), (T = c))
                  : ka(l);
          for (; o !== null; ) (T = o), ya(o), (o = o.sibling);
          (T = l), (wl = u), (Ve = g);
        }
        xa(e);
      } else
        l.subtreeFlags & 8772 && o !== null ? ((o.return = l), (T = o)) : xa(e);
    }
  }
  function xa(e) {
    for (; T !== null; ) {
      var t = T;
      if (t.flags & 8772) {
        var n = t.alternate;
        try {
          if (t.flags & 8772)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                Ve || kl(5, t);
                break;
              case 1:
                var r = t.stateNode;
                if (t.flags & 4 && !Ve)
                  if (n === null) r.componentDidMount();
                  else {
                    var l =
                      t.elementType === t.type
                        ? n.memoizedProps
                        : mt(t.type, n.memoizedProps);
                    r.componentDidUpdate(
                      l,
                      n.memoizedState,
                      r.__reactInternalSnapshotBeforeUpdate
                    );
                  }
                var o = t.updateQueue;
                o !== null && ws(t, o, r);
                break;
              case 3:
                var i = t.updateQueue;
                if (i !== null) {
                  if (((n = null), t.child !== null))
                    switch (t.child.tag) {
                      case 5:
                        n = t.child.stateNode;
                        break;
                      case 1:
                        n = t.child.stateNode;
                    }
                  ws(t, i, n);
                }
                break;
              case 5:
                var u = t.stateNode;
                if (n === null && t.flags & 4) {
                  n = u;
                  var c = t.memoizedProps;
                  switch (t.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      c.autoFocus && n.focus();
                      break;
                    case "img":
                      c.src && (n.src = c.src);
                  }
                }
                break;
              case 6:
                break;
              case 4:
                break;
              case 12:
                break;
              case 13:
                if (t.memoizedState === null) {
                  var g = t.alternate;
                  if (g !== null) {
                    var C = g.memoizedState;
                    if (C !== null) {
                      var E = C.dehydrated;
                      E !== null && Jn(E);
                    }
                  }
                }
                break;
              case 19:
              case 17:
              case 21:
              case 22:
              case 23:
              case 25:
                break;
              default:
                throw Error(s(163));
            }
          Ve || (t.flags & 512 && pi(t));
        } catch (k) {
          we(t, t.return, k);
        }
      }
      if (t === e) {
        T = null;
        break;
      }
      if (((n = t.sibling), n !== null)) {
        (n.return = t.return), (T = n);
        break;
      }
      T = t.return;
    }
  }
  function wa(e) {
    for (; T !== null; ) {
      var t = T;
      if (t === e) {
        T = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        (n.return = t.return), (T = n);
        break;
      }
      T = t.return;
    }
  }
  function ka(e) {
    for (; T !== null; ) {
      var t = T;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              kl(4, t);
            } catch (c) {
              we(t, n, c);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (c) {
                we(t, l, c);
              }
            }
            var o = t.return;
            try {
              pi(t);
            } catch (c) {
              we(t, o, c);
            }
            break;
          case 5:
            var i = t.return;
            try {
              pi(t);
            } catch (c) {
              we(t, i, c);
            }
        }
      } catch (c) {
        we(t, t.return, c);
      }
      if (t === e) {
        T = null;
        break;
      }
      var u = t.sibling;
      if (u !== null) {
        (u.return = t.return), (T = u);
        break;
      }
      T = t.return;
    }
  }
  var $f = Math.ceil,
    Sl = Y.ReactCurrentDispatcher,
    gi = Y.ReactCurrentOwner,
    st = Y.ReactCurrentBatchConfig,
    q = 0,
    Pe = null,
    Ce = null,
    Me = 0,
    nt = 0,
    In = Ut(0),
    _e = 0,
    kr = null,
    sn = 0,
    Cl = 0,
    vi = 0,
    Sr = null,
    Ke = null,
    yi = 0,
    Dn = 1 / 0,
    Rt = null,
    El = !1,
    xi = null,
    Qt = null,
    Nl = !1,
    Gt = null,
    _l = 0,
    Cr = 0,
    wi = null,
    jl = -1,
    zl = 0;
  function We() {
    return q & 6 ? ke() : jl !== -1 ? jl : (jl = ke());
  }
  function Kt(e) {
    return e.mode & 1
      ? q & 2 && Me !== 0
        ? Me & -Me
        : Nf.transition !== null
        ? (zl === 0 && (zl = mu()), zl)
        : ((e = ie),
          e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : Cu(e.type))),
          e)
      : 1;
  }
  function vt(e, t, n, r) {
    if (50 < Cr) throw ((Cr = 0), (wi = null), Error(s(185)));
    Kn(e, n, r),
      (!(q & 2) || e !== Pe) &&
        (e === Pe && (!(q & 2) && (Cl |= n), _e === 4 && bt(e, Me)),
        be(e, r),
        n === 1 && q === 0 && !(t.mode & 1) && ((Dn = ke() + 500), nl && Bt()));
  }
  function be(e, t) {
    var n = e.callbackNode;
    Ec(e, t);
    var r = Fr(e, e === Pe ? Me : 0);
    if (r === 0)
      n !== null && fu(n), (e.callbackNode = null), (e.callbackPriority = 0);
    else if (((t = r & -r), e.callbackPriority !== t)) {
      if ((n != null && fu(n), t === 1))
        e.tag === 0 ? Ef(Ca.bind(null, e)) : ss(Ca.bind(null, e)),
          wf(function () {
            !(q & 6) && Bt();
          }),
          (n = null);
      else {
        switch (hu(r)) {
          case 1:
            n = Jl;
            break;
          case 4:
            n = du;
            break;
          case 16:
            n = Mr;
            break;
          case 536870912:
            n = pu;
            break;
          default:
            n = Mr;
        }
        n = Ta(n, Sa.bind(null, e));
      }
      (e.callbackPriority = t), (e.callbackNode = n);
    }
  }
  function Sa(e, t) {
    if (((jl = -1), (zl = 0), q & 6)) throw Error(s(327));
    var n = e.callbackNode;
    if (Fn() && e.callbackNode !== n) return null;
    var r = Fr(e, e === Pe ? Me : 0);
    if (r === 0) return null;
    if (r & 30 || r & e.expiredLanes || t) t = Pl(e, r);
    else {
      t = r;
      var l = q;
      q |= 2;
      var o = Na();
      (Pe !== e || Me !== t) && ((Rt = null), (Dn = ke() + 500), cn(e, t));
      do
        try {
          Qf();
          break;
        } catch (u) {
          Ea(e, u);
        }
      while (!0);
      Ao(),
        (Sl.current = o),
        (q = l),
        Ce !== null ? (t = 0) : ((Pe = null), (Me = 0), (t = _e));
    }
    if (t !== 0) {
      if (
        (t === 2 && ((l = ql(e)), l !== 0 && ((r = l), (t = ki(e, l)))),
        t === 1)
      )
        throw ((n = kr), cn(e, 0), bt(e, r), be(e, ke()), n);
      if (t === 6) bt(e, r);
      else {
        if (
          ((l = e.current.alternate),
          !(r & 30) &&
            !Wf(l) &&
            ((t = Pl(e, r)),
            t === 2 && ((o = ql(e)), o !== 0 && ((r = o), (t = ki(e, o)))),
            t === 1))
        )
          throw ((n = kr), cn(e, 0), bt(e, r), be(e, ke()), n);
        switch (((e.finishedWork = l), (e.finishedLanes = r), t)) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            fn(e, Ke, Rt);
            break;
          case 3:
            if (
              (bt(e, r),
              (r & 130023424) === r && ((t = yi + 500 - ke()), 10 < t))
            ) {
              if (Fr(e, 0) !== 0) break;
              if (((l = e.suspendedLanes), (l & r) !== r)) {
                We(), (e.pingedLanes |= e.suspendedLanes & l);
                break;
              }
              e.timeoutHandle = jo(fn.bind(null, e, Ke, Rt), t);
              break;
            }
            fn(e, Ke, Rt);
            break;
          case 4:
            if ((bt(e, r), (r & 4194240) === r)) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var i = 31 - ft(r);
              (o = 1 << i), (i = t[i]), i > l && (l = i), (r &= ~o);
            }
            if (
              ((r = l),
              (r = ke() - r),
              (r =
                (120 > r
                  ? 120
                  : 480 > r
                  ? 480
                  : 1080 > r
                  ? 1080
                  : 1920 > r
                  ? 1920
                  : 3e3 > r
                  ? 3e3
                  : 4320 > r
                  ? 4320
                  : 1960 * $f(r / 1960)) - r),
              10 < r)
            ) {
              e.timeoutHandle = jo(fn.bind(null, e, Ke, Rt), r);
              break;
            }
            fn(e, Ke, Rt);
            break;
          case 5:
            fn(e, Ke, Rt);
            break;
          default:
            throw Error(s(329));
        }
      }
    }
    return be(e, ke()), e.callbackNode === n ? Sa.bind(null, e) : null;
  }
  function ki(e, t) {
    var n = Sr;
    return (
      e.current.memoizedState.isDehydrated && (cn(e, t).flags |= 256),
      (e = Pl(e, t)),
      e !== 2 && ((t = Ke), (Ke = n), t !== null && Si(t)),
      e
    );
  }
  function Si(e) {
    Ke === null ? (Ke = e) : Ke.push.apply(Ke, e);
  }
  function Wf(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && ((n = n.stores), n !== null))
          for (var r = 0; r < n.length; r++) {
            var l = n[r],
              o = l.getSnapshot;
            l = l.value;
            try {
              if (!dt(o(), l)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
        (n.return = t), (t = n);
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        (t.sibling.return = t.return), (t = t.sibling);
      }
    }
    return !0;
  }
  function bt(e, t) {
    for (
      t &= ~vi,
        t &= ~Cl,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        e = e.expirationTimes;
      0 < t;

    ) {
      var n = 31 - ft(t),
        r = 1 << n;
      (e[n] = -1), (t &= ~r);
    }
  }
  function Ca(e) {
    if (q & 6) throw Error(s(327));
    Fn();
    var t = Fr(e, 0);
    if (!(t & 1)) return be(e, ke()), null;
    var n = Pl(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = ql(e);
      r !== 0 && ((t = r), (n = ki(e, r)));
    }
    if (n === 1) throw ((n = kr), cn(e, 0), bt(e, t), be(e, ke()), n);
    if (n === 6) throw Error(s(345));
    return (
      (e.finishedWork = e.current.alternate),
      (e.finishedLanes = t),
      fn(e, Ke, Rt),
      be(e, ke()),
      null
    );
  }
  function Ci(e, t) {
    var n = q;
    q |= 1;
    try {
      return e(t);
    } finally {
      (q = n), q === 0 && ((Dn = ke() + 500), nl && Bt());
    }
  }
  function an(e) {
    Gt !== null && Gt.tag === 0 && !(q & 6) && Fn();
    var t = q;
    q |= 1;
    var n = st.transition,
      r = ie;
    try {
      if (((st.transition = null), (ie = 1), e)) return e();
    } finally {
      (ie = r), (st.transition = n), (q = t), !(q & 6) && Bt();
    }
  }
  function Ei() {
    (nt = In.current), me(In);
  }
  function cn(e, t) {
    (e.finishedWork = null), (e.finishedLanes = 0);
    var n = e.timeoutHandle;
    if ((n !== -1 && ((e.timeoutHandle = -1), xf(n)), Ce !== null))
      for (n = Ce.return; n !== null; ) {
        var r = n;
        switch ((Mo(r), r.tag)) {
          case 1:
            (r = r.type.childContextTypes), r != null && el();
            break;
          case 3:
            Ln(), me(He), me(Fe), Go();
            break;
          case 5:
            Ho(r);
            break;
          case 4:
            Ln();
            break;
          case 13:
            me(ye);
            break;
          case 19:
            me(ye);
            break;
          case 10:
            Uo(r.type._context);
            break;
          case 22:
          case 23:
            Ei();
        }
        n = n.return;
      }
    if (
      ((Pe = e),
      (Ce = e = Xt(e.current, null)),
      (Me = nt = t),
      (_e = 0),
      (kr = null),
      (vi = Cl = sn = 0),
      (Ke = Sr = null),
      ln !== null)
    ) {
      for (t = 0; t < ln.length; t++)
        if (((n = ln[t]), (r = n.interleaved), r !== null)) {
          n.interleaved = null;
          var l = r.next,
            o = n.pending;
          if (o !== null) {
            var i = o.next;
            (o.next = l), (r.next = i);
          }
          n.pending = r;
        }
      ln = null;
    }
    return e;
  }
  function Ea(e, t) {
    do {
      var n = Ce;
      try {
        if ((Ao(), (dl.current = gl), pl)) {
          for (var r = xe.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), (r = r.next);
          }
          pl = !1;
        }
        if (
          ((un = 0),
          (ze = Ne = xe = null),
          (hr = !1),
          (gr = 0),
          (gi.current = null),
          n === null || n.return === null)
        ) {
          (_e = 1), (kr = t), (Ce = null);
          break;
        }
        e: {
          var o = e,
            i = n.return,
            u = n,
            c = t;
          if (
            ((t = Me),
            (u.flags |= 32768),
            c !== null && typeof c == "object" && typeof c.then == "function")
          ) {
            var g = c,
              C = u,
              E = C.tag;
            if (!(C.mode & 1) && (E === 0 || E === 11 || E === 15)) {
              var k = C.alternate;
              k
                ? ((C.updateQueue = k.updateQueue),
                  (C.memoizedState = k.memoizedState),
                  (C.lanes = k.lanes))
                : ((C.updateQueue = null), (C.memoizedState = null));
            }
            var P = Xs(i);
            if (P !== null) {
              (P.flags &= -257),
                Ys(P, i, u, o, t),
                P.mode & 1 && bs(o, g, t),
                (t = P),
                (c = g);
              var L = t.updateQueue;
              if (L === null) {
                var M = new Set();
                M.add(c), (t.updateQueue = M);
              } else L.add(c);
              break e;
            } else {
              if (!(t & 1)) {
                bs(o, g, t), Ni();
                break e;
              }
              c = Error(s(426));
            }
          } else if (ve && u.mode & 1) {
            var Se = Xs(i);
            if (Se !== null) {
              !(Se.flags & 65536) && (Se.flags |= 256),
                Ys(Se, i, u, o, t),
                Do(Mn(c, u));
              break e;
            }
          }
          (o = c = Mn(c, u)),
            _e !== 4 && (_e = 2),
            Sr === null ? (Sr = [o]) : Sr.push(o),
            (o = i);
          do {
            switch (o.tag) {
              case 3:
                (o.flags |= 65536), (t &= -t), (o.lanes |= t);
                var p = Gs(o, c, t);
                xs(o, p);
                break e;
              case 1:
                u = c;
                var f = o.type,
                  m = o.stateNode;
                if (
                  !(o.flags & 128) &&
                  (typeof f.getDerivedStateFromError == "function" ||
                    (m !== null &&
                      typeof m.componentDidCatch == "function" &&
                      (Qt === null || !Qt.has(m))))
                ) {
                  (o.flags |= 65536), (t &= -t), (o.lanes |= t);
                  var N = Ks(o, u, t);
                  xs(o, N);
                  break e;
                }
            }
            o = o.return;
          } while (o !== null);
        }
        ja(n);
      } catch (O) {
        (t = O), Ce === n && n !== null && (Ce = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Na() {
    var e = Sl.current;
    return (Sl.current = gl), e === null ? gl : e;
  }
  function Ni() {
    (_e === 0 || _e === 3 || _e === 2) && (_e = 4),
      Pe === null || (!(sn & 268435455) && !(Cl & 268435455)) || bt(Pe, Me);
  }
  function Pl(e, t) {
    var n = q;
    q |= 2;
    var r = Na();
    (Pe !== e || Me !== t) && ((Rt = null), cn(e, t));
    do
      try {
        Hf();
        break;
      } catch (l) {
        Ea(e, l);
      }
    while (!0);
    if ((Ao(), (q = n), (Sl.current = r), Ce !== null)) throw Error(s(261));
    return (Pe = null), (Me = 0), _e;
  }
  function Hf() {
    for (; Ce !== null; ) _a(Ce);
  }
  function Qf() {
    for (; Ce !== null && !hc(); ) _a(Ce);
  }
  function _a(e) {
    var t = Ra(e.alternate, e, nt);
    (e.memoizedProps = e.pendingProps),
      t === null ? ja(e) : (Ce = t),
      (gi.current = null);
  }
  function ja(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (((e = t.return), t.flags & 32768)) {
        if (((n = Af(n, t)), n !== null)) {
          (n.flags &= 32767), (Ce = n);
          return;
        }
        if (e !== null)
          (e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null);
        else {
          (_e = 6), (Ce = null);
          return;
        }
      } else if (((n = Ff(n, t, nt)), n !== null)) {
        Ce = n;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        Ce = t;
        return;
      }
      Ce = t = e;
    } while (t !== null);
    _e === 0 && (_e = 5);
  }
  function fn(e, t, n) {
    var r = ie,
      l = st.transition;
    try {
      (st.transition = null), (ie = 1), Gf(e, t, n, r);
    } finally {
      (st.transition = l), (ie = r);
    }
    return null;
  }
  function Gf(e, t, n, r) {
    do Fn();
    while (Gt !== null);
    if (q & 6) throw Error(s(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
      throw Error(s(177));
    (e.callbackNode = null), (e.callbackPriority = 0);
    var o = n.lanes | n.childLanes;
    if (
      (Nc(e, o),
      e === Pe && ((Ce = Pe = null), (Me = 0)),
      (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
        Nl ||
        ((Nl = !0),
        Ta(Mr, function () {
          return Fn(), null;
        })),
      (o = (n.flags & 15990) !== 0),
      n.subtreeFlags & 15990 || o)
    ) {
      (o = st.transition), (st.transition = null);
      var i = ie;
      ie = 1;
      var u = q;
      (q |= 4),
        (gi.current = null),
        Vf(e, n),
        va(n, e),
        df(No),
        (Vr = !!Eo),
        (No = Eo = null),
        (e.current = n),
        Bf(n),
        gc(),
        (q = u),
        (ie = i),
        (st.transition = o);
    } else e.current = n;
    if (
      (Nl && ((Nl = !1), (Gt = e), (_l = l)),
      (o = e.pendingLanes),
      o === 0 && (Qt = null),
      xc(n.stateNode),
      be(e, ke()),
      t !== null)
    )
      for (r = e.onRecoverableError, n = 0; n < t.length; n++)
        (l = t[n]), r(l.value, { componentStack: l.stack, digest: l.digest });
    if (El) throw ((El = !1), (e = xi), (xi = null), e);
    return (
      _l & 1 && e.tag !== 0 && Fn(),
      (o = e.pendingLanes),
      o & 1 ? (e === wi ? Cr++ : ((Cr = 0), (wi = e))) : (Cr = 0),
      Bt(),
      null
    );
  }
  function Fn() {
    if (Gt !== null) {
      var e = hu(_l),
        t = st.transition,
        n = ie;
      try {
        if (((st.transition = null), (ie = 16 > e ? 16 : e), Gt === null))
          var r = !1;
        else {
          if (((e = Gt), (Gt = null), (_l = 0), q & 6)) throw Error(s(331));
          var l = q;
          for (q |= 4, T = e.current; T !== null; ) {
            var o = T,
              i = o.child;
            if (T.flags & 16) {
              var u = o.deletions;
              if (u !== null) {
                for (var c = 0; c < u.length; c++) {
                  var g = u[c];
                  for (T = g; T !== null; ) {
                    var C = T;
                    switch (C.tag) {
                      case 0:
                      case 11:
                      case 15:
                        wr(8, C, o);
                    }
                    var E = C.child;
                    if (E !== null) (E.return = C), (T = E);
                    else
                      for (; T !== null; ) {
                        C = T;
                        var k = C.sibling,
                          P = C.return;
                        if ((da(C), C === g)) {
                          T = null;
                          break;
                        }
                        if (k !== null) {
                          (k.return = P), (T = k);
                          break;
                        }
                        T = P;
                      }
                  }
                }
                var L = o.alternate;
                if (L !== null) {
                  var M = L.child;
                  if (M !== null) {
                    L.child = null;
                    do {
                      var Se = M.sibling;
                      (M.sibling = null), (M = Se);
                    } while (M !== null);
                  }
                }
                T = o;
              }
            }
            if (o.subtreeFlags & 2064 && i !== null) (i.return = o), (T = i);
            else
              e: for (; T !== null; ) {
                if (((o = T), o.flags & 2048))
                  switch (o.tag) {
                    case 0:
                    case 11:
                    case 15:
                      wr(9, o, o.return);
                  }
                var p = o.sibling;
                if (p !== null) {
                  (p.return = o.return), (T = p);
                  break e;
                }
                T = o.return;
              }
          }
          var f = e.current;
          for (T = f; T !== null; ) {
            i = T;
            var m = i.child;
            if (i.subtreeFlags & 2064 && m !== null) (m.return = i), (T = m);
            else
              e: for (i = f; T !== null; ) {
                if (((u = T), u.flags & 2048))
                  try {
                    switch (u.tag) {
                      case 0:
                      case 11:
                      case 15:
                        kl(9, u);
                    }
                  } catch (O) {
                    we(u, u.return, O);
                  }
                if (u === i) {
                  T = null;
                  break e;
                }
                var N = u.sibling;
                if (N !== null) {
                  (N.return = u.return), (T = N);
                  break e;
                }
                T = u.return;
              }
          }
          if (
            ((q = l), Bt(), yt && typeof yt.onPostCommitFiberRoot == "function")
          )
            try {
              yt.onPostCommitFiberRoot(Or, e);
            } catch {}
          r = !0;
        }
        return r;
      } finally {
        (ie = n), (st.transition = t);
      }
    }
    return !1;
  }
  function za(e, t, n) {
    (t = Mn(n, t)),
      (t = Gs(e, t, 1)),
      (e = Wt(e, t, 1)),
      (t = We()),
      e !== null && (Kn(e, 1, t), be(e, t));
  }
  function we(e, t, n) {
    if (e.tag === 3) za(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          za(t, e, n);
          break;
        } else if (t.tag === 1) {
          var r = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof r.componentDidCatch == "function" &&
              (Qt === null || !Qt.has(r)))
          ) {
            (e = Mn(n, e)),
              (e = Ks(t, e, 1)),
              (t = Wt(t, e, 1)),
              (e = We()),
              t !== null && (Kn(t, 1, e), be(t, e));
            break;
          }
        }
        t = t.return;
      }
  }
  function Kf(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t),
      (t = We()),
      (e.pingedLanes |= e.suspendedLanes & n),
      Pe === e &&
        (Me & n) === n &&
        (_e === 4 || (_e === 3 && (Me & 130023424) === Me && 500 > ke() - yi)
          ? cn(e, 0)
          : (vi |= n)),
      be(e, t);
  }
  function Pa(e, t) {
    t === 0 &&
      (e.mode & 1
        ? ((t = Dr), (Dr <<= 1), !(Dr & 130023424) && (Dr = 4194304))
        : (t = 1));
    var n = We();
    (e = jt(e, t)), e !== null && (Kn(e, t, n), be(e, n));
  }
  function bf(e) {
    var t = e.memoizedState,
      n = 0;
    t !== null && (n = t.retryLane), Pa(e, n);
  }
  function Xf(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode,
          l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(s(314));
    }
    r !== null && r.delete(t), Pa(e, n);
  }
  var Ra;
  Ra = function (e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps || He.current) Ge = !0;
      else {
        if (!(e.lanes & n) && !(t.flags & 128)) return (Ge = !1), Df(e, t, n);
        Ge = !!(e.flags & 131072);
      }
    else (Ge = !1), ve && t.flags & 1048576 && as(t, ll, t.index);
    switch (((t.lanes = 0), t.tag)) {
      case 2:
        var r = t.type;
        xl(e, t), (e = t.pendingProps);
        var l = Nn(t, Fe.current);
        Tn(t, n), (l = Xo(null, t, r, e, l, n));
        var o = Yo();
        return (
          (t.flags |= 1),
          typeof l == "object" &&
          l !== null &&
          typeof l.render == "function" &&
          l.$$typeof === void 0
            ? ((t.tag = 1),
              (t.memoizedState = null),
              (t.updateQueue = null),
              Qe(r) ? ((o = !0), tl(t)) : (o = !1),
              (t.memoizedState =
                l.state !== null && l.state !== void 0 ? l.state : null),
              $o(t),
              (l.updater = vl),
              (t.stateNode = l),
              (l._reactInternals = t),
              ni(t, r, e, n),
              (t = ii(null, t, r, !0, o, n)))
            : ((t.tag = 0), ve && o && Lo(t), $e(null, t, l, n), (t = t.child)),
          t
        );
      case 16:
        r = t.elementType;
        e: {
          switch (
            (xl(e, t),
            (e = t.pendingProps),
            (l = r._init),
            (r = l(r._payload)),
            (t.type = r),
            (l = t.tag = Zf(r)),
            (e = mt(r, e)),
            l)
          ) {
            case 0:
              t = oi(null, t, r, e, n);
              break e;
            case 1:
              t = na(null, t, r, e, n);
              break e;
            case 11:
              t = Zs(null, t, r, e, n);
              break e;
            case 14:
              t = Js(null, t, r, mt(r.type, e), n);
              break e;
          }
          throw Error(s(306, r, ""));
        }
        return t;
      case 0:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : mt(r, l)),
          oi(e, t, r, l, n)
        );
      case 1:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : mt(r, l)),
          na(e, t, r, l, n)
        );
      case 3:
        e: {
          if ((ra(t), e === null)) throw Error(s(387));
          (r = t.pendingProps),
            (o = t.memoizedState),
            (l = o.element),
            ys(e, t),
            cl(t, r, null, n);
          var i = t.memoizedState;
          if (((r = i.element), o.isDehydrated))
            if (
              ((o = {
                element: r,
                isDehydrated: !1,
                cache: i.cache,
                pendingSuspenseBoundaries: i.pendingSuspenseBoundaries,
                transitions: i.transitions,
              }),
              (t.updateQueue.baseState = o),
              (t.memoizedState = o),
              t.flags & 256)
            ) {
              (l = Mn(Error(s(423)), t)), (t = la(e, t, r, n, l));
              break e;
            } else if (r !== l) {
              (l = Mn(Error(s(424)), t)), (t = la(e, t, r, n, l));
              break e;
            } else
              for (
                tt = At(t.stateNode.containerInfo.firstChild),
                  et = t,
                  ve = !0,
                  pt = null,
                  n = gs(t, null, r, n),
                  t.child = n;
                n;

              )
                (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
          else {
            if ((zn(), r === l)) {
              t = Pt(e, t, n);
              break e;
            }
            $e(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return (
          ks(t),
          e === null && Io(t),
          (r = t.type),
          (l = t.pendingProps),
          (o = e !== null ? e.memoizedProps : null),
          (i = l.children),
          _o(r, l) ? (i = null) : o !== null && _o(r, o) && (t.flags |= 32),
          ta(e, t),
          $e(e, t, i, n),
          t.child
        );
      case 6:
        return e === null && Io(t), null;
      case 13:
        return oa(e, t, n);
      case 4:
        return (
          Wo(t, t.stateNode.containerInfo),
          (r = t.pendingProps),
          e === null ? (t.child = Pn(t, null, r, n)) : $e(e, t, r, n),
          t.child
        );
      case 11:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : mt(r, l)),
          Zs(e, t, r, l, n)
        );
      case 7:
        return $e(e, t, t.pendingProps, n), t.child;
      case 8:
        return $e(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return $e(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (
            ((r = t.type._context),
            (l = t.pendingProps),
            (o = t.memoizedProps),
            (i = l.value),
            ce(ul, r._currentValue),
            (r._currentValue = i),
            o !== null)
          )
            if (dt(o.value, i)) {
              if (o.children === l.children && !He.current) {
                t = Pt(e, t, n);
                break e;
              }
            } else
              for (o = t.child, o !== null && (o.return = t); o !== null; ) {
                var u = o.dependencies;
                if (u !== null) {
                  i = o.child;
                  for (var c = u.firstContext; c !== null; ) {
                    if (c.context === r) {
                      if (o.tag === 1) {
                        (c = zt(-1, n & -n)), (c.tag = 2);
                        var g = o.updateQueue;
                        if (g !== null) {
                          g = g.shared;
                          var C = g.pending;
                          C === null
                            ? (c.next = c)
                            : ((c.next = C.next), (C.next = c)),
                            (g.pending = c);
                        }
                      }
                      (o.lanes |= n),
                        (c = o.alternate),
                        c !== null && (c.lanes |= n),
                        Vo(o.return, n, t),
                        (u.lanes |= n);
                      break;
                    }
                    c = c.next;
                  }
                } else if (o.tag === 10) i = o.type === t.type ? null : o.child;
                else if (o.tag === 18) {
                  if (((i = o.return), i === null)) throw Error(s(341));
                  (i.lanes |= n),
                    (u = i.alternate),
                    u !== null && (u.lanes |= n),
                    Vo(i, n, t),
                    (i = o.sibling);
                } else i = o.child;
                if (i !== null) i.return = o;
                else
                  for (i = o; i !== null; ) {
                    if (i === t) {
                      i = null;
                      break;
                    }
                    if (((o = i.sibling), o !== null)) {
                      (o.return = i.return), (i = o);
                      break;
                    }
                    i = i.return;
                  }
                o = i;
              }
          $e(e, t, l.children, n), (t = t.child);
        }
        return t;
      case 9:
        return (
          (l = t.type),
          (r = t.pendingProps.children),
          Tn(t, n),
          (l = it(l)),
          (r = r(l)),
          (t.flags |= 1),
          $e(e, t, r, n),
          t.child
        );
      case 14:
        return (
          (r = t.type),
          (l = mt(r, t.pendingProps)),
          (l = mt(r.type, l)),
          Js(e, t, r, l, n)
        );
      case 15:
        return qs(e, t, t.type, t.pendingProps, n);
      case 17:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : mt(r, l)),
          xl(e, t),
          (t.tag = 1),
          Qe(r) ? ((e = !0), tl(t)) : (e = !1),
          Tn(t, n),
          Hs(t, r, l),
          ni(t, r, l, n),
          ii(null, t, r, !0, e, n)
        );
      case 19:
        return ua(e, t, n);
      case 22:
        return ea(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function Ta(e, t) {
    return cu(e, t);
  }
  function Yf(e, t, n, r) {
    (this.tag = e),
      (this.key = n),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = r),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function at(e, t, n, r) {
    return new Yf(e, t, n, r);
  }
  function _i(e) {
    return (e = e.prototype), !(!e || !e.isReactComponent);
  }
  function Zf(e) {
    if (typeof e == "function") return _i(e) ? 1 : 0;
    if (e != null) {
      if (((e = e.$$typeof), e === Z)) return 11;
      if (e === Ze) return 14;
    }
    return 2;
  }
  function Xt(e, t) {
    var n = e.alternate;
    return (
      n === null
        ? ((n = at(e.tag, t, e.key, e.mode)),
          (n.elementType = e.elementType),
          (n.type = e.type),
          (n.stateNode = e.stateNode),
          (n.alternate = e),
          (e.alternate = n))
        : ((n.pendingProps = t),
          (n.type = e.type),
          (n.flags = 0),
          (n.subtreeFlags = 0),
          (n.deletions = null)),
      (n.flags = e.flags & 14680064),
      (n.childLanes = e.childLanes),
      (n.lanes = e.lanes),
      (n.child = e.child),
      (n.memoizedProps = e.memoizedProps),
      (n.memoizedState = e.memoizedState),
      (n.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (n.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (n.sibling = e.sibling),
      (n.index = e.index),
      (n.ref = e.ref),
      n
    );
  }
  function Rl(e, t, n, r, l, o) {
    var i = 2;
    if (((r = e), typeof e == "function")) _i(e) && (i = 1);
    else if (typeof e == "string") i = 5;
    else
      e: switch (e) {
        case Te:
          return dn(n.children, l, o, t);
        case Be:
          (i = 8), (l |= 8);
          break;
        case rt:
          return (
            (e = at(12, n, t, l | 2)), (e.elementType = rt), (e.lanes = o), e
          );
        case Ie:
          return (e = at(13, n, t, l)), (e.elementType = Ie), (e.lanes = o), e;
        case De:
          return (e = at(19, n, t, l)), (e.elementType = De), (e.lanes = o), e;
        case de:
          return Tl(n, l, o, t);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case Ye:
                i = 10;
                break e;
              case ct:
                i = 9;
                break e;
              case Z:
                i = 11;
                break e;
              case Ze:
                i = 14;
                break e;
              case Ee:
                (i = 16), (r = null);
                break e;
            }
          throw Error(s(130, e == null ? e : typeof e, ""));
      }
    return (
      (t = at(i, n, t, l)), (t.elementType = e), (t.type = r), (t.lanes = o), t
    );
  }
  function dn(e, t, n, r) {
    return (e = at(7, e, r, t)), (e.lanes = n), e;
  }
  function Tl(e, t, n, r) {
    return (
      (e = at(22, e, r, t)),
      (e.elementType = de),
      (e.lanes = n),
      (e.stateNode = { isHidden: !1 }),
      e
    );
  }
  function ji(e, t, n) {
    return (e = at(6, e, null, t)), (e.lanes = n), e;
  }
  function zi(e, t, n) {
    return (
      (t = at(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = n),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  function Jf(e, t, n, r, l) {
    (this.tag = t),
      (this.containerInfo = e),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = eo(0)),
      (this.expirationTimes = eo(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = eo(0)),
      (this.identifierPrefix = r),
      (this.onRecoverableError = l),
      (this.mutableSourceEagerHydrationData = null);
  }
  function Pi(e, t, n, r, l, o, i, u, c) {
    return (
      (e = new Jf(e, t, n, u, c)),
      t === 1 ? ((t = 1), o === !0 && (t |= 8)) : (t = 0),
      (o = at(3, null, null, t)),
      (e.current = o),
      (o.stateNode = e),
      (o.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      $o(o),
      e
    );
  }
  function qf(e, t, n) {
    var r =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: je,
      key: r == null ? null : "" + r,
      children: e,
      containerInfo: t,
      implementation: n,
    };
  }
  function La(e) {
    if (!e) return Vt;
    e = e._reactInternals;
    e: {
      if (qt(e) !== e || e.tag !== 1) throw Error(s(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Qe(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(s(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (Qe(n)) return is(e, n, t);
    }
    return t;
  }
  function Ma(e, t, n, r, l, o, i, u, c) {
    return (
      (e = Pi(n, r, !0, e, l, o, i, u, c)),
      (e.context = La(null)),
      (n = e.current),
      (r = We()),
      (l = Kt(n)),
      (o = zt(r, l)),
      (o.callback = t ?? null),
      Wt(n, o, l),
      (e.current.lanes = l),
      Kn(e, l, r),
      be(e, r),
      e
    );
  }
  function Ll(e, t, n, r) {
    var l = t.current,
      o = We(),
      i = Kt(l);
    return (
      (n = La(n)),
      t.context === null ? (t.context = n) : (t.pendingContext = n),
      (t = zt(o, i)),
      (t.payload = { element: e }),
      (r = r === void 0 ? null : r),
      r !== null && (t.callback = r),
      (e = Wt(l, t, i)),
      e !== null && (vt(e, l, i, o), al(e, l, i)),
      i
    );
  }
  function Ml(e) {
    if (((e = e.current), !e.child)) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Oa(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Ri(e, t) {
    Oa(e, t), (e = e.alternate) && Oa(e, t);
  }
  function ed() {
    return null;
  }
  var Ia =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          console.error(e);
        };
  function Ti(e) {
    this._internalRoot = e;
  }
  (Ol.prototype.render = Ti.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(s(409));
      Ll(e, t, null, null);
    }),
    (Ol.prototype.unmount = Ti.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          an(function () {
            Ll(null, e, null, null);
          }),
            (t[Ct] = null);
        }
      });
  function Ol(e) {
    this._internalRoot = e;
  }
  Ol.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = yu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < It.length && t !== 0 && t < It[n].priority; n++);
      It.splice(n, 0, e), n === 0 && ku(e);
    }
  };
  function Li(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function Il(e) {
    return !(
      !e ||
      (e.nodeType !== 1 &&
        e.nodeType !== 9 &&
        e.nodeType !== 11 &&
        (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function Da() {}
  function td(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var o = r;
        r = function () {
          var g = Ml(i);
          o.call(g);
        };
      }
      var i = Ma(t, r, e, 0, null, !1, !1, "", Da);
      return (
        (e._reactRootContainer = i),
        (e[Ct] = i.current),
        ur(e.nodeType === 8 ? e.parentNode : e),
        an(),
        i
      );
    }
    for (; (l = e.lastChild); ) e.removeChild(l);
    if (typeof r == "function") {
      var u = r;
      r = function () {
        var g = Ml(c);
        u.call(g);
      };
    }
    var c = Pi(e, 0, !1, null, null, !1, !1, "", Da);
    return (
      (e._reactRootContainer = c),
      (e[Ct] = c.current),
      ur(e.nodeType === 8 ? e.parentNode : e),
      an(function () {
        Ll(t, c, n, r);
      }),
      c
    );
  }
  function Dl(e, t, n, r, l) {
    var o = n._reactRootContainer;
    if (o) {
      var i = o;
      if (typeof l == "function") {
        var u = l;
        l = function () {
          var c = Ml(i);
          u.call(c);
        };
      }
      Ll(t, i, e, l);
    } else i = td(n, t, e, l, r);
    return Ml(i);
  }
  (gu = function (e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Gn(t.pendingLanes);
          n !== 0 &&
            (to(t, n | 1), be(t, ke()), !(q & 6) && ((Dn = ke() + 500), Bt()));
        }
        break;
      case 13:
        an(function () {
          var r = jt(e, 1);
          if (r !== null) {
            var l = We();
            vt(r, e, 1, l);
          }
        }),
          Ri(e, 1);
    }
  }),
    (no = function (e) {
      if (e.tag === 13) {
        var t = jt(e, 134217728);
        if (t !== null) {
          var n = We();
          vt(t, e, 134217728, n);
        }
        Ri(e, 134217728);
      }
    }),
    (vu = function (e) {
      if (e.tag === 13) {
        var t = Kt(e),
          n = jt(e, t);
        if (n !== null) {
          var r = We();
          vt(n, e, t, r);
        }
        Ri(e, t);
      }
    }),
    (yu = function () {
      return ie;
    }),
    (xu = function (e, t) {
      var n = ie;
      try {
        return (ie = e), t();
      } finally {
        ie = n;
      }
    }),
    (bl = function (e, t, n) {
      switch (t) {
        case "input":
          if ((Vl(e, n), (t = n.name), n.type === "radio" && t != null)) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                "input[name=" + JSON.stringify("" + t) + '][type="radio"]'
              ),
                t = 0;
              t < n.length;
              t++
            ) {
              var r = n[t];
              if (r !== e && r.form === e.form) {
                var l = qr(r);
                if (!l) throw Error(s(90));
                Wi(r), Vl(r, l);
              }
            }
          }
          break;
        case "textarea":
          bi(e, n);
          break;
        case "select":
          (t = n.value), t != null && pn(e, !!n.multiple, t, !1);
      }
    }),
    (ru = Ci),
    (lu = an);
  var nd = { usingClientEntryPoint: !1, Events: [cr, Cn, qr, tu, nu, Ci] },
    Er = {
      findFiberByHostInstance: en,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    rd = {
      bundleType: Er.bundleType,
      version: Er.version,
      rendererPackageName: Er.rendererPackageName,
      rendererConfig: Er.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: Y.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (e) {
        return (e = su(e)), e === null ? null : e.stateNode;
      },
      findFiberByHostInstance: Er.findFiberByHostInstance || ed,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Fl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Fl.isDisabled && Fl.supportsFiber)
      try {
        (Or = Fl.inject(rd)), (yt = Fl);
      } catch {}
  }
  return (
    (Xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = nd),
    (Xe.createPortal = function (e, t) {
      var n =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!Li(t)) throw Error(s(200));
      return qf(e, t, null, n);
    }),
    (Xe.createRoot = function (e, t) {
      if (!Li(e)) throw Error(s(299));
      var n = !1,
        r = "",
        l = Ia;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (n = !0),
          t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
          t.onRecoverableError !== void 0 && (l = t.onRecoverableError)),
        (t = Pi(e, 1, !1, null, null, n, !1, r, l)),
        (e[Ct] = t.current),
        ur(e.nodeType === 8 ? e.parentNode : e),
        new Ti(t)
      );
    }),
    (Xe.findDOMNode = function (e) {
      if (e == null) return null;
      if (e.nodeType === 1) return e;
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function"
          ? Error(s(188))
          : ((e = Object.keys(e).join(",")), Error(s(268, e)));
      return (e = su(t)), (e = e === null ? null : e.stateNode), e;
    }),
    (Xe.flushSync = function (e) {
      return an(e);
    }),
    (Xe.hydrate = function (e, t, n) {
      if (!Il(t)) throw Error(s(200));
      return Dl(null, e, t, !0, n);
    }),
    (Xe.hydrateRoot = function (e, t, n) {
      if (!Li(e)) throw Error(s(405));
      var r = (n != null && n.hydratedSources) || null,
        l = !1,
        o = "",
        i = Ia;
      if (
        (n != null &&
          (n.unstable_strictMode === !0 && (l = !0),
          n.identifierPrefix !== void 0 && (o = n.identifierPrefix),
          n.onRecoverableError !== void 0 && (i = n.onRecoverableError)),
        (t = Ma(t, null, e, 1, n ?? null, l, !1, o, i)),
        (e[Ct] = t.current),
        ur(e),
        r)
      )
        for (e = 0; e < r.length; e++)
          (n = r[e]),
            (l = n._getVersion),
            (l = l(n._source)),
            t.mutableSourceEagerHydrationData == null
              ? (t.mutableSourceEagerHydrationData = [n, l])
              : t.mutableSourceEagerHydrationData.push(n, l);
      return new Ol(t);
    }),
    (Xe.render = function (e, t, n) {
      if (!Il(t)) throw Error(s(200));
      return Dl(null, e, t, !1, n);
    }),
    (Xe.unmountComponentAtNode = function (e) {
      if (!Il(e)) throw Error(s(40));
      return e._reactRootContainer
        ? (an(function () {
            Dl(null, null, e, !1, function () {
              (e._reactRootContainer = null), (e[Ct] = null);
            });
          }),
          !0)
        : !1;
    }),
    (Xe.unstable_batchedUpdates = Ci),
    (Xe.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
      if (!Il(n)) throw Error(s(200));
      if (e == null || e._reactInternals === void 0) throw Error(s(38));
      return Dl(e, t, n, !1, r);
    }),
    (Xe.version = "18.3.1-next-f1338f8080-20240426"),
    Xe
  );
}
var Ha;
function pd() {
  if (Ha) return Ii.exports;
  Ha = 1;
  function a() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (h) {
        console.error(h);
      }
  }
  return a(), (Ii.exports = dd()), Ii.exports;
}
var Qa;
function md() {
  if (Qa) return Al;
  Qa = 1;
  var a = pd();
  return (Al.createRoot = a.createRoot), (Al.hydrateRoot = a.hydrateRoot), Al;
}
var hd = md();
function Ga(a, h) {
  if (typeof a == "function") return a(h);
  a != null && (a.current = h);
}
function gd(...a) {
  return (h) => {
    let s = !1;
    const y = a.map((x) => {
      const w = Ga(x, h);
      return !s && typeof w == "function" && (s = !0), w;
    });
    if (s)
      return () => {
        for (let x = 0; x < y.length; x++) {
          const w = y[x];
          typeof w == "function" ? w() : Ga(a[x], null);
        }
      };
  };
}
function vd(a) {
  const h = xd(a),
    s = le.forwardRef((y, x) => {
      const { children: w, ...z } = y,
        _ = le.Children.toArray(w),
        I = _.find(kd);
      if (I) {
        const A = I.props.children,
          $ = _.map((B) =>
            B === I
              ? le.Children.count(A) > 1
                ? le.Children.only(null)
                : le.isValidElement(A)
                ? A.props.children
                : null
              : B
          );
        return v.jsx(h, {
          ...z,
          ref: x,
          children: le.isValidElement(A) ? le.cloneElement(A, void 0, $) : null,
        });
      }
      return v.jsx(h, { ...z, ref: x, children: w });
    });
  return (s.displayName = `${a}.Slot`), s;
}
var yd = vd("Slot");
function xd(a) {
  const h = le.forwardRef((s, y) => {
    const { children: x, ...w } = s;
    if (le.isValidElement(x)) {
      const z = Cd(x),
        _ = Sd(w, x.props);
      return (
        x.type !== le.Fragment && (_.ref = y ? gd(y, z) : z),
        le.cloneElement(x, _)
      );
    }
    return le.Children.count(x) > 1 ? le.Children.only(null) : null;
  });
  return (h.displayName = `${a}.SlotClone`), h;
}
var wd = Symbol("radix.slottable");
function kd(a) {
  return (
    le.isValidElement(a) &&
    typeof a.type == "function" &&
    "__radixId" in a.type &&
    a.type.__radixId === wd
  );
}
function Sd(a, h) {
  const s = { ...h };
  for (const y in h) {
    const x = a[y],
      w = h[y];
    /^on[A-Z]/.test(y)
      ? x && w
        ? (s[y] = (..._) => {
            w(..._), x(..._);
          })
        : x && (s[y] = x)
      : y === "style"
      ? (s[y] = { ...x, ...w })
      : y === "className" && (s[y] = [x, w].filter(Boolean).join(" "));
  }
  return { ...a, ...s };
}
function Cd(a) {
  var y, x;
  let h =
      (y = Object.getOwnPropertyDescriptor(a.props, "ref")) == null
        ? void 0
        : y.get,
    s = h && "isReactWarning" in h && h.isReactWarning;
  return s
    ? a.ref
    : ((h =
        (x = Object.getOwnPropertyDescriptor(a, "ref")) == null
          ? void 0
          : x.get),
      (s = h && "isReactWarning" in h && h.isReactWarning),
      s ? a.props.ref : a.props.ref || a.ref);
}
function Ja(a) {
  var h,
    s,
    y = "";
  if (typeof a == "string" || typeof a == "number") y += a;
  else if (typeof a == "object")
    if (Array.isArray(a)) {
      var x = a.length;
      for (h = 0; h < x; h++)
        a[h] && (s = Ja(a[h])) && (y && (y += " "), (y += s));
    } else for (s in a) a[s] && (y && (y += " "), (y += s));
  return y;
}
function qa() {
  for (var a, h, s = 0, y = "", x = arguments.length; s < x; s++)
    (a = arguments[s]) && (h = Ja(a)) && (y && (y += " "), (y += h));
  return y;
}
const Ka = (a) => (typeof a == "boolean" ? `${a}` : a === 0 ? "0" : a),
  ba = qa,
  Ed = (a, h) => (s) => {
    var y;
    if ((h == null ? void 0 : h.variants) == null)
      return ba(
        a,
        s == null ? void 0 : s.class,
        s == null ? void 0 : s.className
      );
    const { variants: x, defaultVariants: w } = h,
      z = Object.keys(x).map((A) => {
        const $ = s == null ? void 0 : s[A],
          B = w == null ? void 0 : w[A];
        if ($ === null) return null;
        const Q = Ka($) || Ka(B);
        return x[A][Q];
      }),
      _ =
        s &&
        Object.entries(s).reduce((A, $) => {
          let [B, Q] = $;
          return Q === void 0 || (A[B] = Q), A;
        }, {}),
      I =
        h == null || (y = h.compoundVariants) === null || y === void 0
          ? void 0
          : y.reduce((A, $) => {
              let { class: B, className: Q, ...re } = $;
              return Object.entries(re).every((se) => {
                let [W, D] = se;
                return Array.isArray(D)
                  ? D.includes({ ...w, ..._ }[W])
                  : { ...w, ..._ }[W] === D;
              })
                ? [...A, B, Q]
                : A;
            }, []);
    return ba(
      a,
      z,
      I,
      s == null ? void 0 : s.class,
      s == null ? void 0 : s.className
    );
  },
  $i = "-",
  Nd = (a) => {
    const h = jd(a),
      { conflictingClassGroups: s, conflictingClassGroupModifiers: y } = a;
    return {
      getClassGroupId: (z) => {
        const _ = z.split($i);
        return _[0] === "" && _.length !== 1 && _.shift(), ec(_, h) || _d(z);
      },
      getConflictingClassGroupIds: (z, _) => {
        const I = s[z] || [];
        return _ && y[z] ? [...I, ...y[z]] : I;
      },
    };
  },
  ec = (a, h) => {
    var z;
    if (a.length === 0) return h.classGroupId;
    const s = a[0],
      y = h.nextPart.get(s),
      x = y ? ec(a.slice(1), y) : void 0;
    if (x) return x;
    if (h.validators.length === 0) return;
    const w = a.join($i);
    return (z = h.validators.find(({ validator: _ }) => _(w))) == null
      ? void 0
      : z.classGroupId;
  },
  Xa = /^\[(.+)\]$/,
  _d = (a) => {
    if (Xa.test(a)) {
      const h = Xa.exec(a)[1],
        s = h == null ? void 0 : h.substring(0, h.indexOf(":"));
      if (s) return "arbitrary.." + s;
    }
  },
  jd = (a) => {
    const { theme: h, prefix: s } = a,
      y = { nextPart: new Map(), validators: [] };
    return (
      Pd(Object.entries(a.classGroups), s).forEach(([w, z]) => {
        Vi(z, y, w, h);
      }),
      y
    );
  },
  Vi = (a, h, s, y) => {
    a.forEach((x) => {
      if (typeof x == "string") {
        const w = x === "" ? h : Ya(h, x);
        w.classGroupId = s;
        return;
      }
      if (typeof x == "function") {
        if (zd(x)) {
          Vi(x(y), h, s, y);
          return;
        }
        h.validators.push({ validator: x, classGroupId: s });
        return;
      }
      Object.entries(x).forEach(([w, z]) => {
        Vi(z, Ya(h, w), s, y);
      });
    });
  },
  Ya = (a, h) => {
    let s = a;
    return (
      h.split($i).forEach((y) => {
        s.nextPart.has(y) ||
          s.nextPart.set(y, { nextPart: new Map(), validators: [] }),
          (s = s.nextPart.get(y));
      }),
      s
    );
  },
  zd = (a) => a.isThemeGetter,
  Pd = (a, h) =>
    h
      ? a.map(([s, y]) => {
          const x = y.map((w) =>
            typeof w == "string"
              ? h + w
              : typeof w == "object"
              ? Object.fromEntries(
                  Object.entries(w).map(([z, _]) => [h + z, _])
                )
              : w
          );
          return [s, x];
        })
      : a,
  Rd = (a) => {
    if (a < 1) return { get: () => {}, set: () => {} };
    let h = 0,
      s = new Map(),
      y = new Map();
    const x = (w, z) => {
      s.set(w, z), h++, h > a && ((h = 0), (y = s), (s = new Map()));
    };
    return {
      get(w) {
        let z = s.get(w);
        if (z !== void 0) return z;
        if ((z = y.get(w)) !== void 0) return x(w, z), z;
      },
      set(w, z) {
        s.has(w) ? s.set(w, z) : x(w, z);
      },
    };
  },
  tc = "!",
  Td = (a) => {
    const { separator: h, experimentalParseClassName: s } = a,
      y = h.length === 1,
      x = h[0],
      w = h.length,
      z = (_) => {
        const I = [];
        let A = 0,
          $ = 0,
          B;
        for (let D = 0; D < _.length; D++) {
          let ue = _[D];
          if (A === 0) {
            if (ue === x && (y || _.slice(D, D + w) === h)) {
              I.push(_.slice($, D)), ($ = D + w);
              continue;
            }
            if (ue === "/") {
              B = D;
              continue;
            }
          }
          ue === "[" ? A++ : ue === "]" && A--;
        }
        const Q = I.length === 0 ? _ : _.substring($),
          re = Q.startsWith(tc),
          se = re ? Q.substring(1) : Q,
          W = B && B > $ ? B - $ : void 0;
        return {
          modifiers: I,
          hasImportantModifier: re,
          baseClassName: se,
          maybePostfixModifierPosition: W,
        };
      };
    return s ? (_) => s({ className: _, parseClassName: z }) : z;
  },
  Ld = (a) => {
    if (a.length <= 1) return a;
    const h = [];
    let s = [];
    return (
      a.forEach((y) => {
        y[0] === "[" ? (h.push(...s.sort(), y), (s = [])) : s.push(y);
      }),
      h.push(...s.sort()),
      h
    );
  },
  Md = (a) => ({ cache: Rd(a.cacheSize), parseClassName: Td(a), ...Nd(a) }),
  Od = /\s+/,
  Id = (a, h) => {
    const {
        parseClassName: s,
        getClassGroupId: y,
        getConflictingClassGroupIds: x,
      } = h,
      w = [],
      z = a.trim().split(Od);
    let _ = "";
    for (let I = z.length - 1; I >= 0; I -= 1) {
      const A = z[I],
        {
          modifiers: $,
          hasImportantModifier: B,
          baseClassName: Q,
          maybePostfixModifierPosition: re,
        } = s(A);
      let se = !!re,
        W = y(se ? Q.substring(0, re) : Q);
      if (!W) {
        if (!se) {
          _ = A + (_.length > 0 ? " " + _ : _);
          continue;
        }
        if (((W = y(Q)), !W)) {
          _ = A + (_.length > 0 ? " " + _ : _);
          continue;
        }
        se = !1;
      }
      const D = Ld($).join(":"),
        ue = B ? D + tc : D,
        fe = ue + W;
      if (w.includes(fe)) continue;
      w.push(fe);
      const J = x(W, se);
      for (let Y = 0; Y < J.length; ++Y) {
        const Oe = J[Y];
        w.push(ue + Oe);
      }
      _ = A + (_.length > 0 ? " " + _ : _);
    }
    return _;
  };
function Dd() {
  let a = 0,
    h,
    s,
    y = "";
  for (; a < arguments.length; )
    (h = arguments[a++]) && (s = nc(h)) && (y && (y += " "), (y += s));
  return y;
}
const nc = (a) => {
  if (typeof a == "string") return a;
  let h,
    s = "";
  for (let y = 0; y < a.length; y++)
    a[y] && (h = nc(a[y])) && (s && (s += " "), (s += h));
  return s;
};
function Fd(a, ...h) {
  let s,
    y,
    x,
    w = z;
  function z(I) {
    const A = h.reduce(($, B) => B($), a());
    return (s = Md(A)), (y = s.cache.get), (x = s.cache.set), (w = _), _(I);
  }
  function _(I) {
    const A = y(I);
    if (A) return A;
    const $ = Id(I, s);
    return x(I, $), $;
  }
  return function () {
    return w(Dd.apply(null, arguments));
  };
}
const he = (a) => {
    const h = (s) => s[a] || [];
    return (h.isThemeGetter = !0), h;
  },
  rc = /^\[(?:([a-z-]+):)?(.+)\]$/i,
  Ad = /^\d+\/\d+$/,
  Ud = new Set(["px", "full", "screen"]),
  Vd = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  Bd =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  $d = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,
  Wd = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  Hd =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  Tt = (a) => An(a) || Ud.has(a) || Ad.test(a),
  Zt = (a) => Un(a, "length", Jd),
  An = (a) => !!a && !Number.isNaN(Number(a)),
  Ai = (a) => Un(a, "number", An),
  _r = (a) => !!a && Number.isInteger(Number(a)),
  Qd = (a) => a.endsWith("%") && An(a.slice(0, -1)),
  G = (a) => rc.test(a),
  Jt = (a) => Vd.test(a),
  Gd = new Set(["length", "size", "percentage"]),
  Kd = (a) => Un(a, Gd, lc),
  bd = (a) => Un(a, "position", lc),
  Xd = new Set(["image", "url"]),
  Yd = (a) => Un(a, Xd, ep),
  Zd = (a) => Un(a, "", qd),
  jr = () => !0,
  Un = (a, h, s) => {
    const y = rc.exec(a);
    return y
      ? y[1]
        ? typeof h == "string"
          ? y[1] === h
          : h.has(y[1])
        : s(y[2])
      : !1;
  },
  Jd = (a) => Bd.test(a) && !$d.test(a),
  lc = () => !1,
  qd = (a) => Wd.test(a),
  ep = (a) => Hd.test(a),
  tp = () => {
    const a = he("colors"),
      h = he("spacing"),
      s = he("blur"),
      y = he("brightness"),
      x = he("borderColor"),
      w = he("borderRadius"),
      z = he("borderSpacing"),
      _ = he("borderWidth"),
      I = he("contrast"),
      A = he("grayscale"),
      $ = he("hueRotate"),
      B = he("invert"),
      Q = he("gap"),
      re = he("gradientColorStops"),
      se = he("gradientColorStopPositions"),
      W = he("inset"),
      D = he("margin"),
      ue = he("opacity"),
      fe = he("padding"),
      J = he("saturate"),
      Y = he("scale"),
      Oe = he("sepia"),
      je = he("skew"),
      Te = he("space"),
      Be = he("translate"),
      rt = () => ["auto", "contain", "none"],
      Ye = () => ["auto", "hidden", "clip", "visible", "scroll"],
      ct = () => ["auto", G, h],
      Z = () => [G, h],
      Ie = () => ["", Tt, Zt],
      De = () => ["auto", An, G],
      Ze = () => [
        "bottom",
        "center",
        "left",
        "left-bottom",
        "left-top",
        "right",
        "right-bottom",
        "right-top",
        "top",
      ],
      Ee = () => ["solid", "dashed", "dotted", "double", "none"],
      de = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      j = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
      ],
      F = () => ["", "0", G],
      R = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      d = () => [An, G];
    return {
      cacheSize: 500,
      separator: ":",
      theme: {
        colors: [jr],
        spacing: [Tt, Zt],
        blur: ["none", "", Jt, G],
        brightness: d(),
        borderColor: [a],
        borderRadius: ["none", "", "full", Jt, G],
        borderSpacing: Z(),
        borderWidth: Ie(),
        contrast: d(),
        grayscale: F(),
        hueRotate: d(),
        invert: F(),
        gap: Z(),
        gradientColorStops: [a],
        gradientColorStopPositions: [Qd, Zt],
        inset: ct(),
        margin: ct(),
        opacity: d(),
        padding: Z(),
        saturate: d(),
        scale: d(),
        sepia: F(),
        skew: d(),
        space: Z(),
        translate: Z(),
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", "video", G] }],
        container: ["container"],
        columns: [{ columns: [Jt] }],
        "break-after": [{ "break-after": R() }],
        "break-before": [{ "break-before": R() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: [...Ze(), G] }],
        overflow: [{ overflow: Ye() }],
        "overflow-x": [{ "overflow-x": Ye() }],
        "overflow-y": [{ "overflow-y": Ye() }],
        overscroll: [{ overscroll: rt() }],
        "overscroll-x": [{ "overscroll-x": rt() }],
        "overscroll-y": [{ "overscroll-y": rt() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: [W] }],
        "inset-x": [{ "inset-x": [W] }],
        "inset-y": [{ "inset-y": [W] }],
        start: [{ start: [W] }],
        end: [{ end: [W] }],
        top: [{ top: [W] }],
        right: [{ right: [W] }],
        bottom: [{ bottom: [W] }],
        left: [{ left: [W] }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: ["auto", _r, G] }],
        basis: [{ basis: ct() }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["wrap", "wrap-reverse", "nowrap"] }],
        flex: [{ flex: ["1", "auto", "initial", "none", G] }],
        grow: [{ grow: F() }],
        shrink: [{ shrink: F() }],
        order: [{ order: ["first", "last", "none", _r, G] }],
        "grid-cols": [{ "grid-cols": [jr] }],
        "col-start-end": [{ col: ["auto", { span: ["full", _r, G] }, G] }],
        "col-start": [{ "col-start": De() }],
        "col-end": [{ "col-end": De() }],
        "grid-rows": [{ "grid-rows": [jr] }],
        "row-start-end": [{ row: ["auto", { span: [_r, G] }, G] }],
        "row-start": [{ "row-start": De() }],
        "row-end": [{ "row-end": De() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": ["auto", "min", "max", "fr", G] }],
        "auto-rows": [{ "auto-rows": ["auto", "min", "max", "fr", G] }],
        gap: [{ gap: [Q] }],
        "gap-x": [{ "gap-x": [Q] }],
        "gap-y": [{ "gap-y": [Q] }],
        "justify-content": [{ justify: ["normal", ...j()] }],
        "justify-items": [
          { "justify-items": ["start", "end", "center", "stretch"] },
        ],
        "justify-self": [
          { "justify-self": ["auto", "start", "end", "center", "stretch"] },
        ],
        "align-content": [{ content: ["normal", ...j(), "baseline"] }],
        "align-items": [
          { items: ["start", "end", "center", "baseline", "stretch"] },
        ],
        "align-self": [
          { self: ["auto", "start", "end", "center", "stretch", "baseline"] },
        ],
        "place-content": [{ "place-content": [...j(), "baseline"] }],
        "place-items": [
          { "place-items": ["start", "end", "center", "baseline", "stretch"] },
        ],
        "place-self": [
          { "place-self": ["auto", "start", "end", "center", "stretch"] },
        ],
        p: [{ p: [fe] }],
        px: [{ px: [fe] }],
        py: [{ py: [fe] }],
        ps: [{ ps: [fe] }],
        pe: [{ pe: [fe] }],
        pt: [{ pt: [fe] }],
        pr: [{ pr: [fe] }],
        pb: [{ pb: [fe] }],
        pl: [{ pl: [fe] }],
        m: [{ m: [D] }],
        mx: [{ mx: [D] }],
        my: [{ my: [D] }],
        ms: [{ ms: [D] }],
        me: [{ me: [D] }],
        mt: [{ mt: [D] }],
        mr: [{ mr: [D] }],
        mb: [{ mb: [D] }],
        ml: [{ ml: [D] }],
        "space-x": [{ "space-x": [Te] }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": [Te] }],
        "space-y-reverse": ["space-y-reverse"],
        w: [{ w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", G, h] }],
        "min-w": [{ "min-w": [G, h, "min", "max", "fit"] }],
        "max-w": [
          {
            "max-w": [
              G,
              h,
              "none",
              "full",
              "min",
              "max",
              "fit",
              "prose",
              { screen: [Jt] },
              Jt,
            ],
          },
        ],
        h: [{ h: [G, h, "auto", "min", "max", "fit", "svh", "lvh", "dvh"] }],
        "min-h": [
          { "min-h": [G, h, "min", "max", "fit", "svh", "lvh", "dvh"] },
        ],
        "max-h": [
          { "max-h": [G, h, "min", "max", "fit", "svh", "lvh", "dvh"] },
        ],
        size: [{ size: [G, h, "auto", "min", "max", "fit"] }],
        "font-size": [{ text: ["base", Jt, Zt] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [
          {
            font: [
              "thin",
              "extralight",
              "light",
              "normal",
              "medium",
              "semibold",
              "bold",
              "extrabold",
              "black",
              Ai,
            ],
          },
        ],
        "font-family": [{ font: [jr] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractons"],
        tracking: [
          {
            tracking: [
              "tighter",
              "tight",
              "normal",
              "wide",
              "wider",
              "widest",
              G,
            ],
          },
        ],
        "line-clamp": [{ "line-clamp": ["none", An, Ai] }],
        leading: [
          {
            leading: [
              "none",
              "tight",
              "snug",
              "normal",
              "relaxed",
              "loose",
              Tt,
              G,
            ],
          },
        ],
        "list-image": [{ "list-image": ["none", G] }],
        "list-style-type": [{ list: ["none", "disc", "decimal", G] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "placeholder-color": [{ placeholder: [a] }],
        "placeholder-opacity": [{ "placeholder-opacity": [ue] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "text-color": [{ text: [a] }],
        "text-opacity": [{ "text-opacity": [ue] }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...Ee(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: ["auto", "from-font", Tt, Zt] },
        ],
        "underline-offset": [{ "underline-offset": ["auto", Tt, G] }],
        "text-decoration-color": [{ decoration: [a] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: Z() }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              G,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", G] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-opacity": [{ "bg-opacity": [ue] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: [...Ze(), bd] }],
        "bg-repeat": [
          { bg: ["no-repeat", { repeat: ["", "x", "y", "round", "space"] }] },
        ],
        "bg-size": [{ bg: ["auto", "cover", "contain", Kd] }],
        "bg-image": [
          {
            bg: [
              "none",
              { "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
              Yd,
            ],
          },
        ],
        "bg-color": [{ bg: [a] }],
        "gradient-from-pos": [{ from: [se] }],
        "gradient-via-pos": [{ via: [se] }],
        "gradient-to-pos": [{ to: [se] }],
        "gradient-from": [{ from: [re] }],
        "gradient-via": [{ via: [re] }],
        "gradient-to": [{ to: [re] }],
        rounded: [{ rounded: [w] }],
        "rounded-s": [{ "rounded-s": [w] }],
        "rounded-e": [{ "rounded-e": [w] }],
        "rounded-t": [{ "rounded-t": [w] }],
        "rounded-r": [{ "rounded-r": [w] }],
        "rounded-b": [{ "rounded-b": [w] }],
        "rounded-l": [{ "rounded-l": [w] }],
        "rounded-ss": [{ "rounded-ss": [w] }],
        "rounded-se": [{ "rounded-se": [w] }],
        "rounded-ee": [{ "rounded-ee": [w] }],
        "rounded-es": [{ "rounded-es": [w] }],
        "rounded-tl": [{ "rounded-tl": [w] }],
        "rounded-tr": [{ "rounded-tr": [w] }],
        "rounded-br": [{ "rounded-br": [w] }],
        "rounded-bl": [{ "rounded-bl": [w] }],
        "border-w": [{ border: [_] }],
        "border-w-x": [{ "border-x": [_] }],
        "border-w-y": [{ "border-y": [_] }],
        "border-w-s": [{ "border-s": [_] }],
        "border-w-e": [{ "border-e": [_] }],
        "border-w-t": [{ "border-t": [_] }],
        "border-w-r": [{ "border-r": [_] }],
        "border-w-b": [{ "border-b": [_] }],
        "border-w-l": [{ "border-l": [_] }],
        "border-opacity": [{ "border-opacity": [ue] }],
        "border-style": [{ border: [...Ee(), "hidden"] }],
        "divide-x": [{ "divide-x": [_] }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": [_] }],
        "divide-y-reverse": ["divide-y-reverse"],
        "divide-opacity": [{ "divide-opacity": [ue] }],
        "divide-style": [{ divide: Ee() }],
        "border-color": [{ border: [x] }],
        "border-color-x": [{ "border-x": [x] }],
        "border-color-y": [{ "border-y": [x] }],
        "border-color-s": [{ "border-s": [x] }],
        "border-color-e": [{ "border-e": [x] }],
        "border-color-t": [{ "border-t": [x] }],
        "border-color-r": [{ "border-r": [x] }],
        "border-color-b": [{ "border-b": [x] }],
        "border-color-l": [{ "border-l": [x] }],
        "divide-color": [{ divide: [x] }],
        "outline-style": [{ outline: ["", ...Ee()] }],
        "outline-offset": [{ "outline-offset": [Tt, G] }],
        "outline-w": [{ outline: [Tt, Zt] }],
        "outline-color": [{ outline: [a] }],
        "ring-w": [{ ring: Ie() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: [a] }],
        "ring-opacity": [{ "ring-opacity": [ue] }],
        "ring-offset-w": [{ "ring-offset": [Tt, Zt] }],
        "ring-offset-color": [{ "ring-offset": [a] }],
        shadow: [{ shadow: ["", "inner", "none", Jt, Zd] }],
        "shadow-color": [{ shadow: [jr] }],
        opacity: [{ opacity: [ue] }],
        "mix-blend": [
          { "mix-blend": [...de(), "plus-lighter", "plus-darker"] },
        ],
        "bg-blend": [{ "bg-blend": de() }],
        filter: [{ filter: ["", "none"] }],
        blur: [{ blur: [s] }],
        brightness: [{ brightness: [y] }],
        contrast: [{ contrast: [I] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", Jt, G] }],
        grayscale: [{ grayscale: [A] }],
        "hue-rotate": [{ "hue-rotate": [$] }],
        invert: [{ invert: [B] }],
        saturate: [{ saturate: [J] }],
        sepia: [{ sepia: [Oe] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none"] }],
        "backdrop-blur": [{ "backdrop-blur": [s] }],
        "backdrop-brightness": [{ "backdrop-brightness": [y] }],
        "backdrop-contrast": [{ "backdrop-contrast": [I] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": [A] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [$] }],
        "backdrop-invert": [{ "backdrop-invert": [B] }],
        "backdrop-opacity": [{ "backdrop-opacity": [ue] }],
        "backdrop-saturate": [{ "backdrop-saturate": [J] }],
        "backdrop-sepia": [{ "backdrop-sepia": [Oe] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": [z] }],
        "border-spacing-x": [{ "border-spacing-x": [z] }],
        "border-spacing-y": [{ "border-spacing-y": [z] }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "none",
              "all",
              "",
              "colors",
              "opacity",
              "shadow",
              "transform",
              G,
            ],
          },
        ],
        duration: [{ duration: d() }],
        ease: [{ ease: ["linear", "in", "out", "in-out", G] }],
        delay: [{ delay: d() }],
        animate: [{ animate: ["none", "spin", "ping", "pulse", "bounce", G] }],
        transform: [{ transform: ["", "gpu", "none"] }],
        scale: [{ scale: [Y] }],
        "scale-x": [{ "scale-x": [Y] }],
        "scale-y": [{ "scale-y": [Y] }],
        rotate: [{ rotate: [_r, G] }],
        "translate-x": [{ "translate-x": [Be] }],
        "translate-y": [{ "translate-y": [Be] }],
        "skew-x": [{ "skew-x": [je] }],
        "skew-y": [{ "skew-y": [je] }],
        "transform-origin": [
          {
            origin: [
              "center",
              "top",
              "top-right",
              "right",
              "bottom-right",
              "bottom",
              "bottom-left",
              "left",
              "top-left",
              G,
            ],
          },
        ],
        accent: [{ accent: ["auto", a] }],
        appearance: [{ appearance: ["none", "auto"] }],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              G,
            ],
          },
        ],
        "caret-color": [{ caret: [a] }],
        "pointer-events": [{ "pointer-events": ["none", "auto"] }],
        resize: [{ resize: ["none", "y", "x", ""] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scroll-m": [{ "scroll-m": Z() }],
        "scroll-mx": [{ "scroll-mx": Z() }],
        "scroll-my": [{ "scroll-my": Z() }],
        "scroll-ms": [{ "scroll-ms": Z() }],
        "scroll-me": [{ "scroll-me": Z() }],
        "scroll-mt": [{ "scroll-mt": Z() }],
        "scroll-mr": [{ "scroll-mr": Z() }],
        "scroll-mb": [{ "scroll-mb": Z() }],
        "scroll-ml": [{ "scroll-ml": Z() }],
        "scroll-p": [{ "scroll-p": Z() }],
        "scroll-px": [{ "scroll-px": Z() }],
        "scroll-py": [{ "scroll-py": Z() }],
        "scroll-ps": [{ "scroll-ps": Z() }],
        "scroll-pe": [{ "scroll-pe": Z() }],
        "scroll-pt": [{ "scroll-pt": Z() }],
        "scroll-pr": [{ "scroll-pr": Z() }],
        "scroll-pb": [{ "scroll-pb": Z() }],
        "scroll-pl": [{ "scroll-pl": Z() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          { "will-change": ["auto", "scroll", "contents", "transform", G] },
        ],
        fill: [{ fill: [a, "none"] }],
        "stroke-w": [{ stroke: [Tt, Zt, Ai] }],
        stroke: [{ stroke: [a, "none"] }],
        sr: ["sr-only", "not-sr-only"],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-s",
          "border-w-e",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": [
          "border-color-s",
          "border-color-e",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
    };
  },
  np = Fd(tp);
function rp(...a) {
  return np(qa(a));
}
const lp = Ed(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
    {
      variants: {
        variant: {
          default:
            "bg-primary text-primary-foreground shadow hover:bg-primary/90",
          destructive:
            "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
          outline:
            "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
          secondary:
            "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
          ghost: "hover:bg-accent hover:text-accent-foreground",
          link: "text-primary underline-offset-4 hover:underline",
        },
        size: {
          default: "h-9 px-4 py-2",
          sm: "h-8 rounded-md px-3 text-xs",
          lg: "h-10 rounded-md px-8",
          icon: "h-9 w-9",
        },
      },
      defaultVariants: { variant: "default", size: "default" },
    }
  ),
  oc = le.forwardRef(
    ({ className: a, variant: h, size: s, asChild: y = !1, ...x }, w) => {
      const z = y ? yd : "button";
      return v.jsx(z, {
        className: rp(lp({ variant: h, size: s, className: a })),
        ref: w,
        ...x,
      });
    }
  );
oc.displayName = "Button";
const op = ({ onClickLightning: a }) => {
    const h = {
      1: ["top-[5%]", "left-[58%]", "w-[15%]", "h-[45%]"],
      2: ["top-[20%]", "left-[28%]", "w-[15%]", "h-[40%]"],
      3: ["top-[5%]", "left-[45%]", "w-[10%]", "h-[35%]"],
    };
    return v.jsxs("div", {
      className: "relative w-full h-auto",
      children: [
        " ",
        v.jsx("img", {
          src: "/src/logo.png",
          alt: "Brain Wojak Logo",
          className: "block w-full h-auto",
        }),
        a &&
          Object.entries(h).map(([s, y]) =>
            v.jsx(
              "div",
              {
                onClick: () => a(parseInt(s, 10)),
                className: `absolute ${y.join(
                  " "
                )} cursor-pointer z-10 opacity-0 hover:opacity-100 bg-pink-500/20 rounded`,
                title: `Click Bolt ${s}`,
              },
              s
            )
          ),
      ],
    });
  },
  ip = ({ animationDuration: a = 5 }) => {
    const h = le.useMemo(() => {
      const s = Math.random() * 100,
        y = Math.random() * 4,
        x = Math.random() * 30 + 30,
        w = x * 0.5;
      return {
        left: `${s}%`,
        width: `${x}px`,
        height: `${w}px`,
        animationName: "flutter",
        animationDuration: `${a}s`,
        animationDelay: `${y}s`,
        animationTimingFunction: "linear",
        animationIterationCount: "1",
        animationFillMode: "forwards",
      };
    }, [a]);
    return v.jsx("img", {
      src: "/src/brain.png",
      alt: "",
      className: "raining-dollar",
      style: h,
    });
  };
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const up = (a) => a.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  ic = (...a) => a.filter((h, s, y) => !!h && y.indexOf(h) === s).join(" ");
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var sp = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ap = le.forwardRef(
  (
    {
      color: a = "currentColor",
      size: h = 24,
      strokeWidth: s = 2,
      absoluteStrokeWidth: y,
      className: x = "",
      children: w,
      iconNode: z,
      ..._
    },
    I
  ) =>
    le.createElement(
      "svg",
      {
        ref: I,
        ...sp,
        width: h,
        height: h,
        stroke: a,
        strokeWidth: y ? (Number(s) * 24) / Number(h) : s,
        className: ic("lucide", x),
        ..._,
      },
      [
        ...z.map(([A, $]) => le.createElement(A, $)),
        ...(Array.isArray(w) ? w : [w]),
      ]
    )
);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const cp = (a, h) => {
  const s = le.forwardRef(({ className: y, ...x }, w) =>
    le.createElement(ap, {
      ref: w,
      iconNode: h,
      className: ic(`lucide-${up(a)}`, y),
      ...x,
    })
  );
  return (s.displayName = `${a}`), s;
};
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const uc = cp("X", [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ]),
  fp = ({ onClose: a, onDone: h }) =>
    v.jsx("div", {
      className:
        "fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm",
      onClick: a,
      children: v.jsxs("div", {
        className:
          "relative bg-white text-black border-2 border-black p-8 rounded shadow-lg w-full max-w-sm font-mono",
        onClick: (s) => s.stopPropagation(),
        children: [
          v.jsx("button", {
            onClick: a,
            className: "absolute top-2 right-2 text-black hover:text-gray-700",
            "aria-label": "Close prompt",
            children: v.jsx(uc, { size: 24 }),
          }),
          v.jsxs("div", {
            className: "flex flex-col items-center space-y-4",
            children: [
              v.jsx("p", {
                className: "text-lg text-center font-bold",
                children: "Turn your volume all the way up:",
              }),
              v.jsx("button", {
                onClick: h,
                className: "retro-button",
                children: "[Done]",
              }),
            ],
          }),
        ],
      }),
    }),
  dp = ({ onClose: a }) =>
    v.jsx("div", {
      className:
        "fixed inset-0 z-[70] flex items-center justify-center bg-black bg-opacity-75 backdrop-blur-md",
      onClick: a,
      children: v.jsxs("div", {
        className:
          "relative bg-white text-black border-4 border-pink-500 p-6 rounded-lg shadow-xl w-auto font-mono",
        onClick: (h) => h.stopPropagation(),
        children: [
          v.jsx("button", {
            onClick: a,
            className:
              "absolute top-2 right-2 text-black hover:text-gray-600 bg-white/50 rounded-full p-1",
            "aria-label": "Close lol",
            children: v.jsx(uc, { size: 24 }),
          }),
          v.jsx("img", {
            src: "/src/logo.png",
            alt: "Sticker",
            className: "w-64 h-auto md:w-80",
          }),
        ],
      }),
    }),
  Za = "0xcomingsoon",
  Ui = [
    { text: "About", href: "#about", target: "_self" },
    { text: "Tokenomics", href: "#tokenomics", target: "_self" },
    {
      text: "telegram",
      href: "https://t.me/BigBrainBojak",
      target: "_blank",
    },
    {
      text: "X (Twitter)",
      href: "https://x.com/BigBrainBojak",
      target: "_blank",
    },
  ],
  pp = () => {
    const [a, h] = le.useState(!1),
      [s, y] = le.useState(!1),
      [x, w] = le.useState(!1),
      [z, _] = le.useState(!1),
      [I, A] = le.useState(!1),
      $ = le.useRef(null),
      B = le.useRef(null),
      Q = () => {
        navigator.clipboard.writeText(Za), h(!0), setTimeout(() => h(!1), 2e3);
      },
      re = () => {
        B.current &&
          (B.current.pause(), (B.current.currentTime = 0), (B.current = null));
      },
      se = () => {
        re();
        try {
          const J = new Audio("/src/Voicy_Im-a-retard-song.mp3");
          (B.current = J),
            J.play().catch((Y) => {
              console.error("Error playing retard song:", Y), re();
            });
        } catch (J) {
          console.error("Failed to create or play retard song audio:", J), re();
        }
      },
      W = () => {
        re();
        try {
          new Audio("/src/Slot-Machine-Jackpot-Sound-Effect.mp3")
            .play()
            .catch((Y) => {
              console.error("Error playing jackpot sound:", Y);
            });
        } catch (J) {
          console.error("Failed to create or play jackpot audio:", J);
        }
        $.current && clearTimeout($.current),
          w(!0),
          ($.current = setTimeout(() => {
            w(!1), _(!0);
          }, 5e3));
      },
      D = () => {
        _(!1), A(!0), se();
      },
      ue = () => {
        _(!1);
      },
      fe = () => {
        A(!1), re();
      };
    return (
      le.useEffect(
        () => () => {
          $.current && clearTimeout($.current), re();
        },
        []
      ),
      v.jsxs("div", {
        className: "bg-white w-full min-h-screen relative overflow-hidden",
        children: [
          x &&
            v.jsx("div", {
              className:
                "fixed inset-0 z-[9998] pointer-events-none overflow-hidden",
              children: Array.from({ length: 50 }).map((J, Y) =>
                v.jsx(ip, { animationDuration: 4 + Math.random() * 4 }, Y)
              ),
            }),
          v.jsxs("header", {
            className: "w-full bg-white shadow-md sticky top-0 z-50 px-4 py-4",
            children: [
              v.jsxs("div", {
                className:
                  "flex items-center justify-between max-w-7xl mx-auto",
                children: [
                  v.jsx("div", {
                    className: "w-52 md:w-44 lg:w-[220px]",
                    children: v.jsx(op, {}),
                  }),
                  v.jsx("button", {
                    className: "md:hidden",
                    onClick: () => y(!s),
                    children: s
                      ? v.jsx("img", {
                          className: "size-8 object-contain",
                          alt: "menu close",
                          src: "/src/menu-close.svg",
                        })
                      : v.jsx("img", {
                          className: "size-8 object-contain",
                          alt: "menu open",
                          src: "/src/menu-open.svg",
                        }),
                  }),
                  v.jsx("nav", {
                    className:
                      "hidden md:flex items-center space-x-3 lg:space-x-4",
                    children: Ui.map((J, Y) =>
                      v.jsxs(
                        ad.Fragment,
                        {
                          children: [
                            v.jsx("img", {
                              className:
                                "w-4 h-7 lg:h-[42px] object-contain lg:object-cover",
                              alt: "Line",
                              src: "/src/line-2.png",
                            }),
                            v.jsx("a", {
                              href: J.href,
                              className:
                                "font-shark text-black text-xl lg:text-2xl transition-colors hover:text-[#fa2a86]",
                              target: J.target,
                              children: J.text,
                            }),
                            Y === Ui.length - 1 &&
                              v.jsx("img", {
                                className:
                                  "w-4 h-7 lg:h-[42px] object-contain lg:object-cover",
                                alt: "Line",
                                src: "/src/line-2.png",
                              }),
                          ],
                        },
                        Y
                      )
                    ),
                  }),
                ],
              }),
              s &&
                v.jsx("nav", {
                  className: "md:hidden mt-4 pb-4 bg-white w-full",
                  children: Ui.map((J, Y) =>
                    v.jsx(
                      "a",
                      {
                        href: J.href,
                        className:
                          "block font-shark text-black text-xl py-2 transition-colors hover:text-[#fa2a86]",
                        children: J.text,
                      },
                      Y
                    )
                  ),
                }),
            ],
          }),
          v.jsxs("main", {
            children: [
              v.jsxs("section", {
                className: "relative w-full h-[823px] md:h-[840px]",
                children: [
                  v.jsxs("div", {
                    className: "absolute inset-0",
                    children: [
                      v.jsx("img", {
                        className: "size-full object-cover bg-bottom",
                        alt: "City",
                        src: "/src/city.png",
                      }),
                      v.jsx("div", {
                        className:
                          "absolute top-16 md:top-0 left-0 w-full h-72 md:h-auto overflow-hidden whitespace-nowrap",
                        children: v.jsxs("div", {
                          className: "inline-block animate-scrollLeft",
                          children: [
                            v.jsx("img", {
                              className:
                                "inline-block h-72 md:h-auto align-top",
                              alt: "Clouds Background",
                              src: "/src/clouds.png",
                            }),
                            v.jsx("img", {
                              className:
                                "inline-block h-72 md:h-auto align-top",
                              alt: "Clouds Background",
                              src: "/src/clouds.png",
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                  v.jsx("div", {
                    className: "max-w-7xl mx-auto h-full",
                    children: v.jsx("div", {
                      className: "relative w-full h-full",
                      children: v.jsxs("div", {
                        className:
                          "relative z-10 flex flex-col items-center px-4 lg:items-end h-full",
                        children: [
                          v.jsxs("div", {
                            className:
                              "text-center md:text-center mt-16 md:mt-24 lg:mt-36 max-w-2xl",
                            children: [
                              v.jsx("p", {
                                className:
                                  "font-shark text-black text-base md:text-lg lg:text-2xl mb-4",
                                children: "Welcome to Brain Wojak!",
                              }),
                              v.jsx("h1", {
                                className:
                                  "font-shark text-black text-4xl md:text-5xl lg:text-[64px] mb-6 md:mb-7 max-w-sm md:max-w-lg lg:max-w-2xl leading-tight",
                                children: "Boosting Brains since 1964",
                              }),
                              v.jsxs("div", {
                                className: "relative inline-block",
                                children: [
                                  v.jsx("div", {
                                    className:
                                      "bg-[#fa2a86] w-[260px] h-[51px] rounded-[30px] absolute top-[13px] left-0 group-hover:top-[9px] transition-all duration-150",
                                  }),
                                  v.jsx("div", {
                                    className:
                                      "bg-white w-[260px] h-[51px] rounded-[30px] absolute top-[5px] left-0 group-hover:top-[1px] transition-all duration-150",
                                  }),
                                  v.jsx(oc, {
                                    className:
                                      "bg-black w-[260px] h-[51px] rounded-[30px] relative font-shark text-white text-2xl group-hover:scale-[1.02] group-active:translate-y-1 transition-transform duration-150",
                                    children: [
                                      v.jsx("a", {
                                        target: "blank",
                                        href: "https://app.uniswap.org/#/swap?inputCurrency=eth&outputCurrency=0xcomingsoon",
                                        children: "Buy $BOJAK token",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          v.jsx("img", {
                            className:
                              "w-[200px] lg:w-[286px] h-auto absolute bottom-36 lg:bottom-auto lg:top-24 left-20 -translate-x-1/2 lg:translate-x-0 lg:left-0 -z-10 animate-bob",
                            alt: "Download",
                            src: "/src/download-1.png",
                          }),
                        ],
                      }),
                    }),
                  }),
                ],
              }),
              v.jsx("section", {
                id: "about",
                className:
                  "relative w-full py-4 md:py-16 lg:h-[950px] md:bg-[url(/src/bg-2.png)] bg-cover bg-center",
                children: v.jsxs("div", {
                  className: "relative w-full h-full px-4",
                  children: [
                    v.jsx("div", {
                      className: "max-w-6xl mx-auto relative",
                      children: v.jsxs("div", {
                        className:
                          "flex flex-col md:flex-row items-start justify-end relative",
                        children: [
                          v.jsx("img", {
                            className:
                              "absolute left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-0 top-full lg:top-48 w-64 md:w-[439px] h-auto xl:block md:hidden block z-10 cursor-pointer transition-transform hover:scale-[1.02] active:scale-[0.98]",
                            alt: "Character with speech bubble",
                            src: "/src/bubble.svg",
                            onClick: W,
                            title: "Make it rain?",
                          }),
                          v.jsx("div", {
                            className:
                              "relative w-full xl:w-[850px] mt-8 lg:mt-0 about-brain-border bg-white",
                            children: v.jsxs("div", {
                              className: "relative z-10 px-4 py-5  md:p-10",
                              children: [
                                v.jsx("h2", {
                                  className:
                                    "font-shark text-black text-4xl lg:text-5xl text-center mb-4 lg:mb-8",
                                  children: "ABOUT $BOJAK",
                                }),
                                v.jsx("div", {
                                  className: "space-y-6",
                                  children: v.jsx("p", {
                                    className:
                                      "font-shark text-black text-sm lg:text-2xl text-center max-w-xl mx-auto",
                                    children:
                                      "Brain Wojak ($BOJAK) – boosting brains since 1964. We're here to power up the internet, one brain cell at a time. Fueled by memes, driven by community, and obsessed with leveling up the mind. Join the movement, sharpen your wit, and help build a future that's just a little less retarded.",
                                  }),
                                }),
                                v.jsxs("div", {
                                  className:
                                    "flex items-center justify-center mt-3 md:mt-6 md:flex-row flex-col",
                                  children: [
                                    v.jsx("span", {
                                      className:
                                        "font-shark text-black text-xs md:text-sm address-box-border text-center w-full md:w-72 overflow-hidden",
                                      children: Za,
                                    }),
                                    v.jsxs("button", {
                                      onClick: Q,
                                      className:
                                        "p-2 rounded-full transition-colors md:button-box-border flex items-center justify-center gap-2 md:-ml-5 md:w-auto w-full group hover:bg-gray-100 active:bg-gray-200",
                                      children: [
                                        v.jsx("span", {
                                          className:
                                            "text-black text-sm uppercase border-b border-black md:hidden block font-shark group-hover:text-[#fa2a86]",
                                          children: "copy contract address",
                                        }),
                                        v.jsx("img", {
                                          className:
                                            "w-6 h-6 transition-transform group-hover:scale-110",
                                          alt: "Copy",
                                          src: "/src/copy-button.png",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                    }),
                    v.jsx("img", {
                      src: "/src/about-bran-bg-mobile.svg",
                      alt: "background mobile",
                      className: "w-full md:hidden block",
                    }),
                  ],
                }),
              }),
              v.jsx("section", {
                id: "tokenomics",
                className: "relative w-full py-4 overflow-hidden",
                children: v.jsxs("div", {
                  className: "relative w-full h-full",
                  children: [
                    v.jsx("img", {
                      className:
                        "w-60 lg:w-96 object-cover absolute -left-28 lg:h-auto h-28 lg:-left-5 -top-10 lg:-top-16",
                      alt: "Brick wall",
                      src: "/src/brick-left.svg",
                    }),
                    v.jsx("img", {
                      className:
                        "w-60 lg:w-96 object-cover absolute -right-28 lg:h-auto h-28 lg:-right-5 -top-10 lg:-top-16",
                      alt: "Brick wall",
                      src: "/src/brick-right.svg",
                    }),
                    v.jsxs("div", {
                      className: "relative z-10 px-4 mt-14",
                      children: [
                        v.jsx("h2", {
                          className:
                            "text-center font-shark text-black text-4xl lg:text-5xl mb-7 lg:mb-8",
                          children: "TOKENOMICS",
                        }),
                        v.jsx("div", {
                          className:
                            "text-center mb-5 lg:max-w-none max-w-48 mx-auto",
                          children: v.jsx("p", {
                            className:
                              "font-shark text-black text-sm lg:text-2xl",
                            children: "0% tax, 0% fee, 100% vibes.",
                          }),
                        }),
                        v.jsxs("div", {
                          className:
                            "relative w-full max-w-screen-xl mx-auto mt-6",
                          children: [
                            v.jsx("img", {
                              className: "w-full h-auto md:block hidden",
                              alt: "Tokenomics diagram",
                              src: "/src/meme-blockchain.png",
                            }),
                            v.jsx("img", {
                              className: "w-full h-auto md:hidden block",
                              alt: "Tokenomics diagram",
                              src: "/src/meme-blockchain-mobile.png",
                            }),
                            v.jsxs("div", {
                              className:
                                "absolute bottom-24 md:bottom-28 lg:bottom-44 left-0 right-0 flex justify-between md:max-w-3xl lg:max-w-5xl mx-auto",
                              children: [
                                v.jsxs("div", {
                                  className:
                                    "text-center flex flex-row lg:flex-col gap-1 md:gap-2 lg:gap-0",
                                  children: [
                                    v.jsx("div", {
                                      className:
                                        "font-shark text-black text-xl md:text-4xl mb-2",
                                      children: "1 Billion",
                                    }),
                                    v.jsx("div", {
                                      className:
                                        "font-shark text-black text-base md:text-2xl",
                                      children: "Total Supply",
                                    }),
                                  ],
                                }),
                                v.jsxs("div", {
                                  className:
                                    "text-center flex flex-row lg:flex-col gap-1 md:gap-2 lg:gap-0 md:-mt-5",
                                  children: [
                                    v.jsx("div", {
                                      className:
                                        "font-shark text-black text-xl md:text-4xl mb-2",
                                      children: "Locked",
                                    }),
                                    v.jsx("div", {
                                      className:
                                        "font-shark text-black text-base md:text-2xl",
                                      children: "Liquidity Pool",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              v.jsxs("section", {
                className:
                  "relative w-full py-4 bg-[url(/src/join-movement-bg.png)] bg-no-repeat bg-cover bg-left min-h-[600px]",
                children: [
                  v.jsx("img", {
                    src: "/src/moon-1.png",
                    alt: "Moon",
                    className:
                      "absolute top-[10%] left-[15%] w-16 h-16 md:w-24 md:h-24 z-10",
                  }),
                  v.jsxs("div", {
                    className: "px-4 relative z-0",
                    children: [
                      v.jsxs("div", {
                        className:
                          "grid grid-cols-1 md:grid-cols-2 items-center md:gap-20",
                        children: [
                          v.jsx("div", {
                            className: "flex justify-center md:justify-end",
                            children: v.jsxs("div", {
                              children: [
                                v.jsxs("div", {
                                  className: "text-center",
                                  children: [
                                    v.jsxs("h2", {
                                      className:
                                        "font-shark text-black text-[40px] lg:text-[64px] mb-5 lg:mb-4 leading-tight",
                                      children: [
                                        "join",
                                        v.jsx("br", {}),
                                        "the movement!",
                                      ],
                                    }),
                                    v.jsx("p", {
                                      className:
                                        "font-shark text-black text-base md:text-2xl leading-relaxed max-w-sm text-center mx-auto",
                                      children:
                                        "crypto for the un-retardation of future generations",
                                    }),
                                  ],
                                }),
                                v.jsxs("div", {
                                  className: "flex justify-center gap-8 mt-7",
                                  children: [
                                    v.jsxs("a", {
                                      href: "https://t.me/BigBrainBojak",
                                      target: "_blank",
                                      rel: "noopener noreferrer",
                                      className:
                                        "relative w-16 h-16 bg-white flex items-center justify-center button-box-border transition-transform hover:scale-105",
                                      children: [
                                        v.jsx("img", {
                                          src: "/src/group-2.png",
                                          alt: "Telegram",
                                          className: "w-8 h-8",
                                        }),
                                        v.jsx("span", {
                                          className:
                                            "w-[calc(100%+15px)] h-2.5 bg-[#FA2A86] rounded-bl-xl rounded-br-xl absolute -left-2 -bottom-6",
                                        }),
                                      ],
                                    }),
                                    v.jsxs("a", {
                                      href: "https://x.com/BigBrainBojak",
                                      target: "_blank",
                                      rel: "noopener noreferrer",
                                      className:
                                        "relative w-16 h-16 bg-white flex items-center justify-center button-box-border transition-transform hover:scale-105",
                                      children: [
                                        v.jsx("img", {
                                          src: "/src/group.png",
                                          alt: "Twitter",
                                          className: "w-8 h-8",
                                        }),
                                        v.jsx("span", {
                                          className:
                                            "w-[calc(100%+15px)] h-2.5 bg-[#FA2A86] rounded-bl-xl rounded-br-xl absolute -left-2 -bottom-6",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          }),
                          v.jsx("div", {
                            children: v.jsx("img", {
                              className:
                                "w-full max-w-[660px] h-auto animate-surf",
                              alt: "Meme",
                              src: "/src/meme3-1.png",
                            }),
                          }),
                        ],
                      }),
                      v.jsxs("div", {
                        className:
                          "relative text-center mb-16 flex flex-col justify-center max-w-6xl mx-auto mt-10",
                        children: [
                          v.jsx("img", {
                            src: "/src/star-2.png",
                            alt: "Star",
                            className:
                              "absolute bottom-[-20px] left-[30%] md:left-[40%] w-10 h-10 md:w-12 md:h-12 z-10",
                          }),
                          v.jsx("h3", {
                            className:
                              "font-shark text-black text-xl md:text-4xl mb-4",
                            children: "Disclaimer:",
                          }),
                          v.jsx("p", {
                            className:
                              "font-shark text-black text-base md:text-2xl leading-relaxed px-4",
                            children:
                              "$BOJAK has no intrinsic value and was created purely for entertainment purposes. It is not intended to be an investment.",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          v.jsxs("footer", {
            className: "relative w-full",
            children: [
              v.jsx("img", {
                className:
                  "w-full h-auto md:h-[455px] object-cover sm:block hidden",
                alt: "Footer background",
                src: "/src/footer-copy-1.png",
              }),
              v.jsx("img", {
                className: "w-full h-80 object-cover sm:hidden block",
                alt: "Footer background",
                src: "/src/footer-mobile.png",
              }),
              v.jsx("div", {
                className:
                  "absolute bottom-2 sm:bottom-4 left-0 right-0 text-center",
                children: v.jsx("p", {
                  className: "font-shark text-black text-xs sm:text-sm",
                  children: "© 2026 BrainWojak. All rights reserved.",
                }),
              }),
            ],
          }),
          z && v.jsx(fp, { onClose: ue, onDone: D }),
          I && v.jsx(dp, { onClose: fe }),
        ],
      })
    );
  };
hd.createRoot(document.getElementById("app")).render(
  v.jsx(le.StrictMode, { children: v.jsx(pp, {}) })
);
