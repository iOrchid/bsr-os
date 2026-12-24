(function () {
  var API = "https://langem.co/api/v1/public/partner-leads"

  var nav = document.querySelector(".nav")
  var toggle = document.querySelector(".nav-toggle")
  function onScroll() { nav.classList.toggle("is-scrolled", window.scrollY > 24) }
  window.addEventListener("scroll", onScroll, { passive: true })
  onScroll()
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open")
    toggle.setAttribute("aria-expanded", open ? "true" : "false")
  })
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("is-open") })
  })

  // 小程序长廊
  var rail = document.querySelector(".rail")
  document.querySelectorAll(".rail-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      rail.scrollBy({ left: Number(b.dataset.dir) * 536, behavior: "smooth" })
    })
  })

  // 后台标签切换
  var tabImg = document.getElementById("tab-img")
  var tabTitle = document.getElementById("tab-title")
  document.querySelectorAll(".tab").forEach(function (t) {
    t.addEventListener("click", function () {
      if (t.classList.contains("is-on")) return
      document.querySelectorAll(".tab").forEach(function (x) { x.classList.remove("is-on") })
      t.classList.add("is-on")
      tabImg.classList.add("is-fading")
      var next = new Image()
      next.onload = function () {
        tabImg.src = t.dataset.src
        tabImg.alt = "管理后台 · " + t.dataset.title
        tabTitle.textContent = t.dataset.title
        tabImg.classList.remove("is-fading")
      }
      next.src = t.dataset.src
    })
  })

  // 灯箱
  var box = document.querySelector(".lightbox")
  var boxImg = box.querySelector("img")
  document.querySelectorAll(".zoomable, .rail img").forEach(function (img) {
    img.addEventListener("click", function () {
      boxImg.src = img.src
      boxImg.alt = img.alt
      box.hidden = false
    })
  })
  function close() { box.hidden = true }
  box.addEventListener("click", function (e) { if (e.target !== boxImg) close() })
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close() })

  // 开通申请
  var form = document.getElementById("apply-form")
  var msg = form.querySelector(".form-msg")
  var btn = form.querySelector("button[type=submit]")
  function say(text, kind) {
    msg.textContent = text
    msg.className = "form-msg" + (kind ? " is-" + kind : "")
  }
  function val(name) { return (form.elements[name].value || "").trim() }
  function mark(name, bad) { form.elements[name].classList.toggle("is-invalid", !!bad) }

  form.addEventListener("submit", function (e) {
    e.preventDefault()
    if (val("website")) return
    var orgName = val("orgName")
    var contactName = val("contactName")
    var phone = val("contactPhone").replace(/\s|-/g, "")
    var wechat = val("contactWechat")
    mark("orgName", !orgName)
    mark("contactName", !contactName)
    mark("contactPhone", false)
    if (!orgName) return say("请填写队伍名称", "err")
    if (!contactName) return say("请填写联系人", "err")
    if (!phone && !wechat) {
      mark("contactPhone", true)
      return say("请留下手机号或微信号，方便我们联系你", "err")
    }
    if (phone && !/^1[3-9]\d{9}$/.test(phone)) {
      mark("contactPhone", true)
      return say("手机号格式不正确", "err")
    }

    btn.disabled = true
    btn.textContent = "提交中…"
    say("")
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        orgName: orgName,
        contactName: contactName,
        contactPhone: phone || undefined,
        contactWechat: wechat || undefined,
        city: val("city"),
        teamSize: val("teamSize"),
        message: val("message"),
        intent: "OPEN_ORG",
        source: "GITHUB_PAGES",
      }),
    })
      .then(function (r) { return r.json().catch(function () { return { code: r.status } }) })
      .then(function (res) {
        if (res && res.code === 0) {
          form.innerHTML =
            '<div class="form-done"><img src="assets/img/logo-bsr.png" alt="" width="64" height="64" />' +
            "<strong>申请已送达</strong><p>我们会尽快与你联系。如需加急，可发邮件至 service@langem.co</p></div>"
          return
        }
        say((res && res.message) || "提交失败，请稍后再试", "err")
      })
      .catch(function () {
        say("网络不太稳定，请稍后再试，或发邮件至 service@langem.co", "err")
      })
      .then(function () {
        if (btn.isConnected) {
          btn.disabled = false
          btn.textContent = "提交申请"
        }
      })
  })

  document.getElementById("year").textContent = new Date().getFullYear()
})()
