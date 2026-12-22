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
  if (platform === "botpress") load(c.injectUrl, function () { load(c.configUrl); });
  if (platform === "crisp") {
    window.$crisp = []; window.CRISP_WEBSITE_ID = c.websiteId;
    load("https://client.crisp.chat/l.js");
  }
  if (platform === "landbot") load("https://static.landbot.io/landbot-3/landbot-3.0.0.js", function () {
    window.myLandbot = new Landbot.Livechat({ configUrl: c.configUrl });
  });
})();
