(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [974],
  {
    196: () => {},
    482: () => {},
    704: () => {},
    1854: () => {},
    1856: () => {},
    1893: (e, t, a) => {
      "use strict";
      a.r(t), a.d(t, { default: () => k });
      var i = a(5155),
        r = a(6766),
        n = a(2115),
        l = a(6848),
        s = a(760),
        o = a(3554);
      a(8744), a(2942), a(6874), a(8184);
      let c = (e) => {
          let {
            id: t,
            title: a,
            subtitle: r,
            description: n,
            icon: l,
            iconAlt: s,
            onSelectCardType: o,
          } = e;
          return (0, i.jsxs)(
            "div",
            {
              className: "card ".concat(3 === t ? "card-corporate" : ""),
              children: [
                r &&
                  (0, i.jsx)("div", {
                    className: "coming-soon-tag",
                    children: (0, i.jsx)("span", {
                      dangerouslySetInnerHTML: { __html: r },
                    }),
                  }),
                (0, i.jsxs)("div", {
                  className: "card-content",
                  children: [
                    (0, i.jsx)("div", {
                      className: "card-heading-icon",
                      children: (0, i.jsx)("img", { src: l, alt: s }),
                    }),
                    (0, i.jsx)("div", {
                      className: "card-heading",
                      children: (0, i.jsx)("div", {
                        children: (0, i.jsx)("h2", {
                          dangerouslySetInnerHTML: { __html: a },
                        }),
                      }),
                    }),
                    (0, i.jsx)("div", { className: "card-divider" }),
                    (0, i.jsx)("p", { children: n }),
                    (0, i.jsx)("div", {
                      className: "card-button-container",
                      children: (0, i.jsx)("button", {
                        className: "card-action-button",
                        onClick: () => {
                          let e = null;
                          0 === t && (e = "GoldCard"),
                            1 === t && (e = "PlatinumCard"),
                            3 === t && (e = "CorporateGoldCard"),
                            "function" == typeof o && e && o(e);
                          let a = document.querySelector("main");
                          a && a.scrollIntoView({ behavior: "smooth" });
                        },
                        children:
                          0 === t
                            ? "Apply Now"
                            : 1 === t
                            ? "Reserve Your Spot"
                            : 3 === t
                            ? "Apply Now"
                            : "Learn More",
                      }),
                    }),
                  ],
                }),
              ],
            },
            "card-".concat(t)
          );
        },
        d = (e) => {
          let { onSelectCardType: t } = e,
            [a, r] = (0, n.useState)("indv");
          return (0, i.jsx)("div", {
            className: "features-section-container section-padding",
            children: (0, i.jsxs)("div", {
              className: "features-section",
              children: [
                (0, i.jsxs)("div", {
                  className:
                    "features-section-heading section-heading tracking-[-3.15px]",
                  children: [
                    (0, i.jsx)("h1", { children: "Exclusive Privileges." }),
                    (0, i.jsxs)("div", {
                      className: "feature-nav-buttons",
                      children: [
                        (0, i.jsx)("button", {
                          type: "button",
                          onClick: () => r("indv"),
                          className: "feature-nav-button ".concat(
                            "indv" === a ? "feature-nav-button-active" : ""
                          ),
                          children: "For Individuals",
                        }),
                        (0, i.jsx)("button", {
                          type: "button",
                          onClick: () => r("biz"),
                          className: "feature-nav-button ".concat(
                            "biz" === a ? "feature-nav-button-active" : ""
                          ),
                          children: "For Business",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, i.jsx)("div", {
                  className: "card-container",
                  children: {
                    indv: [
                      {
                        id: 0,
                        icon: "/flag.png",
                        iconAlt: "An icon of a card surrounded by a laurel",
                        title: "Trump<br />Gold Card",
                        description:
                          "For a processing fee and, after DHS vetting, a $1 million contribution, receive U.S. residency in record time with the Trump Gold Card.",
                      },
                      {
                        id: 1,
                        icon: "/laurel.png",
                        iconAlt: "An icon of an American flag",
                        title: "Trump<br />Platinum Card",
                        subtitle: "Coming Soon",
                        description:
                          "Sign up now and secure your place on the waiting list for the Trump Platinum Card. For a processing fee and, after DHS vetting, a $5 million contribution, you will have the ability to spend up to 270 days in the United States without being subject to U.S. taxes on non-U.S. income.",
                      },
                    ],
                    biz: [
                      {
                        id: 3,
                        icon: "/img/icon/icon-globe-laurel-2x.png",
                        iconAlt: "An icon of a globe surrounded by a laurel",
                        title: "Trump Corporate<br /> Gold Card",
                        description:
                          "For a $2 million contribution, receive U.S. residency in record time with the Trump Corporate Gold Card for your employees. After a processing fee and DHS vetting, onboard your preferred candidate. The Trump Corporate Gold Card allows your business to transfer access from one employee and grant it to another, with the cost of a transfer fee and DHS vetting. A small annual maintenance fee will also apply.",
                      },
                    ],
                  }[a].map((e) =>
                    (0, i.jsx)(c, { ...e, onSelectCardType: t }, e.id)
                  ),
                }),
              ],
            }),
          });
        };
      a(704);
      let m = (e) => {
        let {
          number: t,
          title: a,
          description: r,
          style: n,
          shouldAnimate: s,
          baseDelay: o,
        } = e;
        return (0, i.jsxs)("div", {
          className: "flex flex-col",
          children: [
            (0, i.jsx)("div", {
              className:
                "flex items-baseline gap-[6px] leading-[1.15] max-[680px]:text-[18px] max-[680px]:leading-[115%] max-[680px]:tracking-[-0.18px] max-[680px]:mb-[3px] max-[500px]:mb-[1px]",
              children: (0, i.jsxs)(l.P.h3, {
                className:
                  "text-[17px] font-semibold text-black m-0 max-[680px]:text-[18px] max-[500px]:text-sm",
                style: { fontFamily: "'Instrument Sans', sans-serif" },
                initial: { opacity: 1, y: "20%", filter: "blur(5px)" },
                whileInView: { opacity: 1, y: "0%", filter: "blur(0px)" },
                animate: s
                  ? {
                      opacity: 1,
                      y: "0%",
                      filter: "blur(0px)",
                      transition: {
                        duration: 0.8,
                        ease: [0.5, 0, 0, 1],
                        delay: o,
                      },
                    }
                  : {
                      opacity: 0,
                      y: "20%",
                      filter: "blur(5px)",
                      transition: { duration: 0.4 },
                    },
                children: [
                  (0, i.jsx)(l.P.span, {
                    className:
                      "text-[17px] text-black/50 mr-2 max-[680px]:text-[18px] max-[500px]:text-sm",
                    initial: { opacity: 0, y: "20%" },
                    whileInView: { opacity: 1, y: "0%", filter: "blur(0px)" },
                    animate: s
                      ? {
                          opacity: 1,
                          y: "0%",
                          transition: {
                            duration: 0.8,
                            ease: [0.5, 0, 0, 1],
                            delay: o + 0.1,
                          },
                        }
                      : { opacity: 0, y: "20%", transition: { duration: 0.4 } },
                    children: t,
                  }),
                  a,
                ],
              }),
            }),
            (0, i.jsx)(l.P.p, {
              className:
                "text-[17px] leading-[1.3] text-black m-0 font-normal tracking-[-0.2px] max-[680px]:text-[18px] max-[680px]:leading-[130%] max-[680px]:tracking-[-0.18px] max-[500px]:text-sm",
              initial: { opacity: 0, y: "20%", filter: "blur(5px)" },
              whileInView: { opacity: 1, y: "0%", filter: "blur(0px)" },
              animate: s
                ? {
                    opacity: 1,
                    y: "0%",
                    filter: "blur(0px)",
                    transition: {
                      duration: 0.8,
                      ease: [0.5, 0, 0, 1],
                      delay: o + 0.2,
                    },
                  }
                : {
                    opacity: 0,
                    y: "20%",
                    filter: "blur(5px)",
                    transition: { duration: 0.4 },
                  },
              children: r,
            }),
          ],
        });
      };
      a(482);
      let p = [
          {
            number: "01",
            title: "Submit Your Application",
            description:
              "Your opportunity begins here, with your application and a nonrefundable processing fee.  This is the first step to securing the Trump Gold Card.",
          },
          {
            number: "02",
            title: "Careful Consideration",
            description:
              "United States Citizenship and Immigration Services facilitates an in-depth background check and process to vet the potential card holder.",
          },
          {
            number: "03",
            title: "Approval",
            description:
              "Once an applicant is approved, a Trump Gold Card will be available for use throughout all 50 states and territories.",
          },
        ],
        x = () => {
          let [e, t] = (0, n.useState)(!0);
          return (0, i.jsxs)("div", {
            className:
              "min-h-screen flex flex-col justify-center items-center text-black bg-[#FDF3EA] z-[1] py-[128px] md:py-[128px] sm:py-[128px] max-[600px]:py-[100px] max-[500px]:py-[100px] max-[680px]:px-4",
            style: {
              backgroundImage: "url(/img/product-sequence/marble.jpg)",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center center",
              backgroundAttachment: "fixed",
              backgroundSize: "cover",
              fontFamily: "'Instrument Sans', sans-serif",
            },
            children: [
              (0, i.jsxs)("div", {
                className: "text-center mb-8 md:mb-12 max-[500px]:mb-6",
                children: [
                  (0, i.jsxs)(l.P.h1, {
                    className:
                      "text-[90px] font-normal tracking-[-3.15px] leading-none md:text-[90px] md:tracking-[-3.15px] max-[500px]:text-[48px] max-[500px]:tracking-[-0.95px] max-[375px]:text-[42px] max-[375px]:tracking-[-0.85px]",
                    initial: { opacity: 0, y: "1%", filter: "blur(20px)" },
                    whileInView: { opacity: 1, y: "0%", filter: "blur(0px)" },
                    transition: { duration: 1.2, ease: [0.5, 0, 0, 1] },
                    children: ["America", "'", "s opportunities,"],
                  }),
                  (0, i.jsx)(l.P.h1, {
                    className:
                      "text-[90px] font-normal tracking-[-3.15px] leading-none md:text-[90px] md:tracking-[-3.15px] max-[500px]:text-[48px] max-[500px]:tracking-[-0.95px] max-[375px]:text-[42px] max-[375px]:tracking-[-0.85px]",
                    initial: { opacity: 0, y: "1%", filter: "blur(20px)" },
                    whileInView: { opacity: 1, y: "0%", filter: "blur(0px)" },
                    transition: {
                      duration: 1.2,
                      ease: [0.5, 0, 0, 1],
                      delay: 0.15,
                    },
                    children: "accelerated.",
                  }),
                ],
              }),
              (0, i.jsx)("div", {
                className:
                  "flex-1 flex items-center justify-center mb-8 md:mb-12 max-[500px]:mb-6",
                children: (0, i.jsx)(l.P.img, {
                  src: "/tc-card-hero-media.png",
                  alt: "Card",
                  className:
                    "max-w-[50%] pr-4 h-auto max-[500px]:max-w-[80%] max-[375px]:max-w-[80%]",
                  initial: { opacity: 0, scale: 0.9 },
                  whileInView: { opacity: 1, scale: 1 },
                  transition: { duration: 0.8, ease: [0.5, 0, 0, 1] },
                }),
              }),
              (0, i.jsx)("div", {
                className:
                  "w-full max-w-[1380px] mx-auto px-10 max-[680px]:px-4",
                children: (0, i.jsx)("div", {
                  className:
                    "grid grid-cols-3 gap-6 max-[680px]:grid-cols-1 max-[680px]:gap-8 max-[500px]:gap-6 max-[375px]:gap-4",
                  children: p.map((t, a) =>
                    (0, i.jsx)(
                      m,
                      { ...t, shouldAnimate: e, baseDelay: 0.15 + 0.1 * a },
                      t.number
                    )
                  ),
                }),
              }),
            ],
          });
        };
      var u = a(4001);
      a(1854);
      var f = a(4191),
        h = a(7071),
        g = a(5025);
      a(9124);
      let y = (e) => {
        let {
            children: t,
            tag: a = "p",
            animateOnScroll: r = !0,
            staggerDelay: l = 0.02,
            startDelay: s = 0,
            animation: o = {
              opacity: [0, 1],
              y: ["50%", "0%"],
              filter: ["blur(20px)", "blur(0px)"],
            },
            leaveAnimation: c = {
              opacity: [1, 0],
              y: ["0%", "-50%"],
              filter: ["blur(0px)", "blur(20px)"],
            },
            className: d = "",
            preserveGradient: m = !1,
            leave: p = !1,
            restart: x = !1,
            ...u
          } = e,
          y = (0, n.useRef)(null),
          [b, v] = (0, n.useState)(!1),
          [w, j] = (0, n.useState)(!1),
          [N, S] = (0, n.useState)(!1),
          [k, C] = (0, n.useState)(!1),
          T = (0, n.useRef)(x),
          E = (0, f.W)(y, {
            once: !0,
            amount: 0.3,
            margin: "0px 0px -100px 0px",
          });
        (0, n.useEffect)(() => {
          x !== T.current && (v(!1), j(!0), C(!1), (T.current = x));
        }, [x]),
          (0, n.useEffect)(() => {
            if (p && !k && b) {
              C(!0);
              let e = y.current.querySelectorAll(".stagger-text-element");
              (0, h.i)(e, c, {
                duration: 0.5,
                delay: (0, g.y)(l, { startDelay: s }),
                ease: "easeOut",
              });
            }
          }, [p, b, c, l, s]),
          (0, n.useEffect)(() => {
            E && !b && j(!0);
          }, [E, b]),
          (0, n.useEffect)(() => {
            if (w) {
              let e = y.current.querySelectorAll(".stagger-text-element");
              e.forEach((e) => {
                e.classList.add("animate");
              }),
                e.length > 0 &&
                  (S(!0),
                  (0, h.i)(e, o, {
                    duration: 0.9,
                    delay: (0, g.y)(l, { startDelay: s }),
                    ease: "easeOut",
                  }),
                  v(!0),
                  j(!1));
            }
          }, [w, o, l, s]);
        let P = (e) => {
          if (m)
            return (0, i.jsx)("span", {
              className: "stagger-text-element",
              children: e,
            });
          if ("string" == typeof e)
            return e
              .split("\n")
              .map((e, t, a) =>
                (0, i.jsxs)(
                  n.Fragment,
                  {
                    children: [
                      e
                        .split(/\s+/)
                        .map((e, a) =>
                          (0, i.jsx)(
                            "span",
                            { className: "stagger-text-element", children: e },
                            "line-".concat(t, "-word-").concat(a)
                          )
                        ),
                      t < a.length - 1 && "\n",
                    ],
                  },
                  "line-".concat(t)
                )
              );
          if (n.isValidElement(e)) {
            if ("img" === e.type)
              return (0, i.jsx)("span", {
                className: "stagger-text-element",
                children: n.cloneElement(e, {
                  className: "".concat(e.props.className || "").trim(),
                }),
              });
            let t = void 0 !== e.props.children;
            return n.cloneElement(e, {
              className: ""
                .concat(e.props.className || "", " ")
                .concat(t ? "" : "stagger-text-element")
                .trim(),
              children: t ? P(e.props.children) : e.props.children,
            });
          }
          return Array.isArray(e)
            ? e.map((e, t) => (0, i.jsx)(n.Fragment, { children: P(e) }, t))
            : e;
        };
        return (0, i.jsx)(a, {
          ref: y,
          className: "stagger-text-container "
            .concat(d, " ")
            .concat(k ? "leaving" : "")
            .trim(),
          style: { visibility: N ? "visible" : "hidden" },
          ...u,
          children: P(t),
        });
      };
      a(196);
      let b = () =>
          (0, i.jsx)("footer", {
            className: "absolute bottom-0 left-0 right-0 w-full z-10",
            children: (0, i.jsx)("div", {
              className:
                "relative bg-white/5 backdrop-blur-[50px] border-t border-white/25 overflow-hidden",
              children: (0, i.jsxs)("div", {
                className: "relative z-10",
                children: [
                  (0, i.jsx)("div", {
                    className: "hidden md:block",
                    children: (0, i.jsx)("div", {
                      className: "flex flex-col justify-between h-full",
                      children: (0, i.jsx)("div", {
                        className:
                          "relative z-10 text-center py-8 lg:py-12 px-4",
                        children: (0, i.jsx)(r.default, {
                          src: "/img/footer/footer-new.png",
                          alt: "The Trump Gold Card",
                          width: 400,
                          height: 80,
                          priority: !0,
                          quality: 95,
                          className: "w-full h-auto",
                          style: {
                            imageRendering: "-webkit-optimize-contrast",
                            imageRendering: "crisp-edges",
                            imageRendering: "pixelated",
                          },
                        }),
                      }),
                    }),
                  }),
                  (0, i.jsx)("div", {
                    className: "block md:hidden",
                    children: (0, i.jsx)("div", {
                      className: "flex flex-col",
                      children: (0, i.jsx)("div", {
                        className: "relative z-10 text-center p-4",
                        children: (0, i.jsx)(r.default, {
                          src: "/img/footer/footer-new.png",
                          alt: "The Trump Gold Card",
                          width: 400,
                          height: 80,
                          priority: !0,
                          quality: 95,
                          className: "w-full h-auto",
                          style: {
                            imageRendering: "-webkit-optimize-contrast",
                          },
                        }),
                      }),
                    }),
                  }),
                ],
              }),
            }),
          }),
        v = (e) => {
          let { isVerified: t = !1 } = e,
            [a] = (0, n.useState)(() => {
              let e = window.pageYOffset || document.documentElement.scrollTop,
                t = document.documentElement.scrollHeight;
              return e / (t - window.innerHeight) > 0.5;
            }),
            [r, s] = (0, n.useState)(30),
            [o, c] = (0, n.useState)(!0),
            [d, m] = (0, n.useState)([]),
            [p, x] = (0, n.useState)(new Set()),
            [f, h] = (0, n.useState)(!1),
            g = (0, n.useRef)(null),
            v = (0, n.useRef)(null),
            w = a ? 60 : 30,
            j = 30 + 3 * Math.floor(183),
            N = "/img/footer/footer-anim/comp_2_",
            { scrollYProgress: S } = (0, u.L)({
              target: v,
              offset: ["start end", "end start"],
            }),
            k = !1;
          return (
            (0, n.useEffect)(() => {
              a &&
                [
                  "".concat(N, "00030.png"),
                  "".concat(N, "00033.png"),
                  "".concat(N, "00036.png"),
                  "img/footer/footer-eagle-w-card.png",
                ].forEach((e) => {
                  let t = document.createElement("link");
                  (t.rel = "preload"),
                    (t.as = "image"),
                    (t.href = e),
                    (t.fetchpriority = "high"),
                    document.head.appendChild(t);
                });
            }, []),
            (0, n.useEffect)(() => {
              (async () => {
                if (k) return;
                k = !0;
                let e = Array(580).fill(null),
                  t = new Set(),
                  a = [];
                for (let i = 30; i <= Math.min(30 + 3 * w, j); i += 3) {
                  let r = i.toString().padStart(5, "0"),
                    n = new Image();
                  if (i <= 39) {
                    let e = new Promise((e) => {
                      (n.onload = e), (n.onerror = e);
                    });
                    a.push(e);
                  }
                  i >= 261 && i <= 320
                    ? (n.src = "".concat(N, "00320.png"))
                    : (n.src = "".concat(N).concat(r, ".png")),
                    (e[i] = n),
                    t.add(i);
                }
                m(e),
                  x(t),
                  a.length > 0 &&
                    (await Promise.race([
                      Promise.all(a),
                      new Promise((e) => setTimeout(e, 150)),
                    ])),
                  h(!0),
                  c(!1);
              })();
            }, []),
            (0, n.useEffect)(() => {
              let e = S.on("change", (e) => {
                if (Math.floor(w + e * (Math.ceil(183) - w)) > p.size) {
                  let e = Math.max(30, 30 + 3 * p.size),
                    t = Math.min(e + 150, j);
                  m((a) => {
                    let i = [...a],
                      r = new Set(p);
                    for (let a = e; a <= t; a += 3)
                      if (!p.has(a)) {
                        let e = a.toString().padStart(5, "0"),
                          t = new Image();
                        (t.src = "".concat(N).concat(e, ".png")),
                          (i[a] = t),
                          r.add(a);
                      }
                    return x(r), i;
                  });
                }
              });
              return () => e();
            }, [S, p]),
            (0, n.useEffect)(() => {
              let e = () => {
                  p.size < Math.ceil(183) &&
                    m((e) => {
                      let t = [...e],
                        a = new Set(p);
                      for (let e = 30; e <= j; e += 3)
                        if (!p.has(e)) {
                          let i = e.toString().padStart(5, "0"),
                            r = new Image();
                          e >= 261 && e <= 320
                            ? (r.src = "".concat(N, "00320.png"))
                            : (r.src = "".concat(N).concat(i, ".png")),
                            (t[e] = r),
                            a.add(e);
                        }
                      return x(a), t;
                    });
                },
                t = () => {
                  let t = window.scrollY + window.innerHeight;
                  document.documentElement.scrollHeight - t < 3e3 && e();
                };
              return (
                window.addEventListener("scroll", t),
                t(),
                () => {
                  window.removeEventListener("scroll", t);
                }
              );
            }, [p, 579]),
            (0, n.useEffect)(() => {
              let e = null,
                t = () => {
                  s((e) => {
                    let t = e + 3;
                    return (t > j && (t = 30), p.has(t)) ? t : e;
                  }),
                    (e = setTimeout(() => {
                      g.current = requestAnimationFrame(t);
                    }, 40));
                };
              return (
                (g.current = requestAnimationFrame(t)),
                () => {
                  g.current && cancelAnimationFrame(g.current),
                    e && clearTimeout(e);
                }
              );
            }, [p]),
            (0, i.jsxs)("div", {
              className: "footer-container",
              ref: v,
              children: [
                (0, i.jsxs)(l.P.footer, {
                  className: "eagle-footer",
                  children: [
                    (0, i.jsxs)("div", {
                      className: "eagle-footer-content",
                      children: [
                        (0, i.jsx)(y, {
                          tag: "p",
                          className: "eagle-footer-eyebrow",
                          children: "The Trump Gold Card",
                        }),
                        (0, i.jsx)(y, {
                          tag: "h2",
                          staggerDelay: 0.2,
                          className: "eagle-footer-heading",
                          children: t
                            ? (0, i.jsxs)(i.Fragment, {
                                children: [
                                  "God Bless",
                                  (0, i.jsx)("br", {}),
                                  "America",
                                ],
                              })
                            : (0, i.jsxs)(i.Fragment, {
                                children: [
                                  "Submit Your",
                                  (0, i.jsx)("br", {}),
                                  "Application",
                                ],
                              }),
                        }),
                      ],
                    }),
                    (0, i.jsxs)("div", {
                      className: "footer-eagle-v2",
                      children: [
                        (0, i.jsxs)("div", {
                          className: "footer-eagle-v2-head",
                          children: [
                            (0, i.jsx)("div", {
                              className: "footer-sequence",
                              children: (0, i.jsx)(
                                "img",
                                {
                                  src:
                                    o || !d[r]
                                      ? "".concat(N, "00030.png")
                                      : d[r].src,
                                  className: "eagle-footer-image",
                                  alt: "Eagle animation frame",
                                  loading: "eager",
                                  fetchPriority: a ? "high" : "auto",
                                },
                                o ? "static" : "animated"
                              ),
                            }),
                            (0, i.jsx)("div", {
                              className: "footer-eagle-body",
                              children: (0, i.jsx)("img", {
                                src: "img/footer/footer-eagle-w-card.png",
                                alt: "Footer padding",
                                loading: "eager",
                                fetchPriority: a ? "high" : "auto",
                              }),
                            }),
                          ],
                        }),
                        (0, i.jsx)("div", {
                          className: "footer-padding",
                          children: (0, i.jsx)("img", {
                            src: "img/footer/footer-padding-btm.png",
                            alt: "Footer padding",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, i.jsx)(b, {}),
              ],
            })
          );
        },
        w = () =>
          (0, i.jsx)("div", {
            className: "w-full bg-neutral-50/92 backdrop-blur-md",
            role: "contentinfo",
            "aria-label": "Brand footer",
            children: (0, i.jsx)("div", {
              className:
                "relative mx-auto px-10 md:py-[80px] py-[40px] flex items-center justify-between",
              children: (0, i.jsxs)("div", {
                className:
                  "text-[#0A0A0A] text-center w-full font-medium md:text-base text-xs leading-none tracking-[-0.32px] uppercase",
                style: {
                  fontFamily:
                    '"PP Neue Montreal", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji"',
                },
                children: [
                  "DESIGNED IN DC BY",
                  (0, i.jsx)("br", {}),
                  " THE",
                  " ",
                  (0, i.jsx)("a", {
                    href: "https://ndstudio.gov",
                    className: "hover:underline",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    children: "NATIONAL DESIGN STUDIO",
                  }),
                ],
              }),
            }),
          }),
        j = (e) => {
          let {
              value: t,
              onChange: a,
              options: r,
              placeholder: o,
              className: c = "",
              style: d = {},
            } = e,
            [m, p] = (0, n.useState)(!1),
            [x, u] = (0, n.useState)(0),
            f = (0, n.useRef)(null),
            h = (0, n.useRef)(null);
          (0, n.useEffect)(() => {
            let e = (e) => {
              f.current && !f.current.contains(e.target) && p(!1);
            };
            return (
              document.addEventListener("mousedown", e),
              () => {
                document.removeEventListener("mousedown", e);
              }
            );
          }, []);
          let g = (e) => {
              a(e), p(!1), u(0);
            },
            y = r.find((e) => e.value === t),
            b = (e) =>
              Math.min(
                1,
                Math.max(0.3, 1 - (Math.abs(56 * e - x) / 128) * 0.3)
              );
          return (0, i.jsxs)("div", {
            ref: f,
            className: "relative ".concat(c),
            style: d,
            children: [
              (0, i.jsxs)("button", {
                type: "button",
                onClick: () => p(!m),
                className:
                  "border border-[rgba(255,255,255,0.2)] pl-4 md:pl-8 pr-4 md:pr-8 py-3 md:py-4 outline-none w-full appearance-none focus:border-[rgba(255,255,255,0.4)] transition-colors text-base md:text-lg lg:text-xl align-middle text-left flex items-center justify-between bg-transparent ".concat(
                    m ? "rounded-t-4xl border-b-0" : "rounded-4xl"
                  ),
                style: {
                  fontFamily: "'Instrument Sans', sans-serif",
                  color: t ? "#ffffff" : "rgba(255,255,255,0.6)",
                  verticalAlign: "middle",
                },
                children: [
                  (0, i.jsx)("span", {
                    className: "flex-1",
                    children: y ? y.label : o,
                  }),
                  (0, i.jsx)("svg", {
                    className:
                      "w-3 h-2 md:w-3 md:h-2 transition-transform duration-200 flex-shrink-0 ml-2 ".concat(
                        m ? "rotate-180" : ""
                      ),
                    fill: "none",
                    stroke: "rgba(255,255,255,0.6)",
                    strokeWidth: "1.5",
                    viewBox: "0 0 12 8",
                    children: (0, i.jsx)("path", {
                      d: "M1 1.5L6 6.5L11 1.5",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                    }),
                  }),
                ],
              }),
              (0, i.jsx)(s.N, {
                children:
                  m &&
                  (0, i.jsx)(l.P.div, {
                    initial: { opacity: 0, y: -10, scale: 0.95 },
                    animate: { opacity: 1, y: 0, scale: 1 },
                    exit: { opacity: 0, y: -10, scale: 0.95 },
                    transition: { duration: 0.15, ease: "easeOut" },
                    ref: h,
                    onScroll: (e) => {
                      u(e.currentTarget.scrollTop);
                    },
                    className:
                      "absolute top-full left-0 w-full bg-black border border-[rgba(255,255,255,0.4)] border-t-0 rounded-b-4xl shadow-2xl z-50 overflow-hidden max-h-48 md:max-h-64 overflow-y-auto [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.3)_rgba(0,0,0,0.1)] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-white/5 [&::-webkit-scrollbar-track]:rounded [&::-webkit-scrollbar-thumb]:bg-white/30 [&::-webkit-scrollbar-thumb]:rounded [&::-webkit-scrollbar-thumb]:border [&::-webkit-scrollbar-thumb]:border-white/10 [&::-webkit-scrollbar-thumb:hover]:bg-white/50",
                    style: {
                      backdropFilter: "blur(20px)",
                      WebkitBackdropFilter: "blur(20px)",
                    },
                    children: r
                      .filter((e) => e.value !== (null == y ? void 0 : y.value))
                      .map((e, t) => {
                        let a = b(t);
                        return (0, i.jsx)(
                          "button",
                          {
                            type: "button",
                            onClick: () => g(e.value),
                            className:
                              "w-full text-left px-4 md:px-6 py-3 md:py-4 hover:bg-[rgba(255,255,255,0.05)] transition-all duration-150 text-sm md:text-base ".concat(
                                t !== r.length - 1
                                  ? "border-b border-[rgba(255,255,255,0.1)]"
                                  : ""
                              ),
                            style: {
                              fontFamily: "'Instrument Sans', sans-serif",
                              color: "rgba(255, 255, 255, ".concat(a, ")"),
                            },
                            children: e.label,
                          },
                          e.value
                        );
                      }),
                  }),
              }),
            ],
          });
        };
      a(1856);
      let N = [
          {
            question: "What is the Trump Gold Card?",
            answer:
              "The Trump Gold Card is a visa based upon an individual’s ability to provide a substantial benefit to the United States. To apply, an applicant must pay a nonrefundable processing fee. Once an applicant’s processing fee is received, the process for visa adjudication will take place, assuming applicants submit additional documents in a timely manner. If approved, an individual must make a gift of $1 million, which has been determined to provide sufficient evidence that the individual will substantially benefit the United States.",
          },
          {
            question: "What is the Trump Corporate Gold Card?",
            answer:
              "The Trump Corporate Gold Card is issued to a corporate sponsor for one or more of the sponsor’s employees. To apply, the corporate sponsor must pay a nonrefundable processing fee per employee. Corporate sponsors may apply for multiple employees at once. A $2 million per employee gift upon completion of the employee’s vetting is evidence that the employee will substantially benefit the United States. The advantage of the Trump Corporate Gold Card is that corporate sponsors may cease sponsoring one employee and use the gift contribution tied to the prior application as a basis for sponsoring a new employee without a new $2 million gift. The Trump Corporate Gold Card is subject to a small annual maintenance fee and a transfer fee.",
          },
          {
            question:
              "What qualifies an applicant for the Trump Gold Card program?",
            answer:
              "Applicants must be eligible for lawful permanent resident status, admissible to the United States, and a visa must be available.",
          },
          {
            question:
              "What legal classification do I receive as a Trump Gold Card holder?",
            answer:
              "As appropriately determined by the Department of Homeland Security and subject to availability, an applicant receives lawful permanent resident status as an EB-1 or EB-2 visa holder.",
          },
          {
            question:
              "What are the tax implications under the Trump Gold Card program?",
            answer:
              "Applicants will be treated similarly to other permanent residents and citizens.",
          },
          {
            question: "Can Trump Gold Card status be revoked?",
            answer:
              "The Trump Gold Card is a visa; therefore, national security and other risks are a basis for revocation.",
          },
          {
            question: "What is the Trump Platinum Card?",
            answer: "<WILL BE RPLACED BY LINE 110>",
          },
          {
            question:
              "Why is there a waiting list for the Trump Platinum Card and why should applicants apply now?",
            answer:
              "The Trump Platinum Card has not been released yet. Applicants should join the waitlist now, as they will be processed on a first-come-first-served basis.",
          },
        ],
        S = () => {
          let [e, t] = (0, n.useState)(null),
            a = (a) => {
              t(e === a ? null : a);
            },
            r = (e, t) =>
              6 === t
                ? (0, i.jsx)(i.Fragment, {
                    children: (0, i.jsx)("p", {
                      children:
                        "The Trump Platinum Card will allow individual applicants to reside in the United States for up to 270 days per year without being subject to tax on non-U.S. income. No more travel visas.",
                    }),
                  })
                : (0, i.jsx)("p", { children: e });
          return (0, i.jsxs)("div", {
            className:
              "bg-[#F5F5F7] md:px-4 md:py-[160px] py-[88px] text-gray-800",
            children: [
              (0, i.jsxs)("h2", {
                className:
                  "text-4xl text-[60px] md:text-[90px] text-center !mb-[112px] md:tracking-[-3.15px] tracking-[-1.15px]",
                children: [
                  "Essential Information",
                  (0, i.jsx)("br", {}),
                  "and Guidance",
                ],
              }),
              N.map((t, n) =>
                (0, i.jsxs)(
                  "div",
                  {
                    className: "faq-item",
                    children: [
                      (0, i.jsx)("div", {
                        className: "faq-question",
                        children: (0, i.jsxs)("button", {
                          className: "accordion-trigger",
                          "aria-expanded": e === n,
                          onClick: () => a(n),
                          children: [
                            (0, i.jsx)(l.P.span, {
                              dangerouslySetInnerHTML: { __html: t.question },
                            }),
                            (0, i.jsx)("span", {
                              className: "accordion-trigger-icon",
                              children: (0, i.jsx)(l.P.img, {
                                src: "img/icon-faq.svg",
                                alt: "an arrow icon",
                                animate: { rotate: 180 * (e !== n) },
                                transition: {
                                  duration: 0.25,
                                  ease: [0.5, 0, 0, 1],
                                },
                              }),
                            }),
                          ],
                        }),
                      }),
                      (0, i.jsx)("div", {
                        className: "accordion-content",
                        "aria-hidden": e !== n,
                        children: (0, i.jsx)("div", {
                          children: (0, i.jsx)(l.P.div, {
                            animate: {
                              opacity: +(e === n),
                              y: e === n ? "0px" : "-20px",
                            },
                            children: r(t.answer, n),
                          }),
                        }),
                      }),
                      (0, i.jsx)("div", {
                        className: "faq-divider ".concat(
                          e === n && "faq-divider-active"
                        ),
                      }),
                    ],
                  },
                  n
                )
              ),
            ],
          });
        };
      function k() {
        let [e, t] = (0, n.useState)(""),
          [a, c] = (0, n.useState)(""),
          [m, p] = (0, n.useState)("GoldCard"),
          [u, f] = (0, n.useState)(""),
          [h, g] = (0, n.useState)(""),
          [y, b] = (0, n.useState)("Myself"),
          [N, k] = (0, n.useState)(""),
          [C, T] = (0, n.useState)(!1),
          [E, P] = (0, n.useState)(!1),
          [F, A] = (0, n.useState)(["", "", "", "", "", ""]),
          [I, G] = (0, n.useState)(!1),
          M = (0, n.useRef)([]),
          W = (0, n.useRef)(null),
          O = (0, n.useRef)(null),
          [L, q] = (0, n.useState)(!1),
          [H, D] = (0, n.useState)(""),
          [R, _] = (0, n.useState)(!1),
          U = (0, n.useRef)(null),
          z = (0, n.useRef)("");
        (0, n.useEffect)(() => {
          M.current = M.current.slice(0, 6);
        }, []),
          (0, n.useEffect)(() => {
            R && K();
          }, [R]),
          (0, n.useEffect)(() => {
            "Other" === m && W.current && W.current.focus();
          }, [m]),
          (0, n.useEffect)(() => {
            "Other" === m && O.current && O.current.focus();
          }, [m]),
          (0, n.useEffect)(() => {
            "GoldCard" === m || "PlatinumCard" === m
              ? b("Myself")
              : "CorporateGoldCard" === m
              ? b("1-4 People")
              : "Other" === m && b("");
          }, [m]),
          (0, n.useEffect)(() => {
            C && !E
              ? window.scrollTo({ top: 0, behavior: "smooth" })
              : E && window.scrollTo({ top: 0, behavior: "smooth" });
          }, [C, E]),
          (0, n.useEffect)(() => {
            if (F.every((e) => "" !== e) && !L && C && !E && "" !== H) {
              let t = F.join("");
              console.log("Verification code auto-submitted:", t),
                q(!0),
                fetch("/api/email/verify_email", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                    "cf-response": H,
                  },
                  body: JSON.stringify({ email: e, code: t }),
                })
                  .then((e) => {
                    if (!e.ok) throw Error("Failed to verify code");
                    setTimeout(() => {
                      P(!0), q(!1);
                    }, 500);
                  })
                  .catch((e) => {
                    console.error("Error verifying code:", e),
                      q(!1),
                      G(!0),
                      A(["", "", "", "", "", ""]),
                      X(),
                      setTimeout(() => {
                        var e;
                        null == (e = M.current[0]) || e.focus();
                      }, 100);
                  });
            }
          }, [F, L, C, E, e, H]);
        let B = async (t) => {
            t.preventDefault(), q(!0);
            try {
              if (
                !(
                  await fetch("/api/email/send_email", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                      "cf-response": H,
                    },
                    body: JSON.stringify({
                      email: e,
                      name: a,
                      individualType: "Other" === m ? u : m,
                      country: h,
                      purpose: "Other" === m ? N : y,
                    }),
                  })
                ).ok
              )
                throw Error("Failed to send verification email");
              X(),
                setTimeout(() => {
                  T(!0), q(!1);
                }, 500);
            } catch (e) {
              console.error("Error sending verification email:", e), q(!1), X();
            }
          },
          V = (e, t) => {
            if ((I && G(!1), t && !/^\d*$/.test(t))) return;
            let a = [...F];
            if (((a[e] = t.slice(-1)), A(a), t && e < 5)) {
              var i;
              null == (i = M.current[e + 1]) || i.focus();
            }
          },
          Y = (e, t) => {
            if ("Backspace" === t.key && !F[e] && e > 0) {
              var a;
              null == (a = M.current[e - 1]) || a.focus();
            }
          },
          $ = (e) => {
            var t, a, i;
            e.preventDefault();
            let r = e.clipboardData.getData("text").trim();
            if (!/^\d*$/.test(r)) return;
            let n = r.slice(0, 6).split(""),
              l = [...F];
            n.forEach((e, t) => {
              t < 6 && (l[t] = e);
            }),
              A(l);
            let s = l.findIndex((e) => !e);
            -1 !== s && s < 6
              ? null == (t = M.current[s]) || t.focus()
              : n.length < 6
              ? null == (a = M.current[n.length]) || a.focus()
              : null == (i = M.current[5]) || i.focus();
          },
          J = () => {
            let t = "" !== a.trim(),
              i = "" !== e.trim(),
              r = "" !== h,
              n = "" !== m,
              l = "Other" !== m || "" !== u.trim(),
              s = "Other" !== m ? "" !== y : "" !== N.trim(),
              o = "" !== H;
            return t && i && r && n && l && s && o;
          },
          K = () => {
            window.turnstile &&
              U.current &&
              !z.current &&
              (z.current = window.turnstile.render(U.current, {
                sitekey: "0x4AAAAAABgyleJDPtbfpXJs",
                callback: (e) => {
                  D(e);
                },
                "error-callback": () => {
                  D("");
                },
                "expired-callback": () => {
                  D("");
                },
                theme: "dark",
                size: "normal",
              }));
          },
          X = () => {
            window.turnstile &&
              z.current &&
              (window.turnstile.reset(z.current), D(""));
          };
        return (0, i.jsxs)("div", {
          className: "flex flex-col min-h-screen ".concat(
            E || C ? "bg-black" : "bg-gray-50",
            " text-white"
          ),
          children: [
            (0, i.jsx)(o.default, {
              src: "https://challenges.cloudflare.com/turnstile/v0/api.js",
              onLoad: () => _(!0),
              strategy: "afterInteractive",
            }),
            (0, i.jsx)("div", {
              style: {
                position: "absolute",
                left: "-9999px",
                opacity: 0,
                pointerEvents: "none",
              },
              children: (0, i.jsx)("div", { ref: U }),
            }),
            (0, i.jsx)("div", {
              className:
                "w-full p-2 flex justify-center border-b border-[rgba(255,255,255,0.1)]",
              children: (0, i.jsxs)("div", {
                className: "flex items-center justify-center text-xs",
                children: [
                  (0, i.jsx)(r.default, {
                    src: "/usflag.svg",
                    alt: "US Flag",
                    width: 20,
                    height: 12,
                    className: "mr-2",
                  }),
                  (0, i.jsx)("span", {
                    className: E || C ? "text-white" : "text-gray-800",
                    children:
                      "An official website of the United States government",
                  }),
                ],
              }),
            }),
            (0, i.jsxs)("section", {
              className:
                "flex-grow flex flex-col items-center justify-center px-4 md:px-8 pt-[116px] md:pt-[152px] lg:pt-[172px]",
              children: [
                (0, i.jsxs)("div", {
                  className:
                    "w-full md:max-w-6xl mx-auto flex flex-col items-center",
                  children: [
                    (0, i.jsxs)(l.P.div, {
                      initial: { opacity: 0, y: -20 },
                      animate: { opacity: 1, y: 0 },
                      transition: { duration: 0.8, delay: 0.3 },
                      className:
                        "relative flex justify-center items-center gap-8 md:gap-12",
                      children: [
                        (0, i.jsx)("div", {
                          className: "flex flex-col items-center",
                          children: (0, i.jsx)(r.default, {
                            src: E || C ? "/doc_white.svg" : "/doc.svg",
                            alt: "USCIS Seal",
                            width: 50,
                            height: 50,
                            className: "md:w-20 md:h-20",
                          }),
                        }),
                        (0, i.jsx)(r.default, {
                          src: "/pres_seal.png",
                          alt: "US Government Seal",
                          width: 120,
                          height: 120,
                          className: "md:w-[130px] md:h-[130px]",
                        }),
                        (0, i.jsx)("div", {
                          className: "flex flex-col items-center",
                          children: (0, i.jsx)(r.default, {
                            src: E || C ? "/dhs_white.svg" : "/dhs.svg",
                            alt: "Department of Commerce Seal",
                            width: 50,
                            height: 50,
                            className: "md:w-20 md:h-20",
                          }),
                        }),
                      ],
                    }),
                    (0, i.jsx)(l.P.div, {
                      className: "px-4 py-1 pt-8",
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      },
                      children: (0, i.jsx)(
                        l.P.h1,
                        {
                          initial: { opacity: 0, y: 10 },
                          animate: { opacity: 1, y: 0 },
                          exit: { opacity: 0, y: -10 },
                          transition: { duration: 0.7 },
                          className:
                            "text-6xl md:text-8xl xl:text-9xl font-serif text-center tracking-tight px-4",
                          style: {
                            color:
                              E || C
                                ? "linear-gradient(to top, #FFE399 0%, #FEF7E5 39%)"
                                : "#000000",
                            background:
                              E || C
                                ? "linear-gradient(to top, #FFE399 0%, #FEF7E5 39%)"
                                : "none",
                            WebkitBackgroundClip: E || C ? "text" : "unset",
                            WebkitTextFillColor:
                              E || C ? "transparent" : "#000000",
                            backgroundClip: E || C ? "text" : "unset",
                            backgroundSize: "100% 1.2em",
                            backgroundRepeat: "repeat-y",
                            fontFamily: "'Instrument Serif', serif",
                            fontWeight: 500,
                            letterSpacing: "-0.05em",
                            lineHeight: 1.1,
                            maxWidth: E ? "800px" : C ? "none" : "650px",
                          },
                          children: E
                            ? "Your Journey Begins."
                            : C
                            ? "Verify you're human."
                            : (0, i.jsxs)(i.Fragment, {
                                children: [
                                  "The Trump Gold",
                                  (0, i.jsx)("br", {}),
                                  "Card is Here.",
                                ],
                              }),
                        },
                        E ? "success" : C ? "verify" : "welcome"
                      ),
                    }),
                    (0, i.jsx)(
                      l.P.p,
                      {
                        initial: { opacity: 0 },
                        animate: { opacity: 1 },
                        exit: { opacity: 0 },
                        transition: { duration: 0.7, delay: 0.2 },
                        className: "my-4 md:mb-8 ".concat(
                          E && C ? "max-w-3xl" : "max-w-xl",
                          " tracking-wide text-center text-lg md:text-2xl md:px-4"
                        ),
                        style: {
                          fontFamily: "'Instrument Sans', sans-serif",
                          color: E || C ? "#ffffff" : "#666666",
                        },
                        children: E
                          ? "We'll write to ".concat(
                              e,
                              " when your application is ready to complete."
                            )
                          : C
                          ? "Enter the six-digit code sent to ".concat(e, ".")
                          : "Unlock life in America.",
                      },
                      E ? "success-text" : C ? "verify-text" : "welcome-text"
                    ),
                  ],
                }),
                !C &&
                  !E &&
                  (0, i.jsx)(l.P.div, {
                    className:
                      "mt-[100px] mb-8 lg:mt-[140px] xl:px-[366px] px-4 md:pr-2",
                    children: (0, i.jsx)(r.default, {
                      src: "/tc-card-hero-media.png",
                      alt: "Trump Card",
                      height: 399.39,
                      width: 634.56,
                      className: "w-full max-w-[680px] h-auto mx-auto",
                    }),
                  }),
              ],
            }),
            !C && (0, i.jsx)(d, { onSelectCardType: (e) => p(e) }),
            !C && (0, i.jsx)(x, {}),
            (0, i.jsx)("main", {
              className:
                "bg-black pt-10 flex flex-col items-center justify-center px-4 md:px-8 ".concat(
                  E || C
                    ? "py-4"
                    : "pt-[120px] pb-[120px] md:pt-[212px] md:pb-[212px]"
                ),
              children: (0, i.jsx)("div", {
                className:
                  "max-w-8xl overflow-hidden flex items-start justify-center mx-auto flex flex-col items-center",
                style: {
                  minHeight: C ? "300px" : "600px",
                  transition: "min-height 0.5s ease-in-out",
                },
                children: (0, i.jsx)(s.N, {
                  mode: "wait",
                  children: C
                    ? E
                      ? (0, i.jsx)(
                          l.P.div,
                          {
                            initial: { opacity: 0, scale: 0.9 },
                            animate: { opacity: 1, scale: 1 },
                            exit: { opacity: 0, scale: 1.1 },
                            transition: { duration: 0.8, delay: 0.3 },
                            className:
                              "w-full flex flex-col items-center justify-center h-full",
                            children: (0, i.jsx)(l.P.p, {
                              initial: { opacity: 0, y: 20 },
                              animate: { opacity: 1, y: 0 },
                              transition: { duration: 0.5, delay: 0.7 },
                              className:
                                "text-center text-[rgba(255,255,255,0.7)] mb-4",
                            }),
                          },
                          "success-message"
                        )
                      : (0, i.jsxs)(
                          l.P.form,
                          {
                            initial: { opacity: 0, x: 100 },
                            animate: { opacity: 1, x: 0 },
                            exit: {
                              opacity: 0,
                              x: -100,
                              transition: { duration: 0.5 },
                            },
                            transition: { duration: 0.8, delay: 0.3 },
                            onSubmit: (e) => {
                              e.preventDefault();
                            },
                            className:
                              "w-full flex flex-col items-center justify-center",
                            children: [
                              (0, i.jsx)("div", {
                                className:
                                  "flex justify-center gap-2 md:gap-4 mb-8",
                                children: [0, 1, 2, 3, 4, 5].map((e) =>
                                  (0, i.jsx)(
                                    l.P.div,
                                    {
                                      initial: { opacity: 0, y: 20 },
                                      animate: { opacity: 1, y: 0 },
                                      transition: {
                                        duration: 0.4,
                                        delay: 0.3 + 0.1 * e,
                                        type: "tween",
                                      },
                                      children: (0, i.jsx)("input", {
                                        ref: (t) => {
                                          M.current[e] = t;
                                        },
                                        type: "text",
                                        inputMode: "numeric",
                                        pattern: "[0-9]",
                                        maxLength: 1,
                                        value: F[e],
                                        onChange: (t) => V(e, t.target.value),
                                        onKeyDown: (t) => Y(e, t),
                                        onPaste: 0 === e ? $ : void 0,
                                        className:
                                          "w-12 h-16 md:w-16 md:h-20 text-center text-xl md:text-2xl font-mono bg-transparent border-2 rounded-xl outline-none focus:border-[rgba(255,255,255,0.5)] transition-all duration-300 focus:scale-105 ".concat(
                                            I
                                              ? "border-red-500 focus:border-red-400 shadow-lg shadow-red-500/20 bg-red-500/20"
                                              : "border-[rgba(255,255,255,0.3)] focus:shadow-lg focus:shadow-[rgba(255,227,153,0.2)]"
                                          ),
                                        style: {
                                          fontFamily:
                                            "'Instrument Sans', monospace",
                                          backdropFilter: "blur(10px)",
                                          WebkitBackdropFilter: "blur(10px)",
                                          background: I
                                            ? "rgba(239, 68, 68, 0.2)"
                                            : "rgba(255,255,255,0.05)",
                                        },
                                        autoFocus: 0 === e,
                                        disabled: L || "" === H,
                                      }),
                                    },
                                    "input-"
                                      .concat(e, "-")
                                      .concat(I ? "error" : "normal")
                                  )
                                ),
                              }),
                              I &&
                                (0, i.jsx)(l.P.div, {
                                  initial: { opacity: 0, y: 10 },
                                  animate: { opacity: 1, y: 0 },
                                  exit: { opacity: 0, y: -10 },
                                  transition: { duration: 0.3 },
                                  className: "mb-6",
                                  children: (0, i.jsx)("p", {
                                    className:
                                      "text-red-400 text-base text-center font-medium",
                                    children: "Invalid Code",
                                  }),
                                }),
                              (0, i.jsx)(l.P.div, {
                                className: "flex justify-center",
                                initial: { opacity: 0, y: 20 },
                                animate: { opacity: 1, y: 0 },
                                transition: { duration: 0.5, delay: 1 },
                                children: (0, i.jsx)(
                                  l.P.p,
                                  {
                                    initial: { opacity: 0 },
                                    animate: { opacity: 1 },
                                    transition: { duration: 0.3 },
                                    className:
                                      "text-[rgba(255,255,255,0.6)] text-base text-center max-w-md",
                                    children: I
                                      ? "Please check your code and try again"
                                      : "" === H
                                      ? "Verifying security... please wait"
                                      : "Enter all 6 digits to continue",
                                  },
                                  I ? "error-text" : "normal-text"
                                ),
                              }),
                            ],
                          },
                          "verification-form"
                        )
                    : (0, i.jsxs)(
                        l.P.form,
                        {
                          initial: { opacity: 0, x: -20 },
                          animate: { opacity: 1, x: 0 },
                          exit: {
                            opacity: 0,
                            x: -100,
                            transition: { duration: 0.5 },
                          },
                          transition: { duration: 0.8, delay: 0.3 },
                          onSubmit: B,
                          className: "w-full space-y-2",
                          children: [
                            (0, i.jsx)(l.P.div, {
                              initial: { opacity: 0, y: 20 },
                              animate: { opacity: 1, y: 0 },
                              transition: { duration: 0.6, delay: 0.3 },
                              className: "w-full mb-6",
                              children: (0, i.jsx)("h2", {
                                className:
                                  "text-left text-2xl md:text-3xl font-serif",
                                style: {
                                  fontFamily: "'Instrument Serif', serif",
                                  fontWeight: 400,
                                  color: "#ffffff",
                                },
                                children: "Apply Now",
                              }),
                            }),
                            (0, i.jsxs)(l.P.div, {
                              initial: { opacity: 0, y: 20 },
                              animate: { opacity: 1, y: 0 },
                              transition: { duration: 0.6, delay: 0.5 },
                              className:
                                "flex flex-wrap items-center gap-1 md:gap-2 text-lg font-serif w-full",
                              children: [
                                (0, i.jsx)("span", {
                                  className:
                                    "text-4xl md:text-5xl lg:text-7xl font-serif md:pr-2 flex-shrink-0",
                                  style: {
                                    fontFamily: "'Instrument Serif', serif",
                                    fontWeight: 500,
                                    lineHeight: 1.2,
                                  },
                                  children: "My name is",
                                }),
                                (0, i.jsx)("input", {
                                  type: "text",
                                  placeholder: "(First, Last)",
                                  value: a,
                                  onChange: (e) => c(e.target.value),
                                  className:
                                    "bg-transparent border-0 border-b-2 border-[rgba(255,255,255,0.3)] outline-none px-0 flex-1 min-w-[300px] md:min-w-[600px] focus:border-[rgba(255,255,255,0.6)] transition-colors text-4xl md:text-5xl lg:text-7xl py-2 md:py-3 placeholder:text-[rgba(255,255,255,0.4)]",
                                  style: {
                                    fontFamily: "'Instrument Serif', serif",
                                    fontWeight: 500,
                                    lineHeight: 1.2,
                                  },
                                }),
                              ],
                            }),
                            (0, i.jsxs)(l.P.div, {
                              initial: { opacity: 0, y: 20 },
                              animate: { opacity: 1, y: 0 },
                              transition: { duration: 0.6, delay: 0.7 },
                              className:
                                "flex flex-wrap items-center gap-3 md:gap-2 text-4xl font-serif",
                              children: [
                                (0, i.jsx)("span", {
                                  className:
                                    "text-4xl md:text-5xl lg:text-7xl font-serif md:pr-2",
                                  style: {
                                    fontFamily: "'Instrument Serif', serif",
                                    fontWeight: 500,
                                    lineHeight: 1.2,
                                    maxWidth: "100%",
                                  },
                                  children: "from",
                                }),
                                (0, i.jsx)("div", {
                                  className:
                                    "flex-1 -mx-4 md:mx-0 px-4 md:px-0 md:w-[340px] md:max-w-[340px]",
                                  children: (0, i.jsx)(j, {
                                    value: h,
                                    onChange: g,
                                    options: [
                                      { value: "Europe", label: "Europe" },
                                      {
                                        value: "Asia",
                                        label: "Asia (Including Middle East)",
                                      },
                                      {
                                        value: "North America",
                                        label: "North America",
                                      },
                                      { value: "Oceania", label: "Oceania" },
                                      {
                                        value: "Central America",
                                        label: "Central America",
                                      },
                                      {
                                        value: "South America",
                                        label: "South America",
                                      },
                                      {
                                        value: "Caribbean",
                                        label: "Caribbean",
                                      },
                                      { value: "Africa", label: "Africa" },
                                    ],
                                    placeholder: "Region",
                                    className: "mobile-dropdown",
                                    style: {
                                      fontFamily:
                                        "'Instrument Sans', sans-serif",
                                      color: h
                                        ? "#ffffff"
                                        : "rgba(255,255,255,0.6)",
                                      verticalAlign: "middle",
                                    },
                                  }),
                                }),
                                (0, i.jsx)("span", {
                                  className:
                                    "md:hidden w-full text-4xl font-serif",
                                  style: {
                                    fontFamily: "'Instrument Serif', serif",
                                    fontWeight: 500,
                                    lineHeight: 1.2,
                                    maxWidth: "100%",
                                  },
                                  children: "and I'm interested in the",
                                }),
                                (0, i.jsx)("span", {
                                  className:
                                    "hidden md:inline text-4xl md:text-5xl lg:text-7xl font-serif md:pl-2",
                                  style: {
                                    fontFamily: "'Instrument Serif', serif",
                                    fontWeight: 500,
                                    lineHeight: 1.2,
                                    maxWidth: "100%",
                                  },
                                  children: "and I'm interested",
                                }),
                              ],
                            }),
                            (0, i.jsxs)(l.P.div, {
                              initial: { opacity: 0, y: 20 },
                              animate: { opacity: 1, y: 0 },
                              transition: { duration: 0.6, delay: 0.9 },
                              className:
                                "flex flex-wrap items-center gap-3 md:gap-2 text-lg font-serif",
                              children: [
                                (0, i.jsx)("span", {
                                  className:
                                    "hidden md:inline text-4xl md:text-5xl lg:text-7xl font-serif md:pr-2",
                                  style: {
                                    fontFamily: "'Instrument Serif', serif",
                                    fontWeight: 500,
                                    lineHeight: 1.2,
                                    maxWidth: "100%",
                                  },
                                  children: "in the",
                                }),
                                "Other" === m
                                  ? (0, i.jsxs)("div", {
                                      className:
                                        "relative w-full -mx-4 md:mx-0 px-4 md:px-0 md:w-[340px] md:max-w-[340px]",
                                      children: [
                                        (0, i.jsx)("input", {
                                          ref: W,
                                          type: "text",
                                          placeholder: "Enter here...",
                                          value: u,
                                          onChange: (e) => f(e.target.value),
                                          className:
                                            "border border-[rgba(255,255,255,0.2)] rounded-full px-4 md:px-8 pr-12 md:pr-14 py-3 md:py-4 outline-none w-full focus:border-[rgba(255,255,255,0.4)] transition-colors text-base md:text-lg lg:text-xl bg-transparent",
                                          style: {
                                            fontFamily:
                                              "'Instrument Sans', sans-serif",
                                          },
                                        }),
                                        (0, i.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            p("Individual"), f("");
                                          },
                                          className:
                                            "absolute right-3 md:right-4 top-1/2 transform -translate-y-1/2 w-6 h-6 md:w-7 md:h-7 flex items-center justify-center rounded-full hover:bg-[rgba(255,255,255,0.1)] transition-all duration-200",
                                          title: "Go back to selection",
                                          children: (0, i.jsx)("svg", {
                                            className: "w-3 h-3 md:w-4 md:h-4",
                                            fill: "none",
                                            stroke: "rgba(255,255,255,0.5)",
                                            strokeWidth: "2",
                                            viewBox: "0 0 24 24",
                                            children: (0, i.jsx)("path", {
                                              strokeLinecap: "round",
                                              strokeLinejoin: "round",
                                              d: "M6 18L18 6M6 6l12 12",
                                            }),
                                          }),
                                        }),
                                      ],
                                    })
                                  : (0, i.jsx)("div", {
                                      className:
                                        "w-full -mx-4 md:mx-0 px-4 md:px-0 md:w-[340px] md:max-w-[340px]",
                                      children: (0, i.jsx)(j, {
                                        value: m,
                                        onChange: p,
                                        options: [
                                          {
                                            value: "GoldCard",
                                            label: "Trump Gold Card",
                                          },
                                          {
                                            value: "PlatinumCard",
                                            label:
                                              "Trump Platinum Card (Waitlist)",
                                          },
                                          {
                                            value: "CorporateGoldCard",
                                            label: "Trump Corporate Gold Card",
                                          },
                                        ],
                                        placeholder: "Trump Gold Card",
                                        className:
                                          "mobile-dropdown inline-dropdown",
                                        style: {
                                          fontFamily:
                                            "'Instrument Sans', sans-serif",
                                          color: m
                                            ? "#ffffff"
                                            : "rgba(255,255,255,0.6)",
                                          verticalAlign: "middle",
                                        },
                                      }),
                                    }),
                                (0, i.jsx)("span", {
                                  className:
                                    "md:px-2 text-4xl md:text-5xl lg:text-7xl font-serif",
                                  style: {
                                    fontFamily: "'Instrument Serif', serif",
                                    fontWeight: 500,
                                    lineHeight: 1.2,
                                    maxWidth: "100%",
                                  },
                                  children: "for",
                                }),
                                "Other" === m || "Other" === y
                                  ? (0, i.jsxs)("div", {
                                      className:
                                        "relative w-full -mx-4 md:mx-0 px-4 md:px-0 md:w-[340px] md:max-w-[340px]",
                                      children: [
                                        (0, i.jsx)("input", {
                                          ref: O,
                                          type: "text",
                                          placeholder: "Enter purpose...",
                                          value: N,
                                          onChange: (e) => k(e.target.value),
                                          className:
                                            "border border-[rgba(255,255,255,0.2)] rounded-full px-4 md:px-8 pr-12 md:pr-14 py-3 md:py-4 outline-none w-full focus:border-[rgba(255,255,255,0.4)] transition-colors text-base md:text-lg lg:text-xl bg-transparent",
                                          style: {
                                            fontFamily:
                                              "'Instrument Sans', sans-serif",
                                          },
                                        }),
                                        (0, i.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            "Other" === m
                                              ? p("Individual")
                                              : b("Myself"),
                                              k("");
                                          },
                                          className:
                                            "absolute right-3 md:right-4 top-1/2 transform -translate-y-1/2 w-6 h-6 md:w-7 md:h-7 flex items-center justify-center rounded-full hover:bg-[rgba(255,255,255,0.1)] transition-all duration-200",
                                          title: "Go back to selection",
                                          children: (0, i.jsx)("svg", {
                                            className: "w-3 h-3 md:w-4 md:h-4",
                                            fill: "none",
                                            stroke: "rgba(255,255,255,0.5)",
                                            strokeWidth: "2",
                                            viewBox: "0 0 24 24",
                                            children: (0, i.jsx)("path", {
                                              strokeLinecap: "round",
                                              strokeLinejoin: "round",
                                              d: "M6 18L18 6M6 6l12 12",
                                            }),
                                          }),
                                        }),
                                      ],
                                    })
                                  : (0, i.jsx)("div", {
                                      className:
                                        "flex-1 -mx-4 md:mx-0 px-4 md:px-0 md:w-[340px] md:max-w-[340px]",
                                      children: (0, i.jsx)(j, {
                                        value: y,
                                        onChange: b,
                                        options:
                                          "GoldCard" === m ||
                                          "PlatinumCard" === m
                                            ? [
                                                {
                                                  value: "Myself",
                                                  label: "Myself",
                                                },
                                                {
                                                  value: "My Family",
                                                  label: "My Family",
                                                },
                                                {
                                                  value: "My Spouse",
                                                  label: "My Spouse",
                                                },
                                                {
                                                  value: "Other",
                                                  label: "Other",
                                                },
                                              ]
                                            : "CorporateGoldCard" === m
                                            ? [
                                                {
                                                  value: "1-4 People",
                                                  label: "1-4 People",
                                                },
                                                {
                                                  value: "5-9 People",
                                                  label: "5-9 People",
                                                },
                                                {
                                                  value: "10+ People",
                                                  label: "10+ People",
                                                },
                                              ]
                                            : [
                                                {
                                                  value: "Myself",
                                                  label: "Myself",
                                                },
                                              ],
                                        placeholder: "Myself",
                                        className:
                                          "mobile-dropdown mobile-inline-dropdown",
                                        style: {
                                          fontFamily:
                                            "'Instrument Sans', sans-serif",
                                          color: y
                                            ? "#ffffff"
                                            : "rgba(255,255,255,0.6)",
                                          verticalAlign: "middle",
                                        },
                                      }),
                                    }),
                              ],
                            }),
                            (0, i.jsxs)(l.P.div, {
                              initial: { opacity: 0, y: 20 },
                              animate: { opacity: 1, y: 0 },
                              transition: { duration: 0.6, delay: 1.1 },
                              className:
                                "flex flex-wrap items-center gap-3 md:gap-2 text-lg",
                              children: [
                                (0, i.jsx)("span", {
                                  className:
                                    "text-4xl md:text-5xl lg:text-7xl font-serif md:pr-2",
                                  style: {
                                    fontFamily: "'Instrument Serif', serif",
                                    fontWeight: 500,
                                    lineHeight: 1.2,
                                    maxWidth: "100%",
                                  },
                                  children: "My email is",
                                }),
                                (0, i.jsx)("div", {
                                  className:
                                    "w-full -mx-4 md:mx-0 px-4 md:px-0 md:w-[500px] md:max-w-[500px]",
                                  children: (0, i.jsx)("input", {
                                    type: "email",
                                    placeholder: "email@example.com",
                                    value: e,
                                    onChange: (e) => t(e.target.value),
                                    className:
                                      "w-full border border-[rgba(255,255,255,0.2)] rounded-full px-4 md:px-8 py-3 md:py-4 outline-none focus:border-[rgba(255,255,255,0.4)] transition-colors text-base md:text-lg lg:text-xl",
                                    style: {
                                      fontFamily:
                                        "'Instrument Sans', sans-serif",
                                    },
                                    required: !0,
                                    disabled: L,
                                  }),
                                }),
                              ],
                            }),
                            (0, i.jsx)(l.P.div, {
                              initial: { opacity: 0, y: 20 },
                              animate: { opacity: 1, y: 0 },
                              transition: { duration: 0.6, delay: 1.25 },
                              className: "pt-5 md:pt-15 flex justify-start",
                              children: (0, i.jsx)("button", {
                                type: "submit",
                                className:
                                  "px-8 py-3 rounded-full font-medium transition-colors ".concat(
                                    L || !J()
                                      ? "bg-white/40 text-black cursor-not-allowed"
                                      : "bg-white text-black hover:bg-gray-100"
                                  ),
                                disabled: L || !J(),
                                children: "Submit",
                              }),
                            }),
                          ],
                        },
                        "email-form"
                      ),
                }),
              }),
            }),
            !C && (0, i.jsx)(S, {}),
            (!C || E) && (0, i.jsx)(v, { isVerified: E }),
            (0, i.jsx)(w, {}),
          ],
        });
      }
    },
    2942: () => {},
    2987: (e, t, a) => {
      Promise.resolve().then(a.bind(a, 1893));
    },
    8184: () => {},
    8744: () => {},
    9124: () => {},
  },
  (e) => {
    var t = (t) => e((e.s = t));
    e.O(0, [119, 444, 441, 684, 358], () => t(2987)), (_N_E = e.O());
  },
]);
