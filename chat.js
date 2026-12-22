(function () {
  var platform = document.currentScript.dataset.platform;
  var c = window.CHAT_CONFIG[platform];
  var status = document.getElementById("chat-status");
  function load(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true; s.onload = done || null;
    s.onerror = function () { status.textContent = "Chat script failed to load."; };
    document.head.appendChild(s);
  }
  if (Object.keys(c).some(function (k) { return !c[k]; })) {
    status.textContent = "Chat is not configured yet.";
    return;
  }
  if (platform === "tidio") load("https://code.tidio.co/" + c.publicKey + ".js");
  if (platform === "botpress") {
    var css = document.createElement("link");
    css.rel = "stylesheet"; css.href = c.baseUrl + "/edge/webchat.css";
    document.head.appendChild(css);
    load(c.baseUrl + "/edge/webchat.js", function () {
      fetch(c.baseUrl + "/edge/bots/" + c.botId + "/config").then(function (r) { return r.json(); }).then(function (r) {
        VdkEdgeWebchat.mount(Object.assign({}, r.webchat, { mode: "bubble", baseUrl: c.baseUrl, botId: c.botId }));
      }).catch(function () { status.textContent = "Chat failed to start."; });
    });
  }
  if (platform === "landbot") load("https://static.landbot.io/landbot-3/landbot-3.0.0.js", function () {
    window.myLandbot = new Landbot.Livechat({ configUrl: c.configUrl });
  });
})();
