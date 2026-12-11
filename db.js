// Talks to Supabase. If config.js is empty or the library failed to load, DB.enabled is false
// and app.js falls back to demo mode.
(function () {
  var cfg = window.APP_CONFIG || {};
  var ok = !!(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && window.supabase);
  var client = ok ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY) : null;

  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 3 | 8)).toString(16);
    });
  }

  // A random id kept in this browser. Used only to slow down spam, candles and reports.
  var device;
  try {
    device = localStorage.getItem('itd_device');
    if (!device) { device = uuid(); localStorage.setItem('itd_device', device); }
  } catch (e) { device = uuid(); }

  var DB = {
    enabled: ok,
    total: 0,
    newId: uuid,

    errText: function (e) {
      var m = (e && e.message) || '';
      if (/blocked/i.test(m)) return 'That letter has words we can\u2019t post. Edit it, or tear it.';
      if (/slow down/i.test(m)) return 'You\u2019ve sent a few letters already. Please wait a little.';
      return 'Couldn\u2019t send that. Please try again.';
    },

    load: function () {
      if (!ok) return Promise.resolve([]);
      return client.from('letters')
        .select('id,kind,body,author,to_line,lat,lon,seal,candles,created_at')
        .eq('status', 'visible')
        .order('created_at', { ascending: false })
        .limit(400)
        .then(function (r) {
          if (r.error) throw r.error;
          var rows = r.data || [];
          return client.from('letters').select('id', { count: 'exact', head: true }).eq('status', 'visible')
            .then(function (c) { DB.total = c.count || rows.length; return rows; });
        });
    },

    send: function (m) {
      if (!ok) return Promise.resolve();
      var row = {
        id: m.id,
        kind: m.torn ? 'torn' : 'globe',
        body: m.text,
        author: m.name || null,
        to_line: m.to || null,
        lat: m.torn ? null : Math.round(m.lat * 10) / 10,   // about 10 km: nobody can be pinpointed
        lon: m.torn ? null : Math.round(m.lon * 10) / 10,
        seal: m.sealIdx || 0,
        device: device
      };
      return client.from('letters').insert(row).then(function (r) {
        if (r.error) throw r.error;
        DB.total++;
      });
    },

    candle: function (id) {
      if (ok) client.rpc('light_candle', { p_letter: id, p_device: device }).then(function () {}, function () {});
    },

    report: function (id) {
      if (ok) client.rpc('report_letter', { p_letter: id, p_device: device }).then(function () {}, function () {});
    },

    subscribe: function (cb) {
      if (!ok) return;
      client.channel('letters-feed')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'letters' }, cb)
        .subscribe();
    }
  };

  window.DB = DB;
})();