// Moderation dashboard. Only accounts listed in the "admins" table can see hidden letters or change anything;
// that is enforced by the database (supabase/admin.sql), not by this page.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var cfg = window.APP_CONFIG || {};
  var filter = 'all', rows = [], rc = {};

  function say(t, bad) { var m = $('msg'); m.textContent = t || ''; m.className = bad ? 'bad' : ''; }

  if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY || !window.supabase) {
    say('The database is not connected. Fill in config.js first.', true);
    $('login').hidden = true;
    return;
  }
  var sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);

  function showPanel(on) { $('panel').hidden = !on; $('login').hidden = on; }

  function check() {
    return sb.auth.getSession().then(function (r) {
      var s = r.data && r.data.session;
      if (!s) { showPanel(false); return; }
      return sb.from('admins').select('user_id').eq('user_id', s.user.id).maybeSingle().then(function (a) {
        if (a.error || !a.data) {
          say('This account is not an admin. Add it to the admins table (see supabase/admin.sql).', true);
          return sb.auth.signOut().then(function () { showPanel(false); });
        }
        say(''); showPanel(true); return load();
      });
    });
  }

  function load() {
    say('Loading…');
    return Promise.all([
      sb.from('letters').select('*').order('created_at', { ascending: false }).limit(300),
      sb.from('reports').select('letter_id').limit(5000)
    ]).then(function (res) {
      if (res[0].error) throw res[0].error;
      rows = res[0].data || [];
      rc = {};
      (res[1].data || []).forEach(function (r) { rc[r.letter_id] = (rc[r.letter_id] || 0) + 1; });
      say(''); render();
    }).catch(function (e) { say('Could not load: ' + (e.message || e), true); });
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;     // textContent, never innerHTML: letters are untrusted
    return e;
  }

  function render() {
    var list = $('list'); list.innerHTML = '';
    var shown = rows.filter(function (r) {
      if (filter === 'reported') return rc[r.id] > 0;
      if (filter === 'hidden') return r.status === 'hidden';
      return true;
    });
    var hid = rows.filter(function (r) { return r.status === 'hidden'; }).length;
    var rep = rows.filter(function (r) { return rc[r.id] > 0; }).length;
    $('stats').textContent = rows.length + ' letters · ' + rep + ' reported · ' + hid + ' hidden';
    if (!shown.length) { list.appendChild(el('div', 'empty', 'Nothing here.')); return; }

    shown.forEach(function (r) {
      var c = el('div', 'card' + (r.status === 'hidden' ? ' hid' : ''));
      var top = el('div', 'top');
      top.appendChild(el('span', 'tag', r.kind === 'torn' ? 'torn' : 'on globe'));
      top.appendChild(el('span', 'tag' + (r.status === 'hidden' ? ' warn' : ''), r.status));
      if (rc[r.id]) top.appendChild(el('span', 'tag warn', rc[r.id] + ' report' + (rc[r.id] > 1 ? 's' : '')));
      top.appendChild(el('span', '', new Date(r.created_at).toLocaleString()));
      c.appendChild(top);
      if (r.to_line) c.appendChild(el('span', 'to', 'To ' + r.to_line + ','));
      c.appendChild(el('div', 'body', r.body));
      var loc = r.lat == null ? 'no location' : r.lat + '°, ' + r.lon + '°';
      c.appendChild(el('div', 'meta', (r.author ? 'from ' + r.author : 'anonymous') + ' · ' + loc + ' · ' + r.candles + ' candle' + (r.candles === 1 ? '' : 's')));
      var acts = el('div', 'acts');
      var hide = el('button', 'ghost', r.status === 'hidden' ? 'Show again' : 'Hide');
      hide.onclick = function () { setStatus(r, r.status === 'hidden' ? 'visible' : 'hidden', hide); };
      var del = el('button', 'danger', 'Delete');
      del.onclick = function () { remove(r, del); };
      acts.appendChild(hide); acts.appendChild(del);
      c.appendChild(acts);
      list.appendChild(c);
    });
  }

  function setStatus(r, status, btn) {
    btn.disabled = true;
    sb.from('letters').update({ status: status }).eq('id', r.id).select().then(function (res) {
      if (res.error || !res.data || !res.data.length) {
        say('Not allowed. Is this account in the admins table?', true); btn.disabled = false; return;
      }
      r.status = status; say(''); render();
    });
  }

  function remove(r, btn) {
    if (!window.confirm('Delete this letter permanently? This cannot be undone.')) return;
    btn.disabled = true;
    sb.from('letters').delete().eq('id', r.id).select().then(function (res) {
      if (res.error || !res.data || !res.data.length) {
        say('Not allowed. Is this account in the admins table?', true); btn.disabled = false; return;
      }
      rows = rows.filter(function (x) { return x.id !== r.id; }); say(''); render();
    });
  }

  $('login').addEventListener('submit', function (e) {
    e.preventDefault(); say('Signing in…');
    sb.auth.signInWithPassword({ email: $('em').value.trim(), password: $('pw').value }).then(function (r) {
      if (r.error) { say(r.error.message, true); return; }
      $('pw').value = ''; check();
    });
  });
  $('out').onclick = function () { sb.auth.signOut().then(function () { rows = []; showPanel(false); say('Signed out.'); }); };
  $('reload').onclick = load;
  Array.prototype.forEach.call(document.querySelectorAll('#tabs button'), function (b) {
    b.onclick = function () {
      filter = b.getAttribute('data-f');
      Array.prototype.forEach.call(document.querySelectorAll('#tabs button'), function (x) { x.className = x === b ? 'on' : ''; });
      render();
    };
  });

  check();
})();