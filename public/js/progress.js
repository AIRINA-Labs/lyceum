/**
 * Lyceum learner progress — local-only, no backend.
 * Keys look like "parcoursSlugFr:moduleSlug", e.g. "python:premier-programme".
 * Exposed as window.lyceumProgress.
 */
(function () {
  var KEY = 'lyceum:progress:v1';

  function getCompleted() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return new Set();
      return new Set(JSON.parse(raw));
    } catch (e) {
      return new Set();
    }
  }

  function save(set) {
    try {
      localStorage.setItem(KEY, JSON.stringify(Array.from(set)));
    } catch (e) {}
    document.dispatchEvent(new CustomEvent('lyceum:progress-changed'));
  }

  function isCompleted(moduleKey) {
    return getCompleted().has(moduleKey);
  }

  function setCompleted(moduleKey, completed) {
    var s = getCompleted();
    if (completed) s.add(moduleKey);
    else s.delete(moduleKey);
    save(s);
  }

  function toggleCompleted(moduleKey) {
    var s = getCompleted();
    if (s.has(moduleKey)) s.delete(moduleKey);
    else s.add(moduleKey);
    save(s);
    return s.has(moduleKey);
  }

  function countFor(parcoursSlug) {
    var s = getCompleted();
    var n = 0;
    s.forEach(function (k) {
      if (k.indexOf(parcoursSlug + ':') === 0) n++;
    });
    return n;
  }

  function clearAll() {
    try {
      localStorage.removeItem(KEY);
    } catch (e) {}
    document.dispatchEvent(new CustomEvent('lyceum:progress-changed'));
  }

  window.lyceumProgress = {
    getCompleted: getCompleted,
    isCompleted: isCompleted,
    setCompleted: setCompleted,
    toggleCompleted: toggleCompleted,
    countFor: countFor,
    clearAll: clearAll,
  };
})();
